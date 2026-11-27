/**
 * Build: validate everything, then render into `out/`.
 *
 *   npm run build
 *
 * `validate()` is the gate: any error fails the build, warnings are
 * printed. The email also goes through the `@hyper-elements/email-clients`
 * plugin (classic Outlook, Gmail, Apple Mail and the rest), and
 * per-client previews land in `out/clients/`.
 *
 * Outputs:
 *   out/release-email.html, out/release-email.txt   the release dispatch
 *   out/show.html                                   the show page
 *   out/episode-notes.html, out/episode-notes.pdf   the transcript sheet
 *   out/cover.png, out/cover.svg                    the episode cover
 *   out/clients/*.html                              email client previews
 *
 * Nothing is fetched at build time: the PDF and the cover get their
 * fonts as local WOFF files from the @fontsource packages — see
 * `src/fonts.ts`. The cover PNG is also copied to
 * `docs/screenshots/canvas.png`, since `out/` is gitignored and the
 * README needs a committed capture.
 */
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { ElementsError, formatDiagnostics, render, validate } from "@hyper-elements/react";
import { renderPdf } from "@hyper-elements/react/pdf";
import { renderImage } from "@hyper-elements/react/image";
import { emailClients, renderInEmailClients } from "@hyper-elements/email-clients";
import ReleaseEmail from "../src/email";
import ShowPage from "../src/page";
import EpisodeNotes from "../src/document";
import EpisodeCover from "../src/canvas";
import { loadFontFiles } from "../src/fonts";

const OUT = new URL("../out/", import.meta.url);

function report(name: string, diagnostics: { severity: string }[] | readonly { severity: string }[], formatted: string) {
  const errors = diagnostics.filter((d) => d.severity === "error").length;
  const warnings = diagnostics.filter((d) => d.severity === "warning").length;
  console.log(`\n== ${name}: ${errors} error(s), ${warnings} warning(s)`);
  if (formatted.trim()) console.log(formatted);
  return errors;
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await mkdir(new URL("clients/", OUT), { recursive: true });

  const clientsPlugin = await emailClients();

  let errors = 0;
  const emailEl = createElement(ReleaseEmail);
  const pageEl = createElement(ShowPage);
  const documentEl = createElement(EpisodeNotes);
  const canvasEl = createElement(EpisodeCover);

  const emailValidation = validate(emailEl, { plugins: [clientsPlugin] });
  errors += report("validate email (+ email-clients)", emailValidation.diagnostics, formatDiagnostics(emailValidation.diagnostics));
  const pageValidation = validate(pageEl);
  errors += report("validate page", pageValidation.diagnostics, formatDiagnostics(pageValidation.diagnostics));
  const documentValidation = validate(documentEl);
  errors += report("validate document", documentValidation.diagnostics, formatDiagnostics(documentValidation.diagnostics));
  const canvasValidation = validate(canvasEl);
  errors += report("validate canvas", canvasValidation.diagnostics, formatDiagnostics(canvasValidation.diagnostics));
  if (errors > 0) {
    console.error(`\nBuild failed: ${errors} validation error(s).`);
    process.exitCode = 1;
    return;
  }

  const email = await render(emailEl, { plugins: [clientsPlugin] });
  report("render email", email.diagnostics, formatDiagnostics(email.diagnostics));
  await writeFile(new URL("release-email.html", OUT), email.html);
  await writeFile(new URL("release-email.txt", OUT), email.text);
  console.log("Wrote out/release-email.html, out/release-email.txt");

  const previews = await renderInEmailClients(emailEl, {
    emailClients: ["outlook", "gmail", "apple-mail"],
    fonts: "inline",
  });
  for (const preview of previews.previews) {
    await writeFile(new URL(`clients/${preview.filename}`, OUT), preview.html);
    console.log(`Wrote out/clients/${preview.filename}`);
  }
  for (const skipped of previews.skipped) {
    console.log(`Skipped client preview: ${skipped.client} — ${skipped.reason}`);
  }
  report("email-clients previews", previews.diagnostics, formatDiagnostics(previews.diagnostics));

  const page = await render(pageEl);
  report("render page", page.diagnostics, formatDiagnostics(page.diagnostics));
  await writeFile(new URL("show.html", OUT), page.html);
  console.log("Wrote out/show.html");

  const document = await render(documentEl);
  report("render document", document.diagnostics, formatDiagnostics(document.diagnostics));
  await writeFile(new URL("episode-notes.html", OUT), document.html);
  console.log("Wrote out/episode-notes.html");

  const fonts = await loadFontFiles();
  console.log(`\nLoaded ${fonts.length} font files for the PDF and image engines`);
  const pdf = await renderPdf(documentEl, { fonts });
  report("renderPdf episode notes", pdf.diagnostics, formatDiagnostics(pdf.diagnostics));
  await writeFile(new URL("episode-notes.pdf", OUT), pdf.pdf);
  console.log(`Wrote out/episode-notes.pdf (${pdf.pdf.length} bytes)`);

  const png = await renderImage(canvasEl, { fonts });
  report("renderImage cover (png)", png.diagnostics, formatDiagnostics(png.diagnostics));
  await writeFile(new URL("cover.png", OUT), png.image);
  console.log(`Wrote out/cover.png (${png.width}x${png.height}, ${png.image.length} bytes)`);

  const svg = await renderImage(canvasEl, { fonts, format: "svg" });
  report("renderImage cover (svg)", svg.diagnostics, formatDiagnostics(svg.diagnostics));
  await writeFile(new URL("cover.svg", OUT), svg.image);
  console.log(`Wrote out/cover.svg (${svg.image.length} bytes)`);

  await mkdir(new URL("../docs/screenshots/", import.meta.url), { recursive: true });
  await copyFile(new URL("cover.png", OUT), new URL("../docs/screenshots/canvas.png", import.meta.url));
  console.log("Copied cover to docs/screenshots/canvas.png");

  console.log("\nBuild complete. Open out/release-email.html, out/show.html, out/episode-notes.html, out/episode-notes.pdf or out/cover.png.");
}

main().catch((error) => {
  if (error instanceof ElementsError) {
    console.error(formatDiagnostics(error.diagnostics));
  } else {
    console.error(error);
  }
  process.exitCode = 1;
});

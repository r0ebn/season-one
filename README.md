# Season One — a podcast launch kit driven by its chapters

**Season One** is the launch kit for *Signal & Static*, a fictional
podcast about the sounds we live inside. Its first episode, EP01
“Static Bloom” — hosted by Rafi Cohen, with field recordist Mara Voss —
is stored in this repo as a list of eight segments. Each segment knows
when it starts, how long it runs, how intense it gets, what it is about
and what gets said in it.

That segment list is the kit's engine. The waveform artwork is
*computed* from it: a bar's position along the drawing is a moment in
the episode, the segment that owns that moment sets the bar's height
through its energy value, and a bright tick lands exactly where one
segment hands over to the next. Make the dawn tape longer or louder in
`src/data.ts` and the drawing stretches and swells to match — nothing
about the waveform is placed by hand. The words are downstream of the
same numbers: the stamps, durations and energy readings printed beside
every segment, the show page's segment index, the email's track listing
and the transcript sheet's tape log are all read off the segment list
at build time.

## The episode, as shipped

### The show page — a player console (960px)

![Show page](docs/screenshots/page.png)

The page opens as a machine for playing the episode: tape label, title,
the computed waveform with its segment joins and proportional start
stamps, and a press-play row that quotes the runtime the segment
durations add up to (42:18). Below the console, the full segment index
runs down the left — stamp, title, duration and a drawn energy meter
per segment — while the episode summary, listening notes and host
biography sit on a narrower right rail.

### The release email — a dispatch from the tape desk (600px)

![Release email](docs/screenshots/email.png)

Subscribers hear first. The email is written as a dated dispatch to a
subscriber (June Park, in the sample data): a press-play strip, then
the whole tape as a numbered track listing. Email clients cannot draw
Svg, so in the inbox the energy meters become plain readings — “92%
HOT” beside the dawn tape — while the stamps and durations stay exactly
the ones the segment list declares. The build also writes the email's
plain-text twin and renders previews of how classic Outlook, Gmail and
Apple Mail each draw it.

### The episode notes — a transcript sheet (A4, one page)

![Episode notes](docs/screenshots/document.png)

Print behaves differently here: instead of a summary, the sheet is a
tape log. A small ink version of the waveform — the same computation,
drawn for paper — runs under the header, and the episode then unspools
as timestamped transcript blocks: stamp, speaker, line. Listening notes
and credits are packed into the foot of the sheet. The rendered PDF is
exactly one A4 page.

### The episode cover — a record sleeve (1080 × 1080)

![Episode cover](docs/screenshots/canvas.png)

The cover treats the waveform as a groove: the segment drawing, ticks
and all, runs across a near-black sleeve under the title, with the
pressing details — host, guest, runtime — set in mono at the foot. It
is rendered as a PNG image by the build, never photographed or
downloaded.

## How Hyper Elements was used

- **A theme that sounds like the show.** `src/theme.ts` calls
  `defineTheme()` once with a three-colour palette — near-black
  `#101010`, signal lime `#C8F169`, off-white `#F4F4EF` — Space Grotesk
  for display type, Inter for reading text and Space Mono for stamps
  and labels. Named styles (`panel`, `inkPanel`, `cue`, `stampLabel`,
  `chip`) keep the tape-box labelling consistent, and an email format
  override tightens the headline scale for the inbox.
- **The segment engine.** `src/segments.tsx` holds this kit's own
  components, all fed by the segment list in `src/data.ts`:
  `waveformBars()` walks the episode timeline and derives every bar's
  height from the owning segment's energy (scaled by a deterministic
  per-bar variation, so builds are identical), `Waveform` draws the
  result as `Svg` shapes with boundary ticks at each segment join,
  `TimelineStamps` lays the start stamps out in proportion to segment
  durations using flex shares, `SegmentIndex` prints the track listing
  with drawn `EnergyMeter`s, and `TranscriptBlocks` re-reads the same
  segments as a tape log for print.
- **Each root plays a different role.** The `Email` (600px) is a
  dispatch and track listing; the `Page` (960px) is a player console
  with a rail layout; the `Document` is a one-page A4 transcript sheet
  with a page footer and page numbers; the `Canvas` (1080 × 1080) is a
  record sleeve rendered with `renderImage()`. The `Document`'s PDF
  comes from `renderPdf()`, and both engines receive their fonts as
  local WOFF files from the `@fontsource` packages, so a build fetches
  nothing.
- **No pictures, anywhere.** There is not one image asset in the
  project. Every visual — waveform, energy meters, boundary ticks — is
  an `Svg` shape drawn from segment data at build time.
- **Validation as a gate, not a garnish.** `scripts/build.tsx` runs
  `validate()` on all four templates before rendering anything, and the
  email additionally passes through the `@hyper-elements/email-clients`
  plugin, which also produces the per-client previews in
  `out/clients/`. The current build reports **0 errors and 0 warnings**
  on every validation and render step (the plugin's info-level notes
  remain — classic Outlook ignoring letter-spacing and rounded corners
  is a graceful degradation, not a defect).

## Run it

```bash
npm install
npm run build        # validate, then render everything into out/
npm run screenshots  # Chromium captures into docs/screenshots/
npm run typecheck    # tsc --noEmit
```

Requires Node 20+. What lands in `out/`:

| File | What it is |
| --- | --- |
| `out/release-email.html`, `out/release-email.txt` | The EP01 release dispatch, plus its plain-text twin |
| `out/show.html` | The show page with the player console |
| `out/episode-notes.html`, `out/episode-notes.pdf` | The transcript-style episode notes (PDF: 1 page, A4) |
| `out/cover.png`, `out/cover.svg` | The episode cover, 1080 × 1080 |
| `out/clients/*.html` | The email as Outlook, Gmail and Apple Mail draw it |

## Make it yours

Rewrite the episode in `src/data.ts`: retitle a segment, move its
start, stretch its duration, push its energy up. The index, the stamps,
the transcript sheet, the email's track listing and every waveform in
the kit follow, because none of them hard-code a single timestamp.
Swap in a new episode by replacing the segment list wholesale — keep
the starts cumulative and the kit stays honest.

## Project structure

```
src/
  data.ts        the episode as segments: starts, durations, energy,
                 descriptions, transcript lines (edit this)
  theme.ts       defineTheme(): the three-colour palette, the three
                 typefaces, named tape-box styles
  fonts.ts       local WOFF files for the PDF and image engines
  segments.tsx   the segment engine: waveformBars(), Waveform,
                 TimelineStamps, EnergyMeter, SegmentIndex,
                 TranscriptBlocks, TapeLabel, SignOff
  email.tsx      the release dispatch (Email, 600px)
  page.tsx       the show page / player console (Page, 960px)
  document.tsx   the transcript sheet (Document, A4)
  canvas.tsx     the episode cover (Canvas, 1080 x 1080)
scripts/
  build.tsx      validate gate + renders + email-client previews
  screenshot.ts  Chromium captures for visual checks
docs/screenshots/  captures of the four outputs
out/             build outputs (gitignored)
```

## Fonts

Space Grotesk, Inter and Space Mono, all under the SIL Open Font
License. No font files are committed: the families arrive as
`@fontsource` packages with `npm install`; `src/fonts.ts` hands their
WOFF files to the PDF and image engines, and the HTML roots reference
the same families as web fonts (listed in `webFonts` in
`src/theme.ts`).

## Notes

- **All data is fictional.** Signal & Static, Rafi Cohen, Mara Voss and
  June Park do not exist; neither does the episode, the greenhouse or
  the heron in EP02. Every name, business, price and code in this kit
  is fictional sample data, and the `.example` domain is reserved for
  exactly this use.
- The waveform is an honest drawing of the *declared* segment data —
  durations and energy values written by the kit's author — not an
  analysis of a real audio file, because there is no real audio file.

## License

MIT — see [LICENSE](LICENSE). Fonts are under the SIL Open Font License.

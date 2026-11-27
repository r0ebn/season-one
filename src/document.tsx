/**
 * Episode notes — a transcript-style sheet (A4, one page).
 *
 * Not a summary card: a tape log. A compact light-tone waveform (the
 * same segment computation as the page's console, drawn in ink) sits
 * under the header, then the episode runs down the page as timestamped
 * transcript blocks — stamp, speaker, line — with the credits and the
 * listening notes packed into the foot of the sheet.
 */
import {
  Column,
  Divider,
  Document,
  Heading,
  PageFooter,
  PageNumber,
  Row,
  Text,
  token,
} from "@hyper-elements/react";
import { creditsLine, episode, finePrint, listeningNotes, runtimeLabel, segments, show } from "./data";
import { palette, seasonTheme, webFonts } from "./theme";
import { TapeLabel, TranscriptBlocks, Waveform } from "./segments";

export default function EpisodeNotes() {
  return (
    <Document
      size="A4"
      orientation="portrait"
      margin={[26, 36, 18, 36]}
      theme={seasonTheme}
      title={`Episode notes — ${episode.code} “${episode.title}”, ${show.name}`}
      lang="en"
      fonts={webFonts}
      style={{ fontSize: 12, lineHeight: 1.5, gap: 9 }}
    >
      {/* Sheet header. */}
      <Row style={{ alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <TapeLabel compact />
        <Text style={{ apply: ["cue"], color: palette.limeDeep, textAlign: "right" }}>
          Episode notes · {episode.code}
        </Text>
      </Row>

      <Divider />

      <Row style={{ gap: 24, alignItems: "end" }}>
        <Column style={{ gap: 3 }}>
          <Heading level={1} style={{ fontSize: 30, lineHeight: 1.05 }}>
            {episode.title}
          </Heading>
          <Text style={{ fontSize: 13, lineHeight: 1.4, color: token("colors.muted") }}>{episode.standfirst}</Text>
        </Column>
        <Column style={{ gap: 2, alignItems: "end", flex: "none" }}>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 11, lineHeight: 1.5, textAlign: "right" }}>
            {episode.releaseShort.toUpperCase()}
          </Text>
          <Text
            style={{
              fontFamily: token("fonts.mono"),
              fontSize: 11,
              lineHeight: 1.5,
              textAlign: "right",
              color: token("colors.muted"),
            }}
          >
            {runtimeLabel} · {segments.length} SEGMENTS
          </Text>
          <Text
            style={{
              fontFamily: token("fonts.mono"),
              fontSize: 11,
              lineHeight: 1.5,
              textAlign: "right",
              color: token("colors.muted"),
            }}
          >
            HOST {show.host.toUpperCase()} · GUEST {episode.guest.toUpperCase()}
          </Text>
        </Column>
      </Row>

      {/* The tape, drawn small in ink — same segment data, print tone. */}
      <Column style={{ gap: 2 }}>
        <Waveform width={523} height={58} tone="light" pitch={5} />
        <Row style={{ gap: 16 }}>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 9, color: token("colors.muted") }}>
            00:00
          </Text>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 9, color: token("colors.muted") }}>
            WAVEFORM COMPUTED FROM SEGMENT DURATIONS + ENERGY · TICKS MARK SEGMENT JOINS
          </Text>
          <Text
            style={{
              fontFamily: token("fonts.mono"),
              fontSize: 9,
              color: token("colors.muted"),
              textAlign: "right",
              flex: 1,
            }}
          >
            {runtimeLabel}
          </Text>
        </Row>
      </Column>

      <Divider />

      {/* The tape log. */}
      <TranscriptBlocks />

      <Divider />

      {/* Foot of the sheet: listening notes + credits, side by side. */}
      <Row style={{ gap: 24, alignItems: "start" }}>
        <Column style={{ gap: 4, flex: 1.2 }}>
          <Text style={{ apply: ["stampLabel"] }}>Listening notes</Text>
          {listeningNotes.map((note) => (
            <Text key={note} style={{ fontSize: 10.5, lineHeight: 1.45, color: token("colors.muted") }}>
              — {note}
            </Text>
          ))}
        </Column>
        <Column style={{ gap: 4, flex: 1 }}>
          <Text style={{ apply: ["stampLabel"] }}>Credits</Text>
          <Text style={{ fontSize: 10.5, lineHeight: 1.45, color: token("colors.muted") }}>{creditsLine}</Text>
          <Text style={{ fontSize: 10.5, lineHeight: 1.45, color: token("colors.muted") }}>
            {finePrint[0]}
          </Text>
        </Column>
      </Row>

      <PageFooter style={{ padding: [7, 0, 0], border: { top: `1px solid ${palette.border}` } }}>
        <Row style={{ gap: 16 }}>
          <Text style={{ fontSize: 9.5, color: token("colors.muted") }}>
            {show.name} · {episode.code} “{episode.title}” · {show.site} · {show.email}
          </Text>
          <Text style={{ width: 110, textAlign: "right", fontSize: 9.5, color: token("colors.muted") }}>
            Page <PageNumber /> of <PageNumber total />
          </Text>
        </Row>
      </PageFooter>
    </Document>
  );
}

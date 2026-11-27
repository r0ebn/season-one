/**
 * Episode cover (1080 × 1080).
 *
 * A record-sleeve treatment of the same segment data: the tape label at
 * the top, the title set huge, the waveform — computed from the
 * segments, ticks and all — running across the middle like a groove,
 * and the pressing details (host, guest, date, runtime) in mono at the
 * foot. Rendered to PNG and SVG by `renderImage()`.
 */
import { Canvas, Column, Heading, LineBreak, Row, Text, token } from "@hyper-elements/react";
import { episode, runtimeLabel, segments, show } from "./data";
import { palette, seasonTheme } from "./theme";
import { TapeLabel, Waveform } from "./segments";

export default function EpisodeCover() {
  return (
    <Canvas
      width={1080}
      height={1080}
      theme={seasonTheme}
      title={`${show.name} ${episode.code} — ${episode.title}`}
      lang="en"
      style={{
        backgroundColor: palette.ink,
        color: palette.paper,
        padding: [64, 64],
        gap: 24,
        justifyContent: "space-between",
      }}
    >
      <Row style={{ alignItems: "center" }}>
        <TapeLabel light />
        <Text style={{ apply: ["chip"], flex: "none", fontSize: 16 }}>
          {episode.code}
        </Text>
      </Row>

      <Column style={{ gap: 20 }}>
        <Text style={{ apply: ["cue"], color: palette.lime, fontSize: 14 }}>
          {show.season} · Episode {episode.code.slice(2)} · {episode.releaseLabel}
        </Text>
        <Heading level={1} style={{ fontSize: 104, lineHeight: 0.98, color: palette.paper }}>
          Static
          <LineBreak />
          Bloom
        </Heading>
        <Text
          style={{
            fontFamily: token("fonts.heading"),
            fontSize: 30,
            lineHeight: 1.3,
            color: palette.mutedOnDark,
          }}
        >
          {episode.standfirst}
        </Text>
      </Column>

      <Column style={{ gap: 10 }}>
        <Waveform width={952} height={210} tone="dark" pitch={8} />
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 13, color: palette.mutedOnDark, letterSpacing: 1 }}>
          {segments.length} SEGMENTS · EVERY TICK IS A CHAPTER JOIN
        </Text>
      </Column>

      <Row style={{ gap: 16, alignItems: "end" }}>
        <Column style={{ gap: 4 }}>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 15, color: palette.paper, letterSpacing: 1 }}>
            HOST {show.host.toUpperCase()}
          </Text>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 15, color: palette.mutedOnDark, letterSpacing: 1 }}>
            WITH {episode.guest.toUpperCase()}
          </Text>
        </Column>
        <Text
          style={{
            fontFamily: token("fonts.mono"),
            fontSize: 15,
            color: palette.lime,
            letterSpacing: 1,
            textAlign: "right",
            flex: 1,
          }}
        >
          {runtimeLabel} · {show.site.toUpperCase()}
        </Text>
      </Row>
    </Canvas>
  );
}

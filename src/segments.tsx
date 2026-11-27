/**
 * The segment engine: artwork and listings computed from `segments`.
 *
 * `waveformBars()` walks the episode's timeline. Every bar's horizontal
 * position is a moment in the episode; the segment that owns that moment
 * sets the bar's height through its `energy`, scaled by a deterministic
 * per-bar variation (a hash of the bar index — no randomness, so every
 * build draws the same tape). Segment lengths set where each segment's
 * run of bars starts and ends, and a bright tick marks each boundary.
 * Edit a duration or an energy in `src/data.ts` and the drawing changes.
 *
 * The listings in this file are the same data read as text: a track
 * index for screens, and timestamped transcript blocks for print.
 */
import { Column, Line, Rect, Row, Span, Svg, Text, token } from "@hyper-elements/react";
import { clock, segments, show, stamp, totalSec, type Segment } from "./data";
import { palette } from "./theme";

/* ------------------------------------------------------------------ */
/* Waveform geometry                                                   */
/* ------------------------------------------------------------------ */

export interface WaveBar {
  x: number;
  height: number;
  segmentIndex: number;
  boundary: boolean;
}

/** Deterministic 0–1 variation for a bar index (stable across builds). */
function variation(i: number): number {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function waveformBars(width: number, height: number, pitch = 7): WaveBar[] {
  const bars: WaveBar[] = [];
  const count = Math.floor(width / pitch);
  for (let i = 0; i < count; i++) {
    const x = i * pitch + pitch / 2;
    const atSec = (x / width) * totalSec;
    let segmentIndex = segments.findIndex(
      (s) => atSec >= s.startSec && atSec < s.startSec + s.durationSec,
    );
    if (segmentIndex < 0) segmentIndex = segments.length - 1;
    const segment = segments[segmentIndex];
    const local = (atSec - segment.startSec) / segment.durationSec; // 0–1 inside the segment
    const swell = 0.75 + 0.25 * Math.sin(local * Math.PI); // segments swell mid-way, settle at the joins
    const h = Math.max(3, height * segment.energy * swell * (0.3 + 0.7 * variation(i)));
    bars.push({ x, height: h, segmentIndex, boundary: false });
  }
  return bars;
}

export function segmentBoundaryX(segment: Segment, width: number): number {
  return (segment.startSec / totalSec) * width;
}

/* ------------------------------------------------------------------ */
/* Drawn blocks                                                        */
/* ------------------------------------------------------------------ */

/**
 * The episode drawn as a tape waveform. `tone` picks the ink: lime bars
 * on near-black, or near-black bars on paper; boundary ticks always use
 * the opposite accent so the segment joins stay visible.
 */
export function Waveform({
  width,
  height,
  tone = "dark",
  pitch = 7,
}: {
  width: number;
  height: number;
  tone?: "dark" | "light";
  pitch?: number;
}) {
  const bars = waveformBars(width, height, pitch);
  const barColor = tone === "dark" ? palette.lime : palette.ink;
  const tickColor = tone === "dark" ? palette.paper : palette.limeDeep;
  const mid = height / 2;
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      title={`Waveform of the episode, drawn from its ${segments.length} segments.`}
    >
      <Line x1={0} y1={mid} x2={width} y2={mid} style={{ stroke: barColor, strokeWidth: 1, opacity: 0.25 }} />
      {bars.map((bar, i) => (
        <Rect
          key={i}
          x={bar.x - 1.6}
          y={mid - bar.height / 2}
          width={3.2}
          height={bar.height}
          rx={1.6}
          style={{ fill: barColor, opacity: 0.55 + 0.45 * (bar.height / height) }}
        />
      ))}
      {segments.slice(1).map((segment) => {
        const x = segmentBoundaryX(segment, width);
        return (
          <Line
            key={segment.startSec}
            x1={x}
            y1={4}
            x2={x}
            y2={height - 4}
            style={{ stroke: tickColor, strokeWidth: 1.4, opacity: 0.8 }}
          />
        );
      })}
    </Svg>
  );
}

/** Segment start stamps laid out in proportion to segment durations. */
export function TimelineStamps() {
  return (
    <Row style={{ gap: 0 }}>
      {segments.map((segment, i) => (
        <Text
          key={segment.startSec}
          style={{
            flex: segment.durationSec,
            fontFamily: token("fonts.mono"),
            fontSize: 9.5,
            color: token("colors.muted"),
            lineHeight: 1.3,
          }}
        >
          {i + 1}·{stamp(segment.startSec)}
        </Text>
      ))}
    </Row>
  );
}

/** A segment's energy as a small drawn meter: 64px wide, filled by energy. */
export function EnergyMeter({ energy, width = 64 }: { energy: number; width?: number }) {
  return (
    <Svg width={width} height={8} viewBox={`0 0 ${width} 8`} title={`Energy ${Math.round(energy * 100)} percent.`}>
      <Rect x={0} y={1} width={width} height={6} rx={3} style={{ fill: palette.paperDeep }} />
      <Rect x={0} y={1} width={Math.max(6, width * energy)} height={6} rx={3} style={{ fill: palette.limeDeep }} />
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Text blocks                                                         */
/* ------------------------------------------------------------------ */

/** The show's tape-box label: name in Space Grotesk, strapline in mono. */
export function TapeLabel({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Column style={{ gap: 3 }}>
      <Text
        style={{
          fontFamily: token("fonts.heading"),
          fontSize: compact ? 16 : 20,
          fontWeight: 700,
          letterSpacing: compact ? 1.6 : 2.6,
          lineHeight: 1,
          color: light ? palette.paper : palette.ink,
        }}
      >
        SIGNAL<Span style={{ color: light ? palette.lime : palette.limeDeep }}>{"\u00A0&\u00A0"}</Span>STATIC
      </Text>
      <Text
        style={{
          fontFamily: token("fonts.mono"),
          fontSize: 10,
          letterSpacing: 2.4,
          lineHeight: 1,
          color: light ? palette.mutedOnDark : palette.muted,
        }}
      >
        {show.season.toUpperCase()} · {show.cadence.toUpperCase()}
      </Text>
    </Column>
  );
}

/**
 * The segment index: number, stamp, title + description, duration and
 * an energy meter — the episode as a track listing.
 */
export function SegmentIndex({ compact = false, meters = true }: { compact?: boolean; meters?: boolean }) {
  return (
    <Column style={{ gap: compact ? 6 : 12 }}>
      {segments.map((segment, i) => (
        <Row key={segment.startSec} style={{ gap: 14, alignItems: "start" }}>
          <Text
            style={{
              fontFamily: token("fonts.mono"),
              fontSize: compact ? 11 : 12.5,
              fontWeight: 700,
              color: palette.limeDeep,
              width: compact ? 62 : 74,
              flex: "none",
              lineHeight: 1.5,
            }}
          >
            {String(i + 1).padStart(2, "0")} {stamp(segment.startSec)}
          </Text>
          <Column style={{ gap: 1, flex: 1 }}>
            <Text style={{ fontSize: compact ? 12.5 : 15, fontWeight: 700, lineHeight: 1.35 }}>{segment.title}</Text>
            <Text style={{ fontSize: compact ? 11 : 13.5, lineHeight: 1.45, color: token("colors.muted") }}>
              {segment.description}
            </Text>
          </Column>
          <Column style={{ gap: 4, alignItems: "end", flex: "none", width: 76 }}>
            <Text style={{ fontFamily: token("fonts.mono"), fontSize: compact ? 10.5 : 11.5, color: token("colors.muted") }}>
              {clock(segment.durationSec)}
            </Text>
            {meters ? (
              <EnergyMeter energy={segment.energy} width={64} />
            ) : (
              <Text
                style={{
                  fontFamily: token("fonts.mono"),
                  fontSize: 10,
                  color: palette.limeDeep,
                  textAlign: "right",
                }}
              >
                {Math.round(segment.energy * 100)}% HOT
              </Text>
            )}
          </Column>
        </Row>
      ))}
    </Column>
  );
}

/**
 * Transcript-style blocks for print: stamp, speaker, then the segment's
 * transcript line under its title. Reads like a tape log, not a summary.
 */
export function TranscriptBlocks() {
  return (
    <Column style={{ gap: 9 }}>
      {segments.map((segment, i) => (
        <Row key={segment.startSec} style={{ gap: 12, alignItems: "start" }}>
          <Text
            style={{
              fontFamily: token("fonts.mono"),
              fontSize: 10.5,
              fontWeight: 700,
              color: palette.limeDeep,
              width: 40,
              flex: "none",
              lineHeight: 1.45,
            }}
          >
            {stamp(segment.startSec)}
          </Text>
          <Column style={{ gap: 1 }}>
            <Text style={{ fontSize: 11.5, lineHeight: 1.4 }}>
              <Span style={{ fontFamily: token("fonts.mono"), fontSize: 10, fontWeight: 700, letterSpacing: 0.8 }}>
                {segment.speaker}
              </Span>
              <Span style={{ fontWeight: 700 }}> — {segment.title}. </Span>
              {segment.transcript}
            </Text>
          </Column>
        </Row>
      ))}
    </Column>
  );
}

/** One-line sign-off used at the foot of the screens. */
export function SignOff({ light = false }: { light?: boolean }) {
  return (
    <Column style={{ gap: 2 }}>
      <Text style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.5, color: light ? palette.paper : palette.ink }}>
        {show.name} · {show.tagline}
      </Text>
      <Text style={{ fontSize: 13, lineHeight: 1.5, color: light ? palette.mutedOnDark : token("colors.muted") }}>
        {show.site} · {show.email} · Hosted by {show.host}
      </Text>
    </Column>
  );
}

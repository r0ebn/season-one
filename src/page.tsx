/**
 * The show page (960px) — built around a player console.
 *
 * The top of the page is the episode as a machine: tape label, title,
 * the waveform computed from the segment data with its boundary ticks
 * and proportional start stamps, and a press-play row. Underneath, the
 * page opens out asymmetrically — listening notes and the host on the
 * right rail, the full segment index running down the left.
 */
import {
  Button,
  Column,
  Divider,
  Heading,
  Page,
  Row,
  Section,
  Text,
  token,
} from "@hyper-elements/react";
import { episode, episodeSummary, listeningNotes, nextEpisode, runtimeLabel, segments, show } from "./data";
import { palette, seasonTheme, webFonts } from "./theme";
import { SegmentIndex, SignOff, TapeLabel, TimelineStamps, Waveform } from "./segments";

export default function ShowPage() {
  return (
    <Page
      width={960}
      theme={seasonTheme}
      title={`${episode.code} “${episode.title}” — ${show.name}`}
      description={`${show.name} ${episode.code}: ${episode.standfirst}. Hosted by ${show.host} with ${episode.guest}. ${runtimeLabel}.`}
      lang="en"
      fonts={webFonts}
      style={{ gap: 0 }}
    >
      {/* The console. */}
      <Section
        tokens={{ colors: { background: palette.ink, foreground: palette.paper, muted: palette.mutedOnDark } }}
        style={{ backgroundColor: palette.ink, padding: [32, 40, 36], gap: 24, mobile: { padding: [24, 24, 28] } }}
      >
        <Row style={{ alignItems: "center" }}>
          <TapeLabel light />
          <Button href={episode.subscribeHref} variant="lime" style={{ flex: "none" }}>
            Subscribe free
          </Button>
        </Row>

        <Column style={{ gap: 10 }}>
          <Text style={{ apply: ["cue"], color: palette.lime }}>
            {episode.code} · {episode.releaseLabel} · With {episode.guest}
          </Text>
          <Heading level={1} style={{ fontSize: 64, color: palette.paper, mobile: { fontSize: 40 } }}>
            {episode.title}
          </Heading>
          <Text
            style={{
              fontFamily: token("fonts.heading"),
              fontSize: 22,
              lineHeight: 1.35,
              color: palette.mutedOnDark,
              mobile: { fontSize: 18 },
            }}
          >
            {episode.standfirst}
          </Text>
        </Column>

        <Column style={{ gap: 8 }}>
          <Waveform width={880} height={168} tone="dark" />
          <TimelineStamps />
        </Column>

        <Row style={{ gap: 16, alignItems: "center" }}>
          <Button href={episode.listenHref} variant="lime" style={{ flex: "none" }}>
            Press play — {runtimeLabel}
          </Button>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 12, lineHeight: 1.5, color: palette.mutedOnDark }}>
            {segments.length} SEGMENTS · WAVEFORM DRAWN FROM THE SEGMENT DATA — EVERY TICK IS A CHAPTER JOIN
          </Text>
        </Row>
      </Section>

      {/* Index on the left, rail on the right. */}
      <Section style={{ padding: [36, 40, 0], mobile: { padding: [28, 24, 0] } }}>
        <Row style={{ gap: 28, alignItems: "start" }}>
          <Column style={{ gap: 14, flex: 2.1 }}>
            <Text style={{ apply: ["cue"], color: palette.limeDeep }}>Segment index</Text>
            <SegmentIndex />
          </Column>
          <Column style={{ gap: 20, flex: 1 }}>
            <Column style={{ gap: 8 }}>
              <Text style={{ apply: ["cue"], color: palette.limeDeep }}>About this episode</Text>
              <Text style={{ fontSize: 14.5, lineHeight: 1.65 }}>{episodeSummary}</Text>
            </Column>
            <Divider />
            <Column style={{ gap: 8 }}>
              <Text style={{ apply: ["cue"], color: palette.limeDeep }}>Listening notes</Text>
              {listeningNotes.map((note) => (
                <Text key={note} style={{ fontSize: 14, lineHeight: 1.55, color: token("colors.muted") }}>
                  — {note}
                </Text>
              ))}
            </Column>
            <Divider />
            <Column style={{ gap: 8 }}>
              <Text style={{ apply: ["cue"], color: palette.limeDeep }}>Your host</Text>
              <Text style={{ fontSize: 15, fontWeight: 700 }}>{show.host}</Text>
              <Text style={{ fontSize: 14, lineHeight: 1.6, color: token("colors.muted") }}>{show.hostBio}</Text>
            </Column>
          </Column>
        </Row>
      </Section>

      {/* Next tape + about the show. */}
      <Section style={{ padding: [36, 40, 44], gap: 24, mobile: { padding: [28, 24, 32] } }}>
        <Row style={{ gap: 24, alignItems: "start" }}>
          <Column style={{ apply: ["inkPanel"], gap: 8, flex: 1 }}>
            <Text style={{ apply: ["cue"], color: palette.lime }}>
              Next tape · {nextEpisode.releaseShort}
            </Text>
            <Text style={{ fontFamily: token("fonts.heading"), fontSize: 22, fontWeight: 700, color: palette.paper }}>
              {nextEpisode.code} — {nextEpisode.title}
            </Text>
            <Text style={{ fontSize: 14.5, lineHeight: 1.55, color: palette.mutedOnDark }}>{nextEpisode.teaser}</Text>
          </Column>
          <Column style={{ gap: 8, flex: 1 }}>
            <Text style={{ apply: ["cue"], color: palette.limeDeep }}>About the show</Text>
            <Text style={{ fontSize: 15, lineHeight: 1.65 }}>{show.premise}</Text>
            <Text style={{ fontSize: 14, lineHeight: 1.6, color: token("colors.muted") }}>
              {show.cadence} Subscriber dispatches land first, like the one that announced this episode to{" "}
              {show.site} readers.
            </Text>
          </Column>
        </Row>

        <Divider />
        <SignOff />
      </Section>
    </Page>
  );
}

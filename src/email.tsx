/**
 * EP01 release dispatch — the email (600px).
 *
 * Written like a note from the tape desk, not a flyer: a dated dispatch
 * line, the episode, a black press-play strip, then the whole tape as a
 * numbered track listing generated from the segment data. No Svg here —
 * email clients can't draw it — so the listing's stamps, durations and
 * energy meters carry the episode instead.
 */
import {
  Button,
  Column,
  Divider,
  Email,
  Heading,
  Link,
  List,
  ListItem,
  Row,
  Section,
  Span,
  Text,
  token,
} from "@hyper-elements/react";
import { episode, listeningNotes, nextEpisode, runtimeLabel, segments, show, subscriber } from "./data";
import { palette, seasonTheme, webFonts } from "./theme";
import { SegmentIndex, SignOff, TapeLabel } from "./segments";

export default function ReleaseEmail() {
  return (
    <Email
      width={600}
      theme={seasonTheme}
      title={`${episode.code} “${episode.title}” is out now — ${show.name}`}
      previewText={`${subscriber.firstName} — ${episode.code} “${episode.title}” just landed. ${runtimeLabel}, ${segments.length} segments, with ${episode.guest}.`}
      lang="en"
      fonts={webFonts}
      style={{ gap: 0 }}
    >
      {/* Tape-desk header: label on black, dispatch line in mono. */}
      <Section
        tokens={{ colors: { background: palette.ink, foreground: palette.paper } }}
        style={{ backgroundColor: palette.ink, padding: [30, 40, 26], gap: 18, mobile: { padding: [24, 24, 20] } }}
      >
        <Row style={{ alignItems: "center" }}>
          <TapeLabel light />
          <Text style={{ apply: ["cue"], color: palette.lime, textAlign: "right", mobile: { textAlign: "left" } }}>
            Release dispatch
          </Text>
        </Row>
        <Text style={{ fontFamily: token("fonts.mono"), fontSize: 12, color: palette.mutedOnDark, letterSpacing: 1 }}>
          {episode.releaseLabel.toUpperCase()} — FOR SUBSCRIBERS FIRST
        </Text>
      </Section>

      <Section style={{ padding: [30, 40, 36], gap: 22, mobile: { padding: [24, 24, 28] } }}>
        <Column style={{ gap: 12 }}>
          <Text style={{ apply: ["cue"], color: palette.limeDeep }}>
            {episode.code} · {show.season} · {runtimeLabel}
          </Text>
          <Heading level={1}>
            {episode.title} is live, {subscriber.firstName}.
          </Heading>
          <Text style={{ fontSize: 16.5, lineHeight: 1.65 }}>
            The first episode of {show.name} is out. {episode.standfirst} — with {episode.guest},{" "}
            {episode.guestRole.toLowerCase()}, recorded at dawn over three springs of seedlings.
          </Text>
          <Text style={{ fontSize: 15, lineHeight: 1.6, color: token("colors.muted") }}>
            You subscribed for first listens, so here it is before the public feed updates tonight.
          </Text>
        </Column>

        {/* Press-play strip. */}
        <Row
          style={{
            backgroundColor: palette.ink,
            borderRadius: 10,
            padding: [16, 20],
            gap: 16,
            alignItems: "center",
          }}
        >
          <Button href={episode.listenHref} variant="lime" style={{ flex: "none", width: 168 }}>
            Press play
          </Button>
          <Text style={{ fontFamily: token("fonts.mono"), fontSize: 12, lineHeight: 1.5, color: palette.paper }}>
            {episode.code} — {runtimeLabel} · {segments.length} SEGMENTS
            <Span style={{ color: palette.mutedOnDark }}> · headphones recommended</Span>
          </Text>
        </Row>

        <Divider />

        {/* The tape itself: a track listing straight from the segments. */}
        <Column style={{ gap: 12 }}>
          <Text style={{ apply: ["cue"], color: palette.limeDeep }}>The tape, segment by segment</Text>
          <SegmentIndex compact meters={false} />
          <Text style={{ fontSize: 13.5, lineHeight: 1.55, color: token("colors.muted") }}>
            The percentage beside each segment is how hot that stretch runs — the dawn tape at{" "}
            <Span style={{ fontWeight: 700, color: palette.ink }}>12:05</Span> is the loudest this show has ever been.
          </Text>
        </Column>

        <Divider />

        <Column style={{ gap: 10 }}>
          <Text style={{ apply: ["cue"], color: palette.limeDeep }}>Before you listen</Text>
          <List style={{ gap: 8, fontSize: 15, lineHeight: 1.55, indent: 20 }}>
            {listeningNotes.map((note) => (
              <ListItem key={note}>{note}</ListItem>
            ))}
          </List>
        </Column>

        {/* Next tape. */}
        <Column style={{ apply: ["inkPanel"], gap: 8 }}>
          <Text style={{ apply: ["cue"], color: palette.lime }}>
            Next tape · {nextEpisode.releaseShort}
          </Text>
          <Text style={{ fontFamily: token("fonts.heading"), fontSize: 20, fontWeight: 700, color: palette.paper }}>
            {nextEpisode.code} — {nextEpisode.title}
          </Text>
          <Text style={{ fontSize: 14.5, lineHeight: 1.55, color: palette.mutedOnDark }}>{nextEpisode.teaser}</Text>
        </Column>

        <Text style={{ fontSize: 15, lineHeight: 1.6 }}>
          Full show notes and the timestamped transcript sheet live at{" "}
          <Link href={episode.notesHref}>{show.site}/episodes/ep01/notes</Link>. Tell us which segment stayed with
          you — replies go straight to {show.host.split(" ")[0]}.
        </Text>

        <Divider />

        <Column style={{ gap: 8 }}>
          <SignOff />
          <Text style={{ fontSize: 12, lineHeight: 1.6, color: token("colors.muted") }}>
            You&rsquo;re receiving this because you subscribed to {show.name}. Manage your subscription any time at{" "}
            <Link href={episode.subscribeHref} style={{ color: token("colors.muted") }}>
              {show.site}/subscribe
            </Link>
            .
          </Text>
        </Column>
      </Section>
    </Email>
  );
}

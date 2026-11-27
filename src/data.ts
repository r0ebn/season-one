/**
 * Season One — the episode, as segments.
 *
 * Everything in this kit is downstream of the segment list below. Each
 * segment carries a start, a duration and an energy value (0–1, how
 * intense that stretch of audio is). The waveform artwork is computed
 * from those numbers, the show notes and the transcript sheet are the
 * segments read as text, and the release email is the segments read as
 * a track listing. Lengthen a segment or raise its energy and every
 * output moves.
 *
 * The show, the host, the guest and the subscriber are fictional.
 * Dates are fixed strings; segment times are seconds.
 */

export const show = {
  name: "Signal & Static",
  season: "Season One",
  tagline: "Stories from the noise floor.",
  premise:
    "A weekly podcast about the sounds we live inside — field recordings, forgotten frequencies and the people who listen closely.",
  host: "Rafi Cohen",
  hostRole: "Host & producer",
  hostBio:
    "Rafi Cohen spent a decade cutting radio documentaries before trading the studio for a handheld recorder. Signal & Static is his attempt to slow listening down: one sound, one story, one episode at a time.",
  email: "hello@signalandstatic.example",
  site: "signalandstatic.example",
  cadence: "New episodes every Friday.",
} as const;

export const subscriber = {
  firstName: "June",
  lastName: "Park",
  fullName: "June Park",
} as const;

export const episode = {
  code: "EP01",
  title: "Static Bloom",
  standfirst: "A greenhouse, a shortwave radio, and the sound of things growing",
  releaseShort: "Fri 12 Mar 2027",
  releaseLabel: "Friday, 12 March 2027",
  guest: "Mara Voss",
  guestRole: "Field recordist & sound artist",
  listenHref: "https://signalandstatic.example/episodes/ep01",
  notesHref: "https://signalandstatic.example/episodes/ep01/notes",
  subscribeHref: "https://signalandstatic.example/subscribe",
} as const;

export interface Segment {
  /** Seconds from the top of the episode. */
  startSec: number;
  /** Length of the segment, in seconds. */
  durationSec: number;
  /** 0–1: how intense this stretch of audio is. Drives the waveform. */
  energy: number;
  title: string;
  description: string;
  /** Transcript-style line for the episode-notes sheet. */
  transcript: string;
  speaker: string;
}

/**
 * EP01, segment by segment. The durations add up to the full runtime
 * (2,538 seconds = 42:18) and each start is the previous segment's end,
 * so the list is also the episode's timeline.
 */
export const segments: Segment[] = [
  {
    startSec: 0,
    durationSec: 134,
    energy: 0.45,
    title: "Cold open — a garden in the static",
    description: "Dawn in the greenhouse; the shortwave radio wakes up before anyone does.",
    transcript:
      "Sounds first, voices later: watering cans, glass, a radio left on overnight — and under it all, soil doing its quiet work.",
    speaker: "TAPE",
  },
  {
    startSec: 134,
    durationSec: 146,
    energy: 0.62,
    title: "Theme & welcome",
    description: "Rafi introduces Season One and the question the season keeps asking.",
    transcript:
      "“Welcome to Signal & Static. I'm Rafi Cohen. This season we ask one question in eight different rooms: how does something quiet become impossible to ignore?”",
    speaker: "RAFI",
  },
  {
    startSec: 280,
    durationSec: 445,
    energy: 0.78,
    title: "What is a bloom?",
    description: "Mara Voss on three springs spent recording the same seedling beds.",
    transcript:
      "“A bloom isn't the flower. It's the moment the whole bed changes key at once. You hear it before you see it — the air gets denser.”",
    speaker: "MARA",
  },
  {
    startSec: 725,
    durationSec: 445,
    energy: 0.92,
    title: "Field tape: greenhouse at dawn",
    description: "Water, glass and shortwave — the full dawn recording, played uncut.",
    transcript:
      "No narration. The complete dawn tape: sprinklers at 05:40, first birds through the vents, the radio finding a station and losing it again.",
    speaker: "TAPE",
  },
  {
    startSec: 1170,
    durationSec: 495,
    energy: 0.7,
    title: "The numbers behind the noise",
    description: "Why busy recordings feel alive: density, decay and surprise.",
    transcript:
      "“Count the events per minute and the dawn tape wins easily. But density isn't life — it's the decays. Every sound finishing is a small promise kept.”",
    speaker: "RAFI + MARA",
  },
  {
    startSec: 1665,
    durationSec: 395,
    energy: 0.55,
    title: "Listener tape",
    description: "A subscriber's recording of a night bus, and everything it hides.",
    transcript:
      "June Park sent us eleven minutes on the last bus home. Listen for the indicator relay — it keeps time better than the engine does.",
    speaker: "JUNE (TAPE)",
  },
  {
    startSec: 2060,
    durationSec: 345,
    energy: 0.84,
    title: "The bloom kit",
    description: "Three listening exercises to try before the next episode lands.",
    transcript:
      "“One minute of stillness. One sound followed all the way to its end. And one noise you've been editing out of your life — keep it in, this week.”",
    speaker: "RAFI",
  },
  {
    startSec: 2405,
    durationSec: 133,
    energy: 0.38,
    title: "Credits & next time",
    description: "Thanks, credits, and a first sound from EP02, “Low Tide Signal”.",
    transcript:
      "“Static Bloom was made by Rafi Cohen with Mara Voss. Next week: a hydrophone, a tidal flat, and a heron with strong opinions.”",
    speaker: "RAFI",
  },
];

export const totalSec = segments.reduce((sum, s) => sum + s.durationSec, 0);

/** 2538 -> "42:18" */
export function clock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** 280 -> "04:40" (segment start labels) */
export function stamp(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export const runtimeLabel = clock(totalSec);

export const episodeSummary =
  "For the first episode, Rafi takes a handheld recorder into a community greenhouse at dawn, where field recordist Mara Voss has been capturing the same beds of seedlings for three springs. Between the watering cans and a crackling shortwave radio, they talk about what it means for a sound to bloom — slowly, then all at once — and why the noisiest recordings are often the most alive.";

export const listeningNotes: string[] = [
  "Best on headphones: the dawn tape is binaural, and the greenhouse is wide.",
  "The segment boundaries are real — chapter markers in your podcast app match the stamps printed here.",
  "Keep the noise in: on this show, static is information, not a mistake.",
];

export const nextEpisode = {
  code: "EP02",
  title: "Low Tide Signal",
  releaseShort: "Fri 19 Mar 2027",
  teaser: "A hydrophone, a tidal flat, and a heron that refuses to be recorded.",
} as const;

export const creditsLine =
  "Hosted and produced by Rafi Cohen · Guest Mara Voss · Theme music by The Paper Antennas · Field recordings by Mara Voss and Rafi Cohen";

export const finePrint = [
  "Signal & Static, Rafi Cohen, Mara Voss and June Park are fictional; no real podcast, episode or subscription exists behind this kit.",
  "All names, businesses, prices and codes in this kit are fictional sample data, published for demonstration only.",
];

// THE BLACK BOX SUITE's six plug-ins, one Lab sub-page each: /lab/black-box-suite/<slug>.
// The suite page itself is a LabProject row (scripts/add-black-box-suite-lab.ts); its body holds the
// SUITE_GRID_MARKER line where the six cards render. These pages are code, not DB rows, because every one has the
// same structure (name, hero, what it does, states, under the hood, price line) and pictures with fixed sizes.
// Copy follows each product's itch.io kit (~/Projects/black-box-suite-release/itch/<product>/description.md) and its
// repo README for the technical part; re-check both before changing a claim. Pictures: scripts/make-bbs-images.py.
// STANDING PRINCIPLE (Will): the Lab is educational, not a storefront. A product gets ONE plain text price line with a
// link to its listing. No embedded buy widget, no cart, no sales pitch on /lab pages (the parked widget page lives on
// branch shop-itch-widget). Don't call ROYGBIV a "harmonizer" (an Eventide mark): it's a pitch harmony plug-in.
import images from "./black-box-suite-images.json";

export const SUITE_SLUG = "black-box-suite";
/** A line in the suite page's Markdown body that is replaced by the six plug-in cards. */
export const SUITE_GRID_MARKER = "{{plugins}}";
export const SUITE_BUNDLE_URL = "https://itch.io/s/234796/the-black-box-suite-all-six";

type ImageKey = keyof typeof images;
export type SuiteImage = { src: string; srcSet: string; width: number; height: number; alt: string; caption?: string };
export type SuitePlugin = {
  slug: string;
  name: string;
  no: number;
  kind: string;
  /** One line for the suite page's card and the sub-page's lede. */
  line: string;
  thumb: SuiteImage;
  hero: SuiteImage;
  /** "What it does": 2-4 sentences, plain text. */
  what: string[];
  states: SuiteImage[];
  /** "Under the hood": short paragraphs, accurate to the repo README. */
  hood: string[];
  price: string;
  itchUrl: string;
  /** A 6-second silent loop from the plug-in's v3 film, shown after "What it does" (src/components/LoopClip.tsx). */
  clip: SuiteClip;
  /** The plug-in's full v3 film (with sound), at the bottom of its page (src/components/FilmPlayer.tsx). */
  film: SuiteFilm;
};
/** Files in public/lab/bbs/film/, made by scripts/make-bbs-films.sh (1280x720 H.264 + AAC, WEBP poster = the thumbnail). */
export type SuiteFilm = { name: string; mp4: string; poster: string; width: number; height: number };
const film = (slug: string, name: string): SuiteFilm => ({
  name,
  mp4: `/lab/bbs/film/${slug}-film.mp4`,
  poster: `/lab/bbs/film/${slug}-film-poster.webp`,
  width: 1280,
  height: 720,
});
/** The suite trailer, at the bottom of the suite's own page (the {{film}} line in its body). */
export const SUITE_FILM = film("suite", "THE BLACK BOX SUITE");
/** A line in the suite page's Markdown body that is replaced by the suite film. */
export const SUITE_FILM_MARKER = "{{film}}";
/** Files in public/lab/bbs/video/, made by scripts/make-bbs-clips.sh (1280x720 H.264 + VP9, no audio, WEBP poster). */
export type SuiteClip = {
  name: string;
  mp4: string;
  webm: string;
  poster: string;
  width: number;
  height: number;
  /** Seconds into the loop where the poster was taken; playback starts there so still and motion match. */
  start: number;
  /** What the clip shows, for screen readers. */
  label: string;
  /** One plain sentence under the clip. */
  caption: string;
};

const img = (key: ImageKey, alt: string, caption?: string): SuiteImage => ({ ...images[key], alt, caption });
const clip = (slug: string, name: string, start: number, label: string, caption: string): SuiteClip => ({
  name,
  mp4: `/lab/bbs/video/${slug}-loop.mp4`,
  webm: `/lab/bbs/video/${slug}-loop.webm`,
  poster: `/lab/bbs/video/${slug}-poster.webp`,
  width: 1280,
  height: 720,
  start,
  label: `${label} A silent six-second loop.`,
  caption,
});

const FORMATS = "VST3 and Audio Unit, macOS 11 or later, Apple Silicon and Intel in one universal build, signed and notarized by Apple.";

export const SUITE_PLUGINS: SuitePlugin[] = [
  {
    slug: "crank",
    name: "CRANK",
    no: 1,
    kind: "Distortion",
    line: "A degradation pedal with one big knob, 0 to 11, that you can't fully predict.",
    thumb: img("crank-thumb", "CRANK's big crank knob at 0, ringed by its smaller knobs."),
    hero: img(
      "crank-editor",
      "The CRANK editor at rest: the big crank knob reads 0.0, ringed by DRIVE, CRUSH, WOW, RING, SEED, SPEED, MIX and OUTPUT knobs, each with a small die above it.",
    ),
    what: [
      "CRANK is a distortion and degradation plug-in built around one knob that goes from 0 to 11. Drive, bitcrush, ring modulation and tape-style wow and flutter sit around it.",
      "Turning the crank always raises the volume and the drive. The other three get recruited at random as you turn, so cranking to 7 twice can give two different textures. Turn it back to 0 and you're home at your own knobs.",
      "Found something you love? CAPTURE saves the exact state, including which turn produced it, so recalling it gives the identical sound.",
    ],
    states: [
      img(
        "crank-cranked",
        "CRANK cranked to 9.6: the strain gauge reads 72%, the knob glows red, and the RING die is switched off.",
        "Cranked to 9.6 with the ring modulator's die switched off, so the crank leaves that knob alone.",
      ),
      img(
        "crank-presets",
        "CRANK with its Library menu open, listing factory presets under STUDIO and EXPLORE.",
        "The Library: 25 factory presets (13 STUDIO, 12 EXPLORE), with your own captures below them.",
      ),
    ],
    hood: [
      "The engine was built in Max as two RNBO codebox programs, one for the crank logic and one for the sound, then exported to C++ and wrapped in a custom JUCE editor. The signal runs wow and flutter, then bitcrush, then ring modulation, then a tanh drive, then volume, then a limiter that holds the output at or below -1 dBFS.",
      "Your knobs are never rewritten. The crank works out hidden played values from them: volume and drive climb on a fixed curve, and every small move of the crank draws fresh numbers from a seeded random generator that decide which of the other modules join in and by how much. The same seed and the same moves give the same sound, bit for bit, which is how CAPTURE can recall a moment exactly.",
      "Like the rest of the suite, CRANK has a die above each knob the crank may move (off means that knob plays exactly your setting), a SPEED for how often it re-rolls, and a MIX where 0% is your dry input untouched. It reports zero latency.",
      FORMATS,
    ],
    price: "$5.00",
    itchUrl: "https://willkline.itch.io/crank",
    clip: clip("crank", "CRANK", 3.6, "Close-up of the CRANK editor: the big crank knob turns from 0 to 11, glows red at the top, and returns to 0.", "CRANK's own editor, drawn by the plug-in's code, as the crank goes from 0 to 11 and back."),
    film: film("crank", "CRANK"),
  },
  {
    slug: "reflector",
    name: "REFLECTOR",
    no: 2,
    kind: "Reflections",
    line: "You stand inside a crystal, and your sound bounces off its walls.",
    thumb: img("reflector-thumb", "REFLECTOR's view of a crystal, with the SOUND and YOU dots inside it."),
    hero: img(
      "reflector-editor",
      "The REFLECTOR editor in the Stone Room: a list of places on the left, the crystal drawn in the middle with the SOUND and YOU dots and their reflection paths, and size, wall and drift controls on the right.",
    ),
    what: [
      "REFLECTOR puts you and your sound inside a real 3D shape and works out how the sound bounces off every wall between you. Pick a place, drag YOU and the SOUND around, change the size and the walls, and the pattern of echoes changes with them.",
      "It makes early reflections, the first echoes of a space (up to about 170 ms), not a long reverb tail. There are 132 real shapes to stand in, from a cube to a geodesic dome, and you can listen from up to three spots at once.",
    ],
    states: [
      img(
        "reflector-crystal-cave",
        "REFLECTOR in the Crystal Cave with DRIFT set to RESTLESS: a many-sided crystal full of reflection lines, the SOUND and YOU dots off to one side.",
        "The Crystal Cave with DRIFT on RESTLESS: you and the sound wander, so the space keeps changing under the music.",
      ),
      img(
        "reflector-presets",
        "REFLECTOR with its preset menu open, listing STUDIO everyday spaces and EXPLORE impossible shapes.",
        "25 factory presets: 14 STUDIO spaces (vocal booth, drum room, a stairwell for big drums) and 11 EXPLORE shapes.",
      ),
    ],
    hood: [
      "The geometry engine is C++ running on a background thread: an image-source tracer, ported from the Max prototype's JavaScript, that follows the sound's bounces through the chosen polyhedron and builds an impulse response for each ear from the shape, size, wall materials and positions. The audio side convolves your signal with that response and crossfades to each new one as things move; the plug-in's voice and controls come from an RNBO export inside a custom JUCE editor.",
      "Here the black box is DRIFT: you and the sound wander through the room on your own, slowly or restlessly. SHAKE throws everything to a surprise spot, and UNDO goes back. Dice decide what DRIFT and SHAKE may change (YOU, SOUND, EARS, SHAPE, SIZE, WALLS and DRIFT itself), SPEED runs from x0.25 to x4, and MIX 0% is your dry input untouched. It reports zero latency.",
      FORMATS,
    ],
    price: "$5.00",
    itchUrl: "https://willkline.itch.io/reflector",
    clip: clip("reflector", "REFLECTOR", 2, "REFLECTOR's view of the Whisper Dome: pale lines fan out from the red SOUND dot and the green YOU dot to the walls of the polyhedron.", "REFLECTOR in the Whisper Dome, drawn by the plug-in's code: one line for each path the sound takes off the walls to you."),
    film: film("reflector", "REFLECTOR"),
  },
  {
    slug: "haywire",
    name: "HAYWIRE",
    no: 3,
    kind: "Modulation",
    line: "Tremolo, flanger, phaser and resonance, nudged around your settings by a black box.",
    thumb: img("haywire-thumb", "HAYWIRE's tremolo and flanger knobs, each with a small die above it."),
    hero: img(
      "haywire-editor",
      "The HAYWIRE editor in its warm ember colours: TREMOLO, FLANGER, PHASER and RESONANCE rows of knobs on the left, each with an on switch and a die per knob, and the MASTER panel with RANDOMNESS, SPEED, SENSITIVITY, MIX and the BLACK BOX switch on the right.",
    ),
    what: [
      "HAYWIRE is a modulation plug-in with four stages: tremolo, flanger, phaser and a resonance stage (a filter plus a bank of eight ringing harmonics, all on one pitch). Each stage switches on and off and has its own knobs.",
      "On top sits a black box that keeps the whole chain gently alive. Move one knob and the others answer a little; SENSITIVITY sets how hard. At RANDOMNESS 0 it's an ordinary, predictable modulation pedal.",
    ],
    states: [
      img(
        "haywire-black-box",
        "HAYWIRE with RANDOMNESS at 60% and SPEED at 412 ms: the cyan dots that show what plays sit away from the knob settings.",
        "RANDOMNESS at 60%: the cyan dots show what's playing, the dark marks show where you set each knob.",
      ),
      img(
        "haywire-presets",
        "HAYWIRE with its LIBRARY menu open, listing STUDIO and EXPLORE factory presets.",
        "25 factory presets: 13 STUDIO sounds with the black box kept gentle, 12 EXPLORE that let it roam.",
      ),
    ],
    hood: [
      "The engine started as one gen~ program in Max and was ported line for line to C++, then proven sample-identical to Max's own export of the same code. The signal runs through the resonance stage (a resonant state-variable low-pass and a bank of eight two-pole resonators tuned to the harmonic series, with OVERTONE stretching it like a stiff string), then a six-stage phaser, a stereo flanger and the tremolo, then a slow level match and a limiter at -1 dBFS. Every stage is an exact bypass when its knobs are at 0.",
      "The black box gives each of the 12 knobs a slow random drift around your setting, plus kicks from seeded dice rolls: some at random moments, some set off by your own knob moves. RANDOMNESS scales how far it reaches (0 is exactly your settings), SPEED runs from a lingering 20 seconds to a twitchy 78 ms, each knob has its own die, and MIX 0% is your dry input untouched. It reports zero latency.",
      FORMATS,
    ],
    price: "$5.00",
    itchUrl: "https://willkline.itch.io/haywire",
    clip: clip("haywire", "HAYWIRE", 2, "Close-up of the HAYWIRE editor's flanger and phaser knobs at RANDOMNESS 100%: small cyan dots wander around each knob's setting.", "HAYWIRE's own editor, drawn by the plug-in's code: the flanger and phaser at RANDOMNESS 100%, the cyan dots showing what plays."),
    film: film("haywire", "HAYWIRE"),
  },
  {
    slug: "retort",
    name: "RETORT",
    no: 4,
    kind: "Delay",
    line: "A stereo tape-style delay where every repeat is a ring on a pond.",
    thumb: img("retort-thumb", "RETORT's pond: concentric rings for the repeats, between FEEDBACK and WIDTH arcs."),
    hero: img(
      "retort-editor",
      "The RETORT editor: time and note-value controls on the left, the pond of concentric echo rings in the middle, tone, modulation, ducking and mix controls on the right, and the BLACK BOX strip along the bottom.",
    ),
    what: [
      "RETORT is a stereo tape-style delay: note values or free time, TAP tempo, feedback with low cut, high cut and drive inside the loop, wow and flutter, ping-pong, width, ducking and FREEZE.",
      "In the middle is the pond. Every repeat is a ring, so you can watch the delay as well as hear it: spacing is the delay time, fading is feedback, blur is the high cut and wobble is wow and flutter.",
    ],
    states: [
      img(
        "retort-black-box",
        "RETORT with the black box at 60% randomness: the pond's rings overlap and shift off-centre, and the mint markers move away from the knob settings.",
        "The black box at 60%: mint markers show what's playing; with the NOTE die on it swaps in musical relatives of your note value.",
      ),
      img(
        "retort-freeze",
        "RETORT with FREEZE on: the pond is labelled FROZEN, LOOP HELD.",
        "FREEZE holds the loop and mutes the input, and the pond stops.",
      ),
      img(
        "retort-presets",
        "RETORT with its preset menu open, listing STUDIO delays and EXPLORE presets.",
        "25 factory presets: 12 STUDIO delays (slapback, tape echo, dub loop) and 13 EXPLORE.",
      ),
    ],
    hood: [
      "RETORT began as a gen~ program in Max and was ported line for line to C++, proven bit-identical to Max's own export. Inside: stereo delay lines read with cubic interpolation, a feedback loop with filters and a tanh drive, wow and flutter on the read position, a ping-pong crossfeed and a ducking follower. Frozen, each side loops itself at unity gain, so a held loop doesn't fade away.",
      "The black box is a small program that ticks every 50 ms of audio with a seeded random generator, so a render with the box running comes out the same every time. It may move the 12 controls whose dice are lit, within a range around your settings; at RANDOMNESS 0 nothing moves. RETORT keeps its own tempo (type it or TAP it) rather than following the host, and reports zero latency.",
      FORMATS,
    ],
    price: "$5.00",
    itchUrl: "https://willkline.itch.io/retort",
    clip: clip("retort", "RETORT", 2.5, "RETORT's pond: rings spread out from the left and right centres and fade, one ring per repeat.", "RETORT's pond, drawn by the plug-in's code: every ring is one repeat of the delay."),
    film: film("retort", "RETORT"),
  },
  {
    slug: "thresher",
    name: "THRESHER",
    no: 5,
    kind: "Granulator",
    line: "A granulator and a sample instrument that scatter sound into clouds of grains.",
    thumb: img("thresher-thumb", "THRESHER's memory view: a waveform with blue grains scattered over it."),
    hero: img(
      "thresher-effect",
      "The THRESHER effect granulating live audio: a long grey waveform of the last few seconds with blue and grey grains drawn over it at the read point, and rows of faders for grain, position, pitch, space, levels and the black box below.",
    ),
    what: [
      "THRESHER is a granulator: 24 grain voices read from the last few seconds of your audio and scatter it into clouds, swarms, shimmers and stutters. The screen draws every grain as it fires: width is its size, height its pitch, and grey ones play backwards.",
      "It comes as two plug-ins. THRESHER, the effect, granulates whatever is playing or a sample you drop in. THRESHER Instrument plays from MIDI: hold a key and the grains play from a looping sample, transposed by the note.",
    ],
    states: [
      img(
        "thresher-black-box",
        "The THRESHER effect on live audio at 62% randomness, with the black box's DRIFT view showing how far each fader is from its setting.",
        "The black box at work, with the DRIFT view showing how far each fader is from your setting.",
      ),
      img(
        "thresher-instrument",
        "THRESHER Instrument with its built-in sample loaded: the waveform of the 8-second loop with grains at the read point.",
        "THRESHER Instrument playing its built-in 8-second loop.",
      ),
      img(
        "thresher-instrument-notes",
        "THRESHER Instrument playing from MIDI: grains at several pitches stacked over the sample's waveform.",
        "Playing from MIDI: the grains are transposed by each note.",
      ),
    ],
    hood: [
      "The grain engine was built as a gen~ program in Max and ported line for line to C++, proven bit-identical to Max's own export. Grains read from a stereo circular memory (up to 8 seconds back) or from an 8-second sample; each one gets its own size, envelope, position, pitch, direction and pan, and FREEZE stops the writing so the grains keep re-reading one moment.",
      "THRESHER Instrument is the same code built as a second plug-in that takes MIDI instead of audio. Its built-in loop is generated from sine waves when it loads, not a recording; a sample you load is stored inside your session as lossless 16-bit audio.",
      "The black box moves the faders whose dice are lit as a random walk around your settings, driven by a seeded generator on the audio clock, so renders repeat exactly. With the PITCH die on it jumps by octaves, fifths or fourths. SPEED sets how fast it wanders, and MIX 0% is your dry input untouched. Both plug-ins report zero latency.",
      FORMATS,
    ],
    price: "$5.00",
    itchUrl: "https://willkline.itch.io/thresher",
    clip: clip("thresher", "THRESHER", 2.5, "THRESHER Instrument's view: blue and grey grain shapes appear and fade over a grey waveform.", "THRESHER Instrument, drawn by the plug-in's code: every grain is drawn as it fires over the built-in loop."),
    film: film("thresher", "THRESHER"),
  },
  {
    slug: "roygbiv",
    name: "ROYGBIV",
    no: 6,
    kind: "Pitch harmony",
    line: "Two harmony voices whose black box swaps in new consonant intervals as you play.",
    thumb: img("roygbiv-thumb", "ROYGBIV's pitch lanes: coloured ribbons for the two harmony voices above a dark input ribbon."),
    hero: img(
      "roygbiv-editor",
      "The ROYGBIV editor playing the Kaleidoscope preset: pitch lanes over a keyboard of intervals, with the input as a dark ribbon and the two harmony voices as green, blue and violet ribbons stepping between intervals, and knob groups for VOICE A, VOICE B, CHARACTER, LEVELS and BLACK BOX below.",
    ),
    what: [
      "ROYGBIV (say \"roy-gee-biv\") is a two-voice pitch harmony plug-in. Set two intervals and it sings them along with whatever you feed it.",
      "The screen shows pitch lanes: your input is the dark ribbon, and each harmony voice is a coloured ribbon at its interval, coloured by where it sits on the circle of fifths. With the black box on, the voices trade intervals as you play.",
    ],
    states: [
      img(
        "roygbiv-dissonance",
        "ROYGBIV past 85% randomness: the label reads DISSONANCE ZONE and a voice sits on a dissonant interval.",
        "Past 85% RANDOMNESS the DISSONANCE dial lets a little crunch slip in.",
      ),
      img(
        "roygbiv-dice",
        "ROYGBIV at 60% randomness with only the INTERVAL B die lit: voice B steps between consonant intervals, and the label reads CONSONANT ONLY, R 60% ≤ 85%.",
        "Only one die lit: the box may move INTERVAL B and nothing else. Below 85% it only swaps in consonant intervals.",
      ),
      img(
        "roygbiv-presets",
        "ROYGBIV with its factory preset list open: STUDIO harmonies on the left, EXPLORE presets on the right.",
        "24 factory presets: 13 STUDIO harmonies that stay put and 11 EXPLORE with the black box at work.",
      ),
    ],
    hood: [
      "Each harmony voice is a delay-line pitch shifter; WINDOW (20 to 200 ms) sets its grain, from tight to smooth. The engine began as a gen~ program in Max and was ported line for line to C++, proven bit-identical to Max's own export. The dry signal is never delayed, so the plug-in reports zero latency, though the shifted voices sit about half a window behind it.",
      "The rule that keeps it musical: below 85% RANDOMNESS, an interval swap only picks unison, thirds, fourths, fifths, sixths or the octave, always in tune. Past 85%, DISSONANCE lets a share of swaps land on seconds, sevenths, a tritone or a slightly detuned interval, never more than 25 cents off. Each swap crossfades over 40 ms, the other knobs drift in a slow random walk, and every control has its own seeded random stream, so a bounce repeats exactly. SPEED runs from a swap every 2 seconds to twice a second, and MIX 0% is your dry input untouched.",
      FORMATS,
    ],
    price: "$5.00",
    itchUrl: "https://willkline.itch.io/roygbiv",
    clip: clip("roygbiv", "ROYGBIV", 0.1, "Close-up of ROYGBIV's pitch lanes: the green ribbon of voice A holds a fifth while voice B's ribbon steps between a minor sixth and an octave.", "ROYGBIV's pitch lanes, drawn by the plug-in's code: voice B trades intervals while voice A holds its fifth."),
    film: film("roygbiv", "ROYGBIV"),
  },
];

export const findSuitePlugin = (slug: string) => SUITE_PLUGINS.find((p) => p.slug === slug);

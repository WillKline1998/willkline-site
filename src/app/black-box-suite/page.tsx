import type { Metadata } from "next";
import Link from "next/link";
import { openGraph } from "@/lib/seo";
import { Markdown } from "@/components/Markdown";

// THE BLACK BOX SUITE product page: the commerce side of the suite, deliberately OUTSIDE /lab.
// STANDING PRINCIPLE (Will): Lab entries never carry price/store links/commerce; "product pages are the place for
// that" (docs/DECISIONS.md, 2026-11-29). So the Lab entry (/lab/black-box-suite) stays educational and must NOT link
// here; this page may link to the Lab for the thinking behind the suite.
// Copy is the live itch.io listings' text, verbatim (willkline.itch.io/crank, /reflector); screenshots are the
// listings' own images, saved to public/black-box-suite/. Checkout and file delivery stay on itch.io: the buy box is
// itch.io's official embeddable widget (https://itch.io/docs/creators/widget), the exact snippet the "Embed" link
// on each listing generates. Its id is the itch.io project id; colours could be set with ?dark=true or
// ?bg_color=&fg_color=&link_color=&border_color=&border_width= (hex without #), left at itch's default here.

type Product = {
  slug: string;
  name: string;
  number: string;
  itchId: number;
  itchUrl: string;
  tagline: string;
  cover: string;
  shots: { src: string; alt: string }[];
  body: string;
};

const products: Product[] = [
  {
    slug: "crank",
    name: "CRANK",
    number: "No. 1",
    itchId: 5488557,
    itchUrl: "https://willkline.itch.io/crank",
    tagline: "A degradation pedal with one knob. Turn it to 11 and the sound takes itself apart.",
    cover: "/black-box-suite/crank-cover.webp",
    shots: [
      { src: "/black-box-suite/crank-at-2-5.webp", alt: "CRANK with the crank at 2.5." },
      { src: "/black-box-suite/crank-at-0.webp", alt: "CRANK at rest, the crank at 0." },
      { src: "/black-box-suite/crank-at-11.webp", alt: "CRANK at 11: the knob glows red and the strain gauge and scope crack." },
    ],
    body: `CRANK is a degradation pedal built around a single idea: one knob, 0 to 11, that you can't fully predict.

Turning the crank always does two things for certain: volume and drive climb, every time, no exceptions. That's the deterministic backbone: no matter how far you push it, CRANK can never randomize itself into silence.

But alongside that certainty, three more modules: bitcrush, ring modulation, and wow/flutter, get recruited at random as you turn. Crank to 7 twice in a row and you'll get two different textures: same destination, different path. Crank down and the recruited modules release cleanly, no clicks, no surprises on the way back to zero.

Found a sound you love? Hit CAPTURE. It saves the exact state, not just the knob position, but which turn produced it, so recalling it gives you back the identical sound, every time, not just something close.

What's inside:

- Distortion/clipping, bitcrush, ring modulator, and wow/flutter, four degradation modules, recruited semi-randomly as you crank
- A single big crank knob as the primary control, flanked by the individual module parameters for anyone who wants to go deeper
- A built-in preset library (CAPTURE / recall)
- A safety limiter: CRANK wants to surprise you, not blow out your speakers
- Full-screen strain gauge and output scope that crack and tear as you push past 8

**Format:** VST3 + Audio Unit (AU). macOS 11+, Apple Silicon and Intel (universal binary), signed and notarized by Apple, no security warnings.

**Tested in:** Ableton Live. Should work in any VST3/AU host.
`,
  },
  {
    slug: "reflector",
    name: "REFLECTOR",
    number: "No. 2",
    itchId: 5488897,
    itchUrl: "https://willkline.itch.io/reflector",
    tagline: "A polyhedron-based sound-reflection instrument. Not a reverb, a kaleidoscope for your sound.",
    cover: "/black-box-suite/reflector-cover.webp",
    shots: [
      { src: "/black-box-suite/reflector-stone-room.webp", alt: "REFLECTOR inside the Stone Room shape." },
      { src: "/black-box-suite/reflector-thorn.webp", alt: "REFLECTOR inside The Thorn, a jagged star." },
      { src: "/black-box-suite/reflector-cathedral.webp", alt: "REFLECTOR inside the Cathedral shape." },
    ],
    body: `REFLECTOR puts a listener and a sound source inside a real 3D shape, and lets you hear genuine physics-based reflections bounce between them, not a conventional reverb algorithm, but real geometry: pick a shape, place two points inside it, and REFLECTOR calculates how sound actually bounces off every wall between them.

Pick from 14 hand-picked crystals up front, stone rooms, crystal caves, cathedrals, a jagged "thorn" star, or dig into the full catalog of 132 real polyhedra (every Platonic solid, every Archimedean solid, prisms, antiprisms, and all 92 Johnson solids) if you want to go deep.

Drag YOU and the SOUND anywhere inside the shape, a corner, dead center, right up against a wall, and the reflection pattern changes completely. Add a second or third ear to hear the space from more than one position at once. Hit SHAKE for an instant surprise. Resize the whole crystal from a hand-sized trinket to a giant cavern.

Found a space you love? Hit CAPTURE to save it to your library, exactly like CRANK.

What's inside:

- 14 curated shapes up front, 132 real polyhedra total (every Platonic and Archimedean solid, prisms, antiprisms, all 92 Johnson solids)
- Drag-to-position listener and source, anywhere inside the shape, with up to 3 ears
- SHAKE for instant random placement; adjustable size from hand-sized to room-sized to vast
- Four wall materials (stone, wood, velvet, foam) with real frequency-dependent reflection
- A small rotating 3D reference view so you always know what shape you're actually standing inside
- A built-in preset library (CAPTURE / recall)
- Built-in limiter for safety

**Format:** VST3 + Audio Unit (AU). macOS 11+, Apple Silicon and Intel (universal binary), signed and notarized by Apple, no security warnings.

**Tested in:** Ableton Live, with real piano and other instruments routed through it.
`,
  },
];

const TITLE = "THE BLACK BOX SUITE";
const DESCRIPTION = "Non-deterministic music software. CRANK and REFLECTOR, macOS VST3/AU plugins, available on itch.io.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: openGraph({
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/lab/black-box-suite.png", alt: "THE BLACK BOX SUITE logo: a white triangle inside a black box, beside the name." }],
  }),
};

// itch.io's official widget snippet (from the listing's "Embed" link), made fluid: 552 wide on desktop, and the
// widget's own CSS switches to its narrow layout under 548px.
function ItchWidget({ p }: { p: Product }) {
  return (
    <div className="itch-widget">
      <iframe
        src={`https://itch.io/embed/${p.itchId}`}
        title={`${p.name} by willkline on itch.io`}
        width={552}
        height={167}
        frameBorder={0}
        loading="lazy"
      >
        <a href={p.itchUrl}>{p.name} by willkline</a>
      </iframe>
    </div>
  );
}

export default function BlackBoxSuitePage() {
  return (
    <article className="page product-page">
      <h1 className="page-title" style={{ "--title-fit": (0.64 * TITLE.length + 0.9).toFixed(1) } as React.CSSProperties}>
        {TITLE}
      </h1>
      <p className="lede">Rethink how you play with sound, not recreate how you play with sound.</p>
      <p className="prose">
        Non-deterministic music software: every tool has one part you can&apos;t master, the black box. Both plugins
        are sold and delivered through itch.io. The thinking behind the suite lives in the{" "}
        <Link href="/lab/black-box-suite">Lab</Link>.
      </p>
      <nav className="product-jump small" aria-label="Products">
        {products.map((p) => (
          <a key={p.slug} href={`#${p.slug}`}>
            {p.number}: {p.name}
          </a>
        ))}
      </nav>

      {products.map((p) => (
        <section key={p.slug} id={p.slug} className="product">
          <h2 className="section-label">
            {p.number}: {p.name}
          </h2>
          <div className="product-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="product-cover" src={p.cover} alt={`${p.name} cover: THE BLACK BOX SUITE / ${p.number.toUpperCase()}.`} width={630} height={500} />
            <div>
              <p className="product-tagline">{p.tagline}</p>
              <ItchWidget p={p} />
            </div>
          </div>
          <div className="product-shots">
            {p.shots.map((s) => (
              <figure key={s.src} className="media media-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading="lazy" />
              </figure>
            ))}
          </div>
          <Markdown>{p.body}</Markdown>
          <p className="small">
            <a href={p.itchUrl} target="_blank" rel="noreferrer">
              {p.name} on itch.io ↗
            </a>
          </p>
        </section>
      ))}
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { openGraph } from "@/lib/seo";
import { LabStatus } from "@/components/LabStatus";
import { SuitePicture } from "@/components/SuitePlugins";
import { LoopClip } from "@/components/LoopClip";
import { FilmPlayer } from "@/components/FilmPlayer";
import { SUITE_PLUGINS, SUITE_SLUG, findSuitePlugin } from "@/lib/black-box-suite";

// One page per Black Box Suite plug-in (/lab/black-box-suite/<plug-in>), all with the same structure. The content is
// code (src/lib/black-box-suite.ts), so the six pages are static; any other /lab/<slug>/<x> is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => SUITE_PLUGINS.map((p) => ({ slug: SUITE_SLUG, plugin: p.slug }));

type Props = { params: Promise<{ slug: string; plugin: string }> };
const load = async (props: Props) => {
  const { slug, plugin } = await props.params;
  return slug === SUITE_SLUG ? findSuitePlugin(plugin) : undefined;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await load(props);
  if (!p) return {};
  const title = `${p.name} · THE BLACK BOX SUITE`;
  return {
    title,
    description: p.line,
    openGraph: openGraph({ title, description: p.line, images: [{ url: p.hero.src, width: p.hero.width, height: p.hero.height, alt: p.hero.alt }] }),
  };
}

// Names of 7+ letters get --title-fit (HAYWIRE at 7 wide letters met the pop-art circle at 768px).
// The content column is at most 760px wide minus padding; pictures fill it.
const SIZES = "(min-width: 768px) 700px, calc(100vw - 2.5rem)";

export default async function SuitePluginPage(props: Props) {
  const p = await load(props);
  if (!p) notFound();
  const i = SUITE_PLUGINS.indexOf(p);
  const prev = SUITE_PLUGINS[i - 1];
  const next = SUITE_PLUGINS[i + 1];
  const suite = `/lab/${SUITE_SLUG}`;
  return (
    <article className="page lab-detail bbs-plugin">
      <div className="lab-meta">
        <p className="small">
          <Link href={suite}>← THE BLACK BOX SUITE</Link>
        </p>
        <LabStatus status="LIVE" />
      </div>
      <h1
        className="page-title"
        style={p.name.length > 6 ? ({ "--title-fit": (0.64 * p.name.length + 0.9).toFixed(1) } as React.CSSProperties) : undefined}
      >
        {p.name}
      </h1>
      <p className="lede">
        <span className="bbs-kicker">
          No. {p.no} · {p.kind}
        </span>
        <br />
        {p.line}
      </p>
      <figure className="media media-image lab-hero bbs-figure">
        <SuitePicture image={p.hero} sizes={SIZES} eager />
      </figure>
      <div className="prose markdown bbs-body">
        <h2>What it does</h2>
        {p.what.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <LoopClip clip={p.clip} />
        <h2>Different states</h2>
        {p.states.map((s) => (
          <figure key={s.src} className="media media-image bbs-figure">
            <SuitePicture image={s} sizes={SIZES} />
            {s.caption && <figcaption className="media-caption">{s.caption}</figcaption>}
          </figure>
        ))}
        <h2>Under the hood</h2>
        {p.hood.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <FilmPlayer film={p.film} />
        <p className="bbs-price">
          {p.price} –{" "}
          <a href={p.itchUrl} target="_blank" rel="noreferrer">
            get {p.name} on itch.io
          </a>
        </p>
      </div>
      <nav className="bbs-pager" aria-label="The Black Box Suite, plug-in by plug-in">
        {prev ? (
          <Link href={`${suite}/${prev.slug}`} rel="prev">
            ← {prev.name}
          </Link>
        ) : (
          <span />
        )}
        <Link href={suite}>All six</Link>
        {next ? (
          <Link href={`${suite}/${next.slug}`} rel="next">
            {next.name} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

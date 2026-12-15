import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { openGraph } from "@/lib/seo";
import { Markdown } from "@/components/Markdown";
import { LabStatus, techList } from "@/components/LabStatus";
import { DemoBounce } from "@/components/DemoBounce";
import { TechChip } from "@/components/TechChip";
import { SuitePluginGrid } from "@/components/SuitePlugins";
import { FilmPlayer } from "@/components/FilmPlayer";
import { SUITE_FILM, SUITE_FILM_MARKER, SUITE_GRID_MARKER, SUITE_SLUG } from "@/lib/black-box-suite";

// THE BLACK BOX SUITE's body carries two marker lines: {{plugins}} (the six plug-in cards) and {{film}} (the suite film,
// before the closing AI sentence). Split on both, keeping the markers, so each renders where its line is.
const SUITE_PARTS = new RegExp(`(${[SUITE_GRID_MARKER, SUITE_FILM_MARKER].map((m) => m.replace(/[{}]/g, "\\$&")).join("|")})`);

export const dynamic = "force-dynamic";

const load = (slug: string) =>
  db.labProject.findFirst({ where: { slug, published: true } });

export async function generateMetadata(
  props: PageProps<"/lab/[slug]">,
): Promise<Metadata> {
  const p = await load((await props.params).slug);
  return p
    ? {
        title: p.title,
        description: p.description || undefined,
        openGraph: openGraph({
          title: p.title,
          description: p.description || undefined,
          ...(p.imageUrl ? { images: [{ url: p.imageUrl, alt: p.imageAlt || p.title }] } : {}),
        }),
      }
    : {};
}

export default async function LabProjectPage(props: PageProps<"/lab/[slug]">) {
  const p = await load((await props.params).slug);
  if (!p) notFound();
  return (
    <article className={p.slug === SUITE_SLUG ? "page lab-detail bbs-suite" : "page lab-detail"}>
      <DemoBounce selector=".lab-detail .tech-chip" />
      {/* Back link + status chips: one meta row above the title. Pop art lays it out side by side and grows its
          colour band by that row's height (globals.css, "Lab detail pages"), so the title stays inside the band. */}
      <div className="lab-meta">
        <p className="small">
          <Link href="/lab">← Lab</Link>
        </p>
        <LabStatus status={p.status} />
      </div>
      {/* A deliberately lowercase name ("polymetric sequencer") keeps its case instead of the uppercase title style. */}
      {/* Pop art keeps titles on one line in the band: long names (THE BLACK BOX SUITE) shrink to fit via
          --title-fit (≈ the title's width in ems; see globals.css). Short names keep the default. */}
      <h1
        className={p.title === p.title.toLowerCase() ? "page-title as-written" : "page-title"}
        style={p.title.length > 7 ? ({ "--title-fit": (0.64 * p.title.length + 0.9).toFixed(1) } as React.CSSProperties) : undefined}
      >
        {p.title}
      </h1>
      {p.description && <p className="lede">{p.description}</p>}
      {techList(p.tech).length > 0 && (
        <ul className="chips">
          {techList(p.tech).map((t) => (
            <li key={t}>
              <TechChip label={t} />
            </li>
          ))}
        </ul>
      )}
      <p className="lab-links">
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer">
            Try it ↗
          </a>
        )}
        {p.repoUrl && (
          <a href={p.repoUrl} target="_blank" rel="noreferrer">
            Code ↗
          </a>
        )}
      </p>
      {p.imageUrl && (
        <figure className="media media-image lab-hero">
          {/* Lab pictures are built 16:9 (scripts/make-lab-images.py); the size hint reserves the space before the
              file arrives (no layout shift), and the picture's own aspect takes over once it has loaded. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.imageUrl} alt={p.imageAlt} width={1600} height={900} fetchPriority="high" />
        </figure>
      )}
      {/* THE BLACK BOX SUITE: a {{plugins}} line in the body is where the six plug-in cards go (each links to its own
          page, src/app/lab/[slug]/[plugin]); a {{film}} line is where the suite film goes. Other entries render their
          body as it is. */}
      {(p.slug === SUITE_SLUG ? p.body.split(SUITE_PARTS) : [p.body]).map((part, i) => (
        <Fragment key={i}>
          {part === SUITE_GRID_MARKER ? (
            <SuitePluginGrid />
          ) : part === SUITE_FILM_MARKER ? (
            <FilmPlayer film={SUITE_FILM} />
          ) : (
            part.trim() && <Markdown>{part}</Markdown>
          )}
        </Fragment>
      ))}
    </article>
  );
}

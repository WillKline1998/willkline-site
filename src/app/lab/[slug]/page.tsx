import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { openGraph } from "@/lib/seo";
import { Markdown } from "@/components/Markdown";
import { LabStatus, techList } from "@/components/LabStatus";
import { DemoBounce } from "@/components/DemoBounce";
import { TechChip } from "@/components/TechChip";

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
    <article className="page lab-detail">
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.imageUrl} alt={p.imageAlt} />
        </figure>
      )}
      <Markdown>{p.body}</Markdown>
    </article>
  );
}

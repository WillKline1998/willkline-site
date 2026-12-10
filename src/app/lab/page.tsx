import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { LabStatus, techList } from "@/components/LabStatus";
import { openGraph } from "@/lib/seo";

const DESCRIPTION = "Experiments, tools, and works in progress, mostly where music meets code.";
export const metadata: Metadata = { title: "Lab", description: DESCRIPTION, openGraph: openGraph({ title: "Lab", description: DESCRIPTION }) };
export const dynamic = "force-dynamic";

export default async function LabPage() {
  const projects = await db.labProject.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <section className="page page-wide">
      <h1 className="page-title">Lab</h1>
      <p className="lede">Experiments, tools, and works in progress, mostly where music meets code.</p>
      {projects.length === 0 ? (
        <p className="muted">The first experiments are on the way.</p>
      ) : (
        <ul className="lab-grid">
          {projects.map((p) => (
            <li key={p.id} className="lab-card">
              {p.imageUrl &&
                (p.body ? (
                  <Link href={`/lab/${p.slug}`} className="lab-thumb-link" tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="lab-thumb" src={p.imageUrl} alt="" loading="lazy" />
                  </Link>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="lab-thumb" src={p.imageUrl} alt={p.imageAlt} loading="lazy" />
                ))}
              <LabStatus status={p.status} />
              <h2 className="lab-title">{p.body ? <Link href={`/lab/${p.slug}`}>{p.title}</Link> : p.title}</h2>
              {p.description && <p className="lab-desc">{p.description}</p>}
              {techList(p.tech).length > 0 && (
                <ul className="chips">{techList(p.tech).map((t) => <li key={t}>{t}</li>)}</ul>
              )}
              <p className="lab-links">
                {p.url && <a href={p.url} target="_blank" rel="noreferrer">Try it ↗</a>}
                {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer">Code ↗</a>}
                {p.body && <Link href={`/lab/${p.slug}`}>Read more →</Link>}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

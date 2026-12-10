import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { WallCard } from "@/components/WallCard";
import { openGraph } from "@/lib/seo";
import { titleFit } from "@/lib/title-fit";

export const dynamic = "force-dynamic";

const include = { author: { select: { handle: true, name: true } }, _count: { select: { saves: true } } } as const;

export async function generateMetadata(props: PageProps<"/wall/u/[handle]">): Promise<Metadata> {
  const { handle } = await props.params;
  const member = await db.user.findUnique({ where: { handle: handle.toLowerCase() }, select: { handle: true, name: true } });
  if (!member) return {};
  // The tab title gets the site's " · Will Kline" suffix, so it names the handle (Will's own page would otherwise
  // read "Will Kline · Inspiration Wall · Will Kline"); the link preview names the person.
  const description = `Art and music @${member.handle} shared and saved on the Inspiration Wall.`;
  return {
    title: `@${member.handle} · Inspiration Wall`,
    description,
    openGraph: openGraph({ title: `${member.name || `@${member.handle}`} · Inspiration Wall`, description }),
  };
}

// A member's public page: what they've shared + their saved collection.
export default async function MemberPage(props: PageProps<"/wall/u/[handle]">) {
  const { handle } = await props.params;
  const member = await db.user.findUnique({ where: { handle: handle.toLowerCase() } });
  if (!member) notFound();
  const viewer = await currentUser();
  const [shared, savedRows, viewerSaves, viewerReports] = await Promise.all([
    db.wallPost.findMany({ where: { authorId: member.id, hidden: false }, orderBy: { createdAt: "desc" }, include }),
    db.save.findMany({ where: { userId: member.id, wallPost: { hidden: false } }, orderBy: { createdAt: "desc" }, include: { wallPost: { include } } }),
    viewer ? db.save.findMany({ where: { userId: viewer.id }, select: { wallPostId: true } }) : [],
    viewer ? db.wallReport.findMany({ where: { userId: viewer.id }, select: { wallPostId: true } }) : [],
  ]);
  const vs = new Set(viewerSaves.map((s) => s.wallPostId));
  const vr = new Set(viewerReports.map((r) => r.wallPostId));
  const isMe = viewer?.id === member.id;

  return (
    <section className="page page-wide">
      <p className="small"><Link href="/wall">← Inspiration Wall</Link></p>
      <h1 className="page-title fit" style={titleFit(member.name || `@${member.handle}`)}>
        {member.name || `@${member.handle}`}
      </h1>
      <p className="lede">@{member.handle}{isMe && " · this is your page; share the link!"}</p>
      {isMe && <p className="small muted"><Link href="/account">Account settings</Link></p>}

      <h2 className="section-label">Collection ({savedRows.length})</h2>
      {savedRows.length === 0 ? <p className="muted">Nothing saved yet.</p> : (
        <div className="wall-grid">{savedRows.map((s) => <WallCard key={s.wallPostId} p={s.wallPost} viewer={viewer} saved={vs.has(s.wallPostId)} reported={vr.has(s.wallPostId)} />)}</div>
      )}

      <h2 className="section-label">Shared ({shared.length})</h2>
      {shared.length === 0 ? <p className="muted">Nothing shared yet.</p> : (
        <div className="wall-grid">{shared.map((p) => <WallCard key={p.id} p={p} viewer={viewer} saved={vs.has(p.id)} reported={vr.has(p.id)} />)}</div>
      )}
    </section>
  );
}

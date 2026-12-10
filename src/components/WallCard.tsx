import Link from "next/link";
import type { User, WallPost } from "@/generated/prisma/client";
import { MediaBlock } from "@/components/MediaBlock";
import { toEmbed } from "@/lib/embeds";
import { IMAGE_URL, WALL_KINDS, type WallKind } from "@/lib/wall";
import { deleteWallPost, reportWallPost, toggleSave } from "@/app/wall/actions";
import { ConfirmButton } from "@/components/ConfirmButton";

export type WallPostView = WallPost & { author: Pick<User, "handle" | "name">; _count: { saves: number } };

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

// Player if the link has one; otherwise the uploaded image (linking to the
// source), a direct image link, or a plain link card.
function Preview({ url, title, imageUrl }: { url: string; title: string; imageUrl: string | null }) {
  if (toEmbed(url).kind !== "link") return <MediaBlock m={{ kind: "EMBED", url, caption: "" }} />;
  if (imageUrl)
    return (
      <a href={url} target="_blank" rel="noreferrer" className="wall-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt={title} loading="lazy" />
      </a>
    );
  if (IMAGE_URL.test(url))
    return (
      <a href={url} target="_blank" rel="noreferrer" className="wall-image">
        {/* External art: plain <img>, no referrer leaked to the host. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={title} loading="lazy" referrerPolicy="no-referrer" />
      </a>
    );
  return <MediaBlock m={{ kind: "LINK", url, caption: title }} />;
}

// One find on the Wall. `viewer` decides which buttons show.
export function WallCard({
  p,
  viewer,
  saved,
  reported = false,
}: {
  p: WallPostView;
  viewer: { id: string; role: string } | null;
  saved: boolean;
  reported?: boolean;
}) {
  const mine = viewer?.id === p.authorId;
  return (
    <article className="wall-card">
      <Preview url={p.url} title={p.title} imageUrl={p.imageUrl} />
      <div className="wall-body">
        <span className="notice-kind">{WALL_KINDS[p.kind as WallKind] ?? p.kind}</span>
        <h2 className="wall-title">{p.title}</h2>
        {p.note && <p className="wall-note">{p.note}</p>}
        {p.imageUrl && toEmbed(p.url).kind === "link" && (
          <p className="wall-source"><a href={p.url} target="_blank" rel="noreferrer">{hostOf(p.url)} ↗</a></p>
        )}
        <p className="wall-meta">
          {p.author.handle ? <Link href={`/wall/u/${p.author.handle}`}>@{p.author.handle}</Link> : p.author.name}
          {" · "}
          {p.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/New_York" })}
          {p.hidden && <strong className="form-error"> · hidden</strong>}
        </p>
        <div className="wall-actions">
          {viewer ? (
            <form action={toggleSave}>
              <input type="hidden" name="id" value={p.id} />
              <button className={`btn ${saved ? "" : "btn-quiet"}`} aria-pressed={saved}>
                {saved ? "★ Saved" : "☆ Save"} {p._count.saves > 0 && <span className="save-count">{p._count.saves}</span>}
              </button>
            </form>
          ) : (
            <Link href="/login?next=/wall" className="btn btn-quiet">☆ Save {p._count.saves > 0 && p._count.saves}</Link>
          )}
          {(mine || viewer?.role === "ADMIN") && <Link href={`/wall/edit/${p.id}`} className="btn btn-quiet">Edit</Link>}
          {(mine || viewer?.role === "ADMIN") && (
            <form action={deleteWallPost}>
              <input type="hidden" name="id" value={p.id} />
              <ConfirmButton className="btn btn-danger" message="Delete this post for good? This can't be undone.">
                Delete
              </ConfirmButton>
            </form>
          )}
          {viewer && !mine && reported && <span className="small muted">Reported</span>}
          {viewer && !mine && !reported && (
            <form action={reportWallPost}>
              <input type="hidden" name="id" value={p.id} />
              <ConfirmButton
                className="link-button small muted"
                title="Report this post"
                message="Report this post to the site owner? Posts reported by three people are hidden until reviewed."
              >
                Report
              </ConfirmButton>
            </form>
          )}
        </div>
      </div>
    </article>
  );
}

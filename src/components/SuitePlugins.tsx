import Link from "next/link";
import { SUITE_PLUGINS, SUITE_SLUG, type SuiteImage } from "@/lib/black-box-suite";

/** A Black Box Suite picture with its real size (no layout shift) and two widths to pick from. */
export function SuitePicture({ image, sizes, eager = false, className }: { image: SuiteImage; sizes: string; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
    />
  );
}

/** The six plug-in cards on the suite's Lab page (rendered where the body has the {{plugins}} line). */
export function SuitePluginGrid() {
  return (
    <ul className="bbs-grid">
      {SUITE_PLUGINS.map((p) => {
        const href = `/lab/${SUITE_SLUG}/${p.slug}`;
        return (
          <li key={p.slug} id={p.slug} className="lab-card bbs-card">
            <Link href={href} className="lab-thumb-link bbs-thumb-link" tabIndex={-1} aria-hidden="true">
              <SuitePicture image={{ ...p.thumb, alt: "" }} className="lab-thumb" sizes="(min-width: 560px) 220px, 140px" />
            </Link>
            <div className="bbs-card-text">
              <p className="bbs-kicker">
                No. {p.no} · {p.kind}
              </p>
              <h3 className="lab-title">
                <Link href={href}>{p.name}</Link>
              </h3>
              <p className="lab-desc">{p.line}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

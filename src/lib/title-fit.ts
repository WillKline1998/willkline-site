import type { CSSProperties } from "react";

/**
 * Pop art keeps page titles on one line inside the colour band by shrinking long ones: --title-fit is roughly the
 * title's width in ems (see globals.css, ".page-title.fit"). Same formula the Lab entries use. Short titles keep
 * the full poster size. Other themes ignore it.
 */
export function titleFit(title: string, ems?: number): CSSProperties | undefined {
  // `ems` overrides the estimate for fixed titles with many wide capitals (W, O, M).
  const fit = ems ?? (title.length > 7 ? 0.64 * title.length + 0.9 : undefined);
  return fit ? ({ "--title-fit": fit.toFixed(1) } as CSSProperties) : undefined;
}

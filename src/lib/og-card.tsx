import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import type { ThemeId } from "@/lib/themes";

// The link-preview card (iMessage, LinkedIn, Slack...), one per theme. Each one is drawn from that theme's
// real tokens in globals.css (hex values copied, since satori can't read CSS variables). The served card
// follows the admin's default theme: src/app/opengraph-image.tsx. Every card is also viewable at /og/<id>.
// A new theme = one entry in CARDS below (TypeScript fails the build until it has one).

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Will Kline: bassist, composer, and software engineer";

// The site's own faces (Geist / Geist Mono, SIL OFL 1.1, see assets/og/OFL.txt). satori needs raw TTFs, and
// next/og only bundles Geist Regular, so the heavy weights the themes use are checked in. Literal paths keep
// them in Vercel's file trace.
async function fonts() {
  const [black, semi, mono, monoBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/og/Geist-900.ttf")),
    readFile(join(process.cwd(), "assets/og/Geist-600.ttf")),
    readFile(join(process.cwd(), "assets/og/GeistMono-500.ttf")),
    readFile(join(process.cwd(), "assets/og/GeistMono-700.ttf")),
  ]);
  return [
    { name: "Geist", data: black, weight: 900 as const, style: "normal" as const },
    { name: "Geist", data: semi, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 500 as const, style: "normal" as const },
    { name: "Geist Mono", data: monoBold, weight: 700 as const, style: "normal" as const },
  ];
}

const SECTIONS = ["Music", "Lab", "Writing", "Songbook", "DingDong"];
const LEDE = "Bassist, composer, and software engineer in Cleveland, Ohio.";

/* Pop art ("Bauhaus Pop"): #fffbe6 gridded paper, lime nav slab with a 6px black edge and the circle/square/
   triangle mark, an orange header band on a 6px black rule with the blue "Warhol shadow" bar under the
   title and the hanging poster circle, white lede tag, black slab label with an offset shadow, hard 3px
   black-ruled cards with colour tops and 6px offset (never blurred) shadows. */
function PopArt() {
  const P = { pink: "#e56399", orange: "#fba00e", blue: "#056bf0", lime: "#89bf4a", lemon: "#fff25e", black: "#111111", paper: "#fffbe6" };
  const NAV = 196;
  const BAND = 330;
  const tops = [P.orange, P.pink, P.lime, P.blue];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        fontFamily: "Geist",
        backgroundColor: P.paper,
        backgroundImage: "linear-gradient(#11111110 1px, transparent 1px), linear-gradient(90deg, #11111110 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      {/* Nav slab */}
      <div
        style={{
          width: NAV,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: P.lime,
          borderRight: `6px solid ${P.black}`,
          padding: "40px 0 40px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Geist Mono",
            fontWeight: 700,
            fontSize: 17,
            lineHeight: 1.05,
            letterSpacing: 1,
            color: P.black,
          }}
        >
          <span>BASSIST</span>
          <span>COMPOSER</span>
          <span>ENGINEER</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {["HOME", "MUSIC", "LAB"].map((l, i) => (
            <div
              key={l}
              style={{
                display: "flex",
                fontFamily: "Geist Mono",
                fontWeight: 700,
                fontSize: 19,
                letterSpacing: 2,
                padding: "5px 10px",
                marginLeft: -10,
                width: 130,
                background: i === 0 ? P.black : "transparent",
                color: i === 0 ? P.lemon : P.black,
              }}
            >
              {l}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: P.pink }} />
          <div style={{ width: 44, height: 44, background: P.blue }} />
          <div
            style={{
              width: 44,
              height: 44,
              display: "flex",
              backgroundImage: `linear-gradient(to top right, ${P.orange} 50%, transparent 50%)`,
            }}
          />
        </div>
      </div>

      {/* Main column */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
        {/* Header band + black rule */}
        <div
          style={{
            height: BAND,
            display: "flex",
            alignItems: "flex-end",
            padding: "0 0 70px 56px",
            background: P.orange,
            borderBottom: `8px solid ${P.black}`,
          }}
        >
          <div style={{ display: "flex", position: "relative", padding: "0 14px" }}>
            {/* The Warhol shadow bar: 58%–92% of the line, like the site's title gradient. */}
            <div style={{ position: "absolute", left: 0, right: 0, top: "58%", height: "34%", background: P.blue }} />
            <div style={{ display: "flex", fontSize: 138, fontWeight: 900, letterSpacing: -6, lineHeight: 0.95, color: P.black }}>
              WILL KLINE
            </div>
          </div>
        </div>

        {/* Poster circle hanging off the rule */}
        <div
          style={{
            position: "absolute",
            right: 34,
            top: BAND - 92,
            width: 128,
            height: 128,
            borderRadius: 64,
            background: P.pink,
            border: `8px solid ${P.black}`,
          }}
        />

        {/* Lede tag sitting on the rule */}
        <div style={{ display: "flex", marginTop: -22, marginLeft: 56 }}>
          <div
            style={{
              display: "flex",
              background: "#ffffff",
              border: `3px solid ${P.black}`,
              padding: "6px 14px",
              fontSize: 25,
              fontWeight: 600,
              color: P.black,
            }}
          >
            {LEDE}
          </div>
        </div>

        {/* Section cards + address slab */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "0 56px",
            marginTop: "auto",
            marginBottom: 52,
          }}
        >
          <div style={{ display: "flex", gap: 22 }}>
            {SECTIONS.slice(0, 3).map((s, i) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  background: "#ffffff",
                  border: `3px solid ${P.black}`,
                  borderTop: `14px solid ${tops[i]}`,
                  boxShadow: `6px 6px 0 ${P.black}`,
                  padding: "12px 16px 14px",
                  fontFamily: "Geist Mono",
                  fontWeight: 700,
                  fontSize: 19,
                  letterSpacing: 1.5,
                  color: P.black,
                }}
              >
                {s.toUpperCase()} →
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 52,
            display: "flex",
            background: P.black,
            color: P.lemon,
            padding: "12px 18px",
            fontFamily: "Geist Mono",
            fontWeight: 700,
            fontSize: 25,
            letterSpacing: 3,
            boxShadow: `6px 6px 0 ${P.orange}`,
          }}
        >
          WILLKLINE.NET
        </div>
      </div>
    </div>
  );
}

/* Demo mode is live motion (drifting molten washes, grain, a sparkle cursor), which a still can't be. The card
   keeps its palette and mood instead: the #170804 ground under the same molten radial washes, frozen at one
   moment of their drift, the yellow→orange→pink gradient from the nav underline, tangerine type and the
   glowing gradient THEME pill. */
function Demo() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        fontFamily: "Geist",
        backgroundColor: "#170804",
        backgroundImage: [
          "radial-gradient(circle at 12% 18%, #ff6a1acc, transparent 42%)",
          "radial-gradient(circle at 88% 14%, #ff3d6e99, transparent 40%)",
          "radial-gradient(circle at 78% 92%, #ffb02eaa, transparent 46%)",
          "radial-gradient(circle at 18% 96%, #ff8a4c88, transparent 40%)",
          "radial-gradient(circle at 55% 50%, #ffd54a26, transparent 55%)",
        ].join(", "),
      }}
    >
      <div style={{ display: "flex", fontFamily: "Geist Mono", fontWeight: 500, fontSize: 24, letterSpacing: 6, color: "#ffa13d" }}>
        BASSIST · COMPOSER · ENGINEER
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 18,
          fontSize: 168,
          fontWeight: 900,
          letterSpacing: -6,
          lineHeight: 1,
          color: "transparent",
          backgroundImage: "linear-gradient(90deg, #ffd54a, #ff7a18 55%, #ff3d81)",
          backgroundClip: "text",
        }}
      >
        Will Kline
      </div>
      <div
        style={{
          display: "flex",
          width: 520,
          height: 6,
          marginTop: 22,
          borderRadius: 3,
          backgroundImage: "linear-gradient(90deg, #ffd54a, #ff7a18, #ff3d81)",
        }}
      />
      <div style={{ display: "flex", marginTop: 30, fontSize: 32, fontWeight: 600, color: "#f2c9a6" }}>{LEDE}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 54 }}>
        <div style={{ display: "flex", fontFamily: "Geist Mono", fontWeight: 500, fontSize: 26, color: "#fff4e8" }}>willkline.net</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 28px",
            borderRadius: 999,
            backgroundImage: "linear-gradient(90deg, #ff8a3d, #ff5f7e)",
            boxShadow: "0 0 36px #ff7a18aa",
            fontFamily: "Geist Mono",
            fontWeight: 700,
            fontSize: 22,
            color: "#170804",
          }}
        >
          THEME · demo mode
        </div>
      </div>
    </div>
  );
}

/* Original Design ("Quiet Studio"): warm #f6f2ec paper, the #efe8de sidebar on a hairline rule with the
   burnt-orange current-page tick, semibold Geist title in near-black, muted lede, Geist Mono labels, and
   white rounded cards with an accent top edge and a soft shadow. */
function Original() {
  const O = { bg: "#f6f2ec", nav: "#efe8de", ink: "#1c1917", muted: "#625a52", accent: "#c2410c", rule: "#e4dcd1" };
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: O.bg, fontFamily: "Geist" }}>
      <div
        style={{
          width: 236,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          background: O.nav,
          borderRight: `1px solid ${O.rule}`,
          padding: "48px 0 0 48px",
          fontFamily: "Geist Mono",
          fontWeight: 500,
          fontSize: 21,
          color: O.ink,
        }}
      >
        {["Home", "Bio", "Music", "CV", "Lab", "Writing", "Songbook"].map((l, i) => (
          <div
            key={l}
            style={{
              display: "flex",
              alignItems: "center",
              position: "relative",
              color: i === 0 ? O.accent : O.ink,
              fontWeight: i === 0 ? 700 : 500,
            }}
          >
            {i === 0 && <div style={{ position: "absolute", left: -16, width: 4, height: 22, borderRadius: 2, background: O.accent }} />}
            {l}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px 0 80px" }}>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 600, letterSpacing: -4, lineHeight: 1, color: O.ink }}>Will Kline</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 26, fontWeight: 600, color: O.muted }}>{LEDE}</div>
        <div style={{ display: "flex", gap: 22, marginTop: 56 }}>
          {SECTIONS.slice(0, 3).map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                background: "#ffffff",
                borderTop: `3px solid ${O.accent}`,
                borderRadius: 10,
                boxShadow: "0 6px 20px -10px #3c281455",
                padding: "18px 24px",
                fontFamily: "Geist Mono",
                fontWeight: 500,
                fontSize: 19,
                letterSpacing: 2,
                color: O.muted,
              }}
            >
              {s.toUpperCase()} →
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 44, fontFamily: "Geist Mono", fontWeight: 500, fontSize: 24, color: O.accent }}>
          willkline.net
        </div>
      </div>
    </div>
  );
}

const CARDS: Record<ThemeId, () => ReactElement> = { "pop-art": PopArt, demo: Demo, original: Original };

export async function renderOgCard(theme: ThemeId): Promise<ImageResponse> {
  const Card = CARDS[theme];
  return new ImageResponse(<Card />, { ...OG_SIZE, fonts: await fonts() });
}

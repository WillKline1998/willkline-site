import type { SuiteFilm } from "@/lib/black-box-suite";

// A full v3 film at the bottom of a Black Box Suite Lab page (ticket BI-013). Plain HTML video with our own file, no
// third-party player (DECISIONS 2026-12-15): native controls, sound only when the visitor presses play, no autoplay,
// no loop, not muted. preload="none" means nothing but the poster is downloaded until Play, so the page weighs the
// same as before for everyone who doesn't watch. The box is a fixed 16:9 (width/height + CSS aspect-ratio): no layout
// shift. No heading or caption on purpose (no new words); the accessible name is "<NAME> film".
export function FilmPlayer({ film }: { film: SuiteFilm }) {
  return (
    <figure className="bbs-film">
      <video
        className="bbs-film-video"
        controls
        playsInline
        preload="none"
        poster={film.poster}
        width={film.width}
        height={film.height}
        aria-label={`${film.name} film`}
      >
        <source src={film.mp4} type="video/mp4" />
      </video>
    </figure>
  );
}

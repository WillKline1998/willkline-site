"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SuiteClip } from "@/lib/black-box-suite";

// A short, silent, looping clip (THE BLACK BOX SUITE's plug-in pages). Self-hosted files, no third-party player.
// - No sound track at all (the files are encoded without audio), always muted, plays inline (iOS Safari).
// - Plays only while on screen (IntersectionObserver) and never under prefers-reduced-motion: then the poster stays
//   (a still of the same moment) until the visitor presses Play.
// - The markup has no autoPlay attribute on purpose: playback starts from JS after hydration, so a reduced-motion
//   visitor never sees a frame of motion before the script decides. The server render assumes reduced motion.
// - A small Pause/Play button: moving content that loops for more than 5 seconds needs a way to stop it (WCAG 2.2.2).
// - The box is a fixed 16:9 (width/height attributes + CSS aspect-ratio), so nothing shifts while it loads.
const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export function LoopClip({ clip }: { clip: SuiteClip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(REDUCED).matches,
    () => true,
  );
  // The visitor's own choice (button) beats the default; the default is "play" unless motion is reduced.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);
  const want = choice ?? (reduced ? "pause" : "play");

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (want === "pause") {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return v.pause();
        // Start on the poster's frame, so the still and the first moving frame match.
        if (v.currentTime === 0 && clip.start) v.currentTime = clip.start;
        v.play().catch(() => {}); // e.g. iOS Low Power Mode: the poster stays and the button offers Play.
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [want, clip.start]);

  const toggle = () => {
    const v = ref.current;
    if (playing) return setChoice("pause");
    setChoice("play");
    // Call play() inside the tap itself, so browsers that block scripted playback (Low Power Mode) allow it.
    if (v) {
      v.muted = true;
      if (v.currentTime === 0 && clip.start) v.currentTime = clip.start;
      v.play().catch(() => {});
    }
  };

  return (
    <figure className="bbs-clip">
      <video
        ref={ref}
        className="bbs-clip-video"
        width={clip.width}
        height={clip.height}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        aria-label={clip.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={clip.mp4} type="video/mp4" />
        <source src={clip.webm} type="video/webm" />
      </video>
      <figcaption className="media-caption bbs-clip-caption">
        <span>{clip.caption}</span>
        <button
          type="button"
          className="bbs-clip-toggle"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} the ${clip.name} clip`}
        >
          {playing ? "Pause" : "Play"}
        </button>
      </figcaption>
    </figure>
  );
}

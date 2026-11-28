"use client";

import { useEffect, useRef } from "react";
import type { Year } from "@/lib/archive";
import { COVER_SYSTEM } from "@/lib/site";
import Cover from "./Cover";

const IDLE = 360 / 48; // degrees per second: one turn every 48 s
const PLAY = 200;      // 33⅓ rpm

/** A cover whose record turns: slowly at rest, at 33⅓ when it is playing.
 *  Speed eases like a real platter spinning up and down. */
export default function SpinningCover({ r, children, playing = false, priority = false }: { r?: Year; children?: React.ReactNode; playing?: boolean; priority?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const target = useRef(IDLE);
  target.current = playing ? PLAY : IDLE;

  useEffect(() => {
    if (COVER_SYSTEM !== "groove") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let a = Math.random() * 360, v = 0, last = performance.now(), raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      v += (target.current - v) * Math.min(1, dt * (target.current > v ? 1.6 : 0.9));
      a = (a + v * dt) % 360;
      const disc = box.current?.querySelector<HTMLElement>(".disc");
      if (disc) disc.style.transform = `rotate(${a.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <div ref={box} className={playing ? "is-playing" : undefined}>{children ?? (r && <Cover r={r} priority={priority} />)}</div>;
}

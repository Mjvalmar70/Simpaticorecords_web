"use client";

import { useEffect, useRef, useState } from "react";
import type { Tape } from "@/lib/tapes";
import { tapeCount, tapeDate } from "@/lib/tapes";

const IDLE = 28;   // degrees per second when the case is open and the tape is resting
const PLAY = 170;  // when it plays
const R_MIN = 7.2, R_MAX = 19; // tape pack radius, empty hub to full reel (svg units)

/** A cassette case. It opens on its hinge, the tape inside sits on its two reels,
 *  and the reels turn: slowly at rest, properly when the tape is playing,
 *  the tape passing from the left reel to the right one. */
export default function TapeCase({ x, playing = false, openDelay = 180, open: forced }: { x: Tape; playing?: boolean; openDelay?: number; open?: boolean }) {
  const [auto, setOpen] = useState(false);
  const open = forced ?? auto;
  const left = useRef<SVGGElement>(null), right = useRef<SVGGElement>(null);
  const packL = useRef<SVGCircleElement>(null), packR = useRef<SVGCircleElement>(null);
  const target = useRef(0);
  target.current = open ? (playing ? PLAY : IDLE) : 0;
  const songs = tapeCount(x);

  useEffect(() => {
    if (forced !== undefined) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setOpen(true), reduce ? 0 : openDelay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openDelay]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let a = Math.random() * 60, v = 0, p = 0.12, last = performance.now(), raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      v += (target.current - v) * Math.min(1, dt * 1.4);
      a = (a + v * dt) % 360;
      if (target.current === PLAY) p = Math.min(0.96, p + dt / (songs * 230));
      const rl = Math.sqrt(R_MIN ** 2 + (R_MAX ** 2 - R_MIN ** 2) * (1 - p));
      const rr = Math.sqrt(R_MIN ** 2 + (R_MAX ** 2 - R_MIN ** 2) * p);
      // tape moves at constant speed: the emptier reel turns faster
      left.current?.setAttribute("transform", `rotate(${(a * (R_MAX / rl)).toFixed(2)} 54 41)`);
      right.current?.setAttribute("transform", `rotate(${(a * (R_MAX / rr)).toFixed(2)} 106 41)`);
      packL.current?.setAttribute("r", rl.toFixed(2));
      packR.current?.setAttribute("r", rr.toFixed(2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [songs]);

  const hub = (ref: React.RefObject<SVGGElement>, cx: number) => (
    <g ref={ref}>
      <circle cx={cx} cy={41} r={6.4} fill="#efede7" />
      <circle cx={cx} cy={41} r={4.1} fill="#141414" />
      {[0, 60, 120, 180, 240, 300].map((d) => (
        <rect key={d} x={cx - 0.7} y={36.9} width={1.4} height={2.2} fill="#efede7" transform={`rotate(${d} ${cx} 41)`} />
      ))}
    </g>
  );

  return (
    <div className={`tc${open ? " open" : ""}${playing ? " playing" : ""}`}>
      <div className="case">
        <svg className="shell" viewBox="0 0 160 102" aria-hidden="true">
          <defs><clipPath id={`w-${x.slug}`}><rect x={38} y={30} width={84} height={22} rx={11} /></clipPath></defs>
          <rect x={1} y={1} width={158} height={100} rx={6} fill="#171717" />
          {[[7, 7], [153, 7], [7, 95], [153, 95]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={1.6} fill="#2c2c2c" />)}
          <rect x={10} y={8} width={140} height={58} rx={3} fill={x.spine.bg} />
          <text x={16} y={19} fontSize={7.2} fontWeight={700} fill={x.spine.ink} style={{ fontStretch: "88%" }}>
            {x.title.length > 30 ? x.title.slice(0, 29) + "…" : x.title}
          </text>
          <text x={144} y={19} fontSize={5} textAnchor="end" fill={x.spine.ink} opacity={0.8}>SR–{x.cat}</text>
          <text x={16} y={61} fontSize={13} fontWeight={800} fill={x.spine.ink}>A</text>
          <text x={144} y={61} fontSize={4.6} textAnchor="end" fill={x.spine.ink} opacity={0.8}>Simpático records · {tapeDate(x)}</text>
          <rect x={38} y={30} width={84} height={22} rx={11} fill="#0d0d0d" />
          <g clipPath={`url(#w-${x.slug})`}>
            <circle ref={packL} cx={54} cy={41} r={15} fill="#3b2a1f" />
            <circle ref={packR} cx={106} cy={41} r={10} fill="#3b2a1f" />
          </g>
          {hub(left, 54)}
          {hub(right, 106)}
          <rect x={38} y={30} width={84} height={22} rx={11} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={0.6} />
          <path d="M30 101 L37 78 H123 L130 101 Z" fill="#222" />
          {[48, 64, 96, 112].map((cx) => <circle key={cx} cx={cx} cy={90} r={2.2} fill="#0d0d0d" />)}
          <rect x={77} y={86} width={6} height={6} rx={1} fill="#0d0d0d" />
        </svg>
        <div className="lid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="front" src={x.cover} alt={`${x.title}, ${tapeDate(x)}`} draggable={false} />
          <div className="back">
            <b>{x.title}</b>
            <ol>{[...x.sides.A, ...(x.sides.B ?? [])].slice(0, 16).map((t, k) => <li key={k}>{t.title}<i> · {t.artist}</i></li>)}</ol>
          </div>
        </div>
        <span className="glass" />
      </div>
    </div>
  );
}

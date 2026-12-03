"use client";

import { useEffect, useRef, useState } from "react";
import type { Tape } from "@/lib/tapes";
import { tapeDate } from "@/lib/tapes";

const IDLE = 24;   // degrees per second, open and resting
const PLAY = 260;  // spinning

/** A CD jewel case. The booklet is the lid: it swings open on the left hinge like a book,
 *  the tracklist printed on its inside, and the disc sits in the tray, turning slowly at rest
 *  and properly while it plays. */
export default function CdCase({ x, playing = false, openDelay = 180, open: forced }: { x: Tape; playing?: boolean; openDelay?: number; open?: boolean }) {
  const [auto, setOpen] = useState(false);
  const open = forced ?? auto;
  const disc = useRef<SVGGElement>(null);
  const target = useRef(0);
  target.current = open ? (playing ? PLAY : IDLE) : 0;
  const tracks = [...x.sides.A, ...(x.sides.B ?? [])];
  const id = `cd-${x.slug}`;

  useEffect(() => {
    if (forced !== undefined) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setOpen(true), reduce ? 0 : openDelay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openDelay]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let a = Math.random() * 360, v = 0, last = performance.now(), raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      v += (target.current - v) * Math.min(1, dt * 1.2);
      a = (a + v * dt) % 360;
      disc.current?.setAttribute("transform", `rotate(${a.toFixed(2)} 50 50)`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const label = `${x.title} · Simpático records · SR–${x.cat} · ${tapeDate(x)} · `;
  // two turns of the label around the rim, sized to close the circle without colliding
  const rimSize = Math.min(4.1, 221 / (label.length * 2 * 0.62));

  return (
    <div className={`tc cd${open ? " open" : ""}${playing ? " playing" : ""}`}>
      <div className="case">
        <div className="tray">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id={`${id}-p`} d="M50 50 m-35.5 0 a35.5 35.5 0 1 1 71 0 a35.5 35.5 0 1 1 -71 0" />
              <radialGradient id={`${id}-sh`} cx="50%" cy="50%" r="50%">
                <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
              </radialGradient>
            </defs>
            {/* the tray: smoked plastic, the hub with its teeth */}
            <rect x={0} y={0} width={100} height={100} fill="#161616" />
            {Array.from({ length: 12 }, (_, k) => (
              <rect key={k} x={49.2} y={41} width={1.6} height={4} rx={0.6} fill="#2e2e2e" transform={`rotate(${k * 30} 50 50)`} />
            ))}
            <g ref={disc}>
              {/* the disc, printed in the sleeve's colours */}
              <circle cx={50} cy={50} r={46} fill={x.spine.bg} />
              <circle cx={50} cy={50} r={46} fill={`url(#${id}-sh)`} />
              <circle cx={50} cy={50} r={46} fill="none" stroke="rgba(0,0,0,.25)" strokeWidth={0.4} />
              <text fontSize={rimSize} fontWeight={700} fill={x.spine.ink} letterSpacing={0.5} style={{ fontStretch: "88%" }}>
                <textPath href={`#${id}-p`} textLength={221} lengthAdjust="spacing">{label}{label}</textPath>
              </text>
              <circle cx={50} cy={50} r={24} fill="none" stroke={x.spine.ink} strokeOpacity={0.35} strokeWidth={0.4} />
              <text x={50} y={36} fontSize={x.title.length > 14 ? 4.6 : 6.4} fontWeight={800} textAnchor="middle" fill={x.spine.ink} style={{ fontStretch: "80%" }}>
                {x.title.length > 24 ? x.title.slice(0, 23) + "…" : x.title}
              </text>
              {/* the clear centre and the hole */}
              <circle cx={50} cy={50} r={11.5} fill="#cfd2d4" fillOpacity={0.55} />
              <circle cx={50} cy={50} r={11.5} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={0.4} />
              <circle cx={50} cy={50} r={3.8} fill="#161616" />
            </g>
            <circle cx={50} cy={50} r={2.2} fill="#2a2a2a" />
          </svg>
        </div>
        <div className="lid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="front" src={x.cover} alt={`${x.title}, ${tapeDate(x)}`} draggable={false} />
          <div className="back">
            <b>{x.title}</b>
            <ol>{tracks.slice(0, 20).map((t, k) => <li key={k}>{t.title}{t.artist !== "—" && <i> · {t.artist}</i>}</li>)}</ol>
          </div>
        </div>
        <span className="hinge" />
        <span className="glass" />
      </div>
    </div>
  );
}

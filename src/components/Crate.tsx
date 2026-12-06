"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Year } from "@/lib/archive";
import { hm, totalSeconds, yearSlug, yy } from "@/lib/archive";
import { TAPES_SORTED, isCd, tapeCount, tapeDate, type Tape } from "@/lib/tapes";
import Cover from "./Cover";
import PlayButton from "./player/PlayButton";

/** One thing on the shelf: a tape, a CD or a year. */
export type CrateItem =
  | { kind: "year"; key: string; r: Year }
  | { kind: "tape" | "cd"; key: string; t: Tape };

const title = (x: CrateItem) => (x.kind === "year" ? `The best of ${x.r.year}` : x.t.title);
const href = (x: CrateItem) => (x.kind === "year" ? `/collections/${yearSlug(x.r.year)}` : `/tapes/${x.t.slug}`);
const songs = (x: CrateItem) => (x.kind === "year" ? x.r.songs : tapeCount(x.t));
const date = (x: CrateItem) => (x.kind === "year" ? String(x.r.year) : tapeDate(x.t));
const cat = (x: CrateItem) => (x.kind === "year" ? `SR–${yy(x.r.year)}` : `SR–${x.t.cat}`);
const colours = (x: CrateItem) => (x.kind === "year" ? { bg: "#121212", ink: "#ffffff" } : x.t.spine);
const tracks = (x: CrateItem) => (x.kind === "year" ? x.r.tracks : [...x.t.sides.A, ...(x.t.sides.B ?? [])]).slice(0, 6);

export function crateItems(years: Year[]): CrateItem[] {
  return [
    ...TAPES_SORTED.map((t): CrateItem => ({ kind: isCd(t) ? "cd" : "tape", key: t.slug, t })),
    ...[...years].sort((a, b) => a.year - b.year).map((r): CrateItem => ({ kind: "year", key: `y${r.year}`, r })),
  ];
}

const erf = (x: number) => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
};

/** The shelf as a crate. Closed it is a wall of spines bending round you; touch it and the records fan out,
 *  the one in front turning to face you; tap that one and it comes out of its sleeve. */
export default function Crate({ items, start, onFront }: { items: CrateItem[]; start: number; onFront?: (x: CrateItem) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const recs = useRef<(HTMLDivElement | null)[]>([]);
  const [front, setFront] = useState(start);
  const [open, setOpen] = useState<number | null>(null);
  const [fanned, setFanned] = useState(false);
  const api = useRef<{ goTo: (i: number) => void; touch: () => void; openIdx: number | null }>({ goTo: () => {}, touch: () => {}, openIdx: null });
  api.current.openIdx = open;
  const N = items.length;

  const tell = useRef(onFront); tell.current = onFront;
  const list = useRef(items); list.current = items;

  useEffect(() => {
    const el = stage.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let H = 300, S = 28, W = 1000;
    const size = () => {
      W = el.clientWidth;
      H = Math.round(Math.max(170, Math.min(window.innerHeight * 0.32, W < 700 ? W * 0.52 : 290)));
      S = Math.round(H * 0.092);
      el.style.setProperty("--H", `${H}px`);
      el.style.setProperty("--S", `${S}px`);
    };
    size();
    let pos = start, target: number | null = null, vel = 0, A = 0, Awant = 0, last = performance.now(), lastTouch = -1e9;
    let down = false, sx = 0, spos = 0, lx = 0, lt = 0, moved = 0, shown = -1, wasFanned = false;

    const xOf = (d: number) => {
      const u = Math.abs(d), a = S + 3 + (H * 0.2 - S - 3) * A, b = S + 3 + (H * 0.7 - S - 3) * A, s = 1.25;
      return Math.sign(d) * (a * u + (b - a) * s * (Math.sqrt(Math.PI) / 2) * erf(u / s));
    };
    const angOf = (d: number) => (d <= 0 ? 1 : -1) * (38 + 52 * Math.exp(-(d * d) / 0.22)) * A;

    const zOf = (d: number, x: number) => Math.min(1, (x / (W * 0.5)) ** 2) * H * 0.55 + A * Math.exp(-(d * d) / 0.25) * H * 0.18;
    const layout = () => {
      for (let i = 0; i < N; i++) {
        const r = recs.current[i]; if (!r) continue;
        const d = i - pos, x = xOf(d);
        if (Math.abs(x) > W * 0.75 + H) { if (r.style.display !== "none") r.style.display = "none"; continue; }
        if (r.style.display === "none") r.style.display = "";
        const z = zOf(d, x);
        const ang = angOf(d) + (1 - A) * (x / W) * -10;
        r.style.transform = `translateX(${x.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateY(${ang.toFixed(2)}deg)`;
        r.style.zIndex = String(1000 - Math.round(Math.abs(d) * 10));
        r.style.setProperty("--shade", Math.max(Math.min(1, Math.abs(d) / 3) * 0.38 * A, (1 - A) * 0.9).toFixed(3));
      }
      const f = Math.round(Math.max(0, Math.min(N - 1, pos)));
      if (f !== shown) { shown = f; setFront(f); if (lastTouch > 0) tell.current?.(list.current[f]); }
      const fan = A > 0.5;
      if (fan !== wasFanned) { wasFanned = fan; setFanned(fan); }
    };

    const touch = () => { lastTouch = performance.now(); Awant = 1; };
    api.current.touch = touch;
    api.current.goTo = (i: number) => { touch(); target = Math.max(0, Math.min(N - 1, i)); vel = 0; };

    const tap = (i: number) => {
      lastTouch = performance.now();
      if (A < 0.5) { Awant = 1; target = i; return; }   // closed: open the fan at that record
      if (Math.abs(pos - i) < 0.5) { setOpen(i); return; } // the one in front: take it out
      target = i;                                        // another: bring it to the front
    };

    const onDown = (e: PointerEvent) => {
      if (api.current.openIdx !== null || e.button > 0) return;
      down = true; moved = 0; sx = lx = e.clientX; spos = pos; lt = performance.now(); vel = 0; target = null;
      touch(); el.classList.add("drag"); el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      const now = performance.now(), p = H * 0.42;
      pos = spos - dx / p; vel = (-(e.clientX - lx) / p / Math.max(1, now - lt)) * 1000; lx = e.clientX; lt = now; lastTouch = now;
    };
    // which record is under the finger: worked out from the same geometry that places them
    // (hit-testing 3D faces is unreliable across browsers), with the perspective of the stage
    const pick = (clientX: number) => {
      const dx = clientX - el.getBoundingClientRect().left - W / 2;
      const f = Math.round(pos);
      if (A > 0.5 && Math.abs(dx) < H * 0.5) return f; // the cover facing you
      let best = f, bd = Infinity;
      for (let i = 0; i < N; i++) {
        const d = i - pos, x = xOf(d), sx = (x * 1500) / (1500 - zOf(d, x));
        if (Math.abs(sx - dx) < bd) { bd = Math.abs(sx - dx); best = i; }
      }
      return best;
    };
    // a tap (no drag) picks the record under the finger
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false; el.classList.remove("drag"); lastTouch = performance.now();
      if (e.type === "pointerup" && moved < 8) { vel = 0; tap(pick(e.clientX)); }
    };
    const onWheel = (e: WheelEvent) => {
      if (api.current.openIdx !== null) return;
      // only sideways scrolling (trackpad, or shift + wheel) moves the shelf; up and down still scroll the page
      const dd = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(dd) < 1) return;
      e.preventDefault(); touch(); target = null; vel = 0; pos += dd / (H * 0.9);
    };
    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse" && api.current.openIdx === null) touch(); };
    const onKey = (e: KeyboardEvent) => {
      if (api.current.openIdx !== null) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); api.current.goTo(Math.round(target ?? pos) + (e.key === "ArrowRight" ? 1 : -1)); }
      if ((e.key === "Enter" || e.key === " ") && A > 0.5) { e.preventDefault(); setOpen(Math.round(pos)); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); touch(); }
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(() => { size(); layout(); });
    ro.observe(el);

    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!down && api.current.openIdx === null && now - lastTouch > 2600) Awant = 0;
      if (api.current.openIdx !== null) Awant = 1;
      const k = reduce ? 1 : Math.min(1, dt * 6);
      A += (Awant - A) * k; if (Math.abs(Awant - A) < 0.001) A = Awant;
      if (!down) {
        if (target !== null) { pos += (target - pos) * (reduce ? 1 : Math.min(1, dt * 8)); if (Math.abs(target - pos) < 0.002) { pos = target; target = null; } }
        else if (Math.abs(vel) > 0.05) { pos += vel * dt; vel *= Math.pow(0.04, dt); }
        else { vel = 0; if (A > 0.3) pos += (Math.round(pos) - pos) * Math.min(1, dt * 7); }
      }
      if (pos < -0.4) { pos += (-0.4 - pos) * 0.2; vel = 0; }
      if (pos > N - 0.6) { pos += (N - 0.6 - pos) * 0.2; vel = 0; }
      layout();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp); el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerenter", onEnter); el.removeEventListener("wheel", onWheel); el.removeEventListener("keydown", onKey);
    };
  }, [N, start]);

  const close = useCallback(() => { setOpen(null); api.current.touch(); stage.current?.focus(); }, []);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, close]);

  const counts = useMemo(() => ({
    tapes: items.filter((x) => x.kind === "tape").length,
    cds: items.filter((x) => x.kind === "cd").length,
    years: items.filter((x) => x.kind === "year").length,
  }), [items]);
  const f = items[front];

  return (
    <div className="crate">
      <div className="crate-stage" ref={stage} tabIndex={0} role="group"
        aria-label="The shelf: tapes, CDs and the years. Left and right arrows to look through, Enter to take one out.">
        {items.map((x, i) => {
          const c = colours(x);
          const face = x.kind === "year" ? (
            <span className="ysl"><span className="t"><b>Simpático Records</b><i>{cat(x)}</i></span><b className="n">{x.r.year}</b><span className="t">The best of {x.r.year} · {x.r.songs} songs<em /></span></span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={x.t.cover} alt="" loading="lazy" draggable={false} />
          );
          return (
            <div key={x.key} className={`rec ${x.kind}`} ref={(n) => { recs.current[i] = n; }} aria-hidden="true"
              style={{ ["--c-bg" as string]: c.bg, ["--c-ink" as string]: c.ink } as React.CSSProperties}>
              <div className="cf l">{face}</div>
              <div className="cf r">{face}</div>
              <div className="sp">
                <span className="t">{title(x)}</span>
                <span className="y">{x.kind === "year" ? yy(x.r.year) : x.t.year ? `’${String(x.t.year).slice(2)}` : "?"}</span>
                <span className="k">{x.kind === "cd" ? "CD" : x.kind === "year" ? "SR" : ""}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="crate-floor" />

      <div className="wrap crate-read" aria-live="polite">
        {fanned && f ? (<>
          <b>{title(f)}</b>
          <span>{f.kind === "year" ? `The yearly playlist, ${f.r.songs} songs, ${hm(totalSeconds(f.r))}` : `A ${f.kind === "cd" ? "CD" : "tape"}, ${date(f)}, ${songs(f)} songs`}. <button type="button" onClick={() => setOpen(front)}>Take it out</button></span>
        </>) : (<>
          <b>The shelf</b>
          <span>{N} records: {counts.tapes} tapes, {counts.cds} CDs and {counts.years} years. Touch it to look through; <Link href="/tapes">the tapes</Link> and <Link href="/collections">the years</Link> also have their own pages.</span>
        </>)}
      </div>

      {/* screen readers get the shelf as a plain list */}
      <ul className="sr-only">
        {items.map((x) => <li key={x.key}><Link href={href(x)}>{title(x)}, {date(x)}</Link></li>)}
      </ul>

      {open !== null && createPortal(<Out x={items[open]} onClose={close} />, document.body)}
    </div>
  );
}

/** The record out of its sleeve. */
function Out({ x, onClose }: { x: CrateItem; onClose: () => void }) {
  const [on, setOn] = useState(false);
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => { const t = requestAnimationFrame(() => setOn(true)); back.current?.focus({ preventScroll: true }); return () => cancelAnimationFrame(t); }, []);
  const c = colours(x);
  const pid = x.kind === "year" ? x.r.playlistId : x.t.playlistId;
  const item = x.kind === "year"
    ? { playlistId: x.r.playlistId, title: `The best of ${x.r.year}`, meta: `${x.r.songs} songs · ${hm(totalSeconds(x.r))}`, year: x.r.year }
    : { playlistId: x.t.playlistId ?? "", title: x.t.title, meta: `The Tapes · ${tapeDate(x.t)}` };
  return (
    <div className={`crate-out${on ? " on" : ""}`} role="dialog" aria-modal="true" aria-labelledby="out-t">
      <div className="veil" onClick={onClose} />
      <div className="box">
        <div className={`art ${x.kind}`} style={{ ["--c-bg" as string]: c.bg, ["--c-ink" as string]: c.ink } as React.CSSProperties}>
          <div className="media">
            {x.kind === "year" ? <div className="spin"><Cover r={x.r} system="groove" /></div>
              : x.kind === "cd" ? <div className="spin"><span className="lbl">{x.t.title}</span><span className="hole" /></div>
              : <div className="cas"><span className="lab"><b>{x.t.title}</b><br />{cat(x)} · {tapeDate(x.t)}</span><span className="win" /><span className="reel a" /><span className="reel b" /></div>}
          </div>
          <div className="slv">
            {x.kind === "year" ? (
              <span className="ysl"><span className="t"><b>Simpático Records</b><i>{cat(x)}</i></span><b className="n">{x.r.year}</b><span className="t">The best of {x.r.year} · {x.r.songs} songs<em /></span></span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={x.t.cover} alt={x.t.title} />
            )}
          </div>
        </div>
        <div className="info">
          <p className="k">{cat(x)} · {x.kind === "year" ? "The yearly playlist" : x.kind === "cd" ? "CD" : "Tape"}</p>
          <h2 id="out-t">{title(x)}</h2>
          <p className="mm">{date(x)} · {songs(x)} songs</p>
          <ol>{tracks(x).map((t, k) => <li key={k}>{t.title}{t.artist && t.artist !== "—" && <span> · {t.artist}</span>}</li>)}</ol>
          <div className="btns">
            {pid && <PlayButton item={item} label={x.kind === "year" ? "Play the year" : `Play the ${x.kind === "cd" ? "CD" : "tape"}`} />}
            <Link className="btn o" href={href(x)}>Open</Link>
            <button type="button" className="btn o" ref={back} onClick={onClose}>Back to the shelf</button>
          </div>
        </div>
      </div>
    </div>
  );
}

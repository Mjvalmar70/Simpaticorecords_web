"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CoverSystem, Year } from "@/lib/archive";
import { hm, totalSeconds, yearSlug, yy } from "@/lib/archive";
import { COVER_SYSTEM, RELEASE, isReleaseOn } from "@/lib/site";
import { TAPES_SORTED, isCd, kind, tapeCount, tapeDate, type Tape } from "@/lib/tapes";
import Carrier from "./Carrier";
import { spectrumColor } from "./Cover";
import SpinningCover from "./SpinningCover";
import { usePlayer } from "./player/PlayerProvider";

function spineStyle(r: Year, system: CoverSystem, i: number): React.CSSProperties {
  const w = Math.round(18 + r.songs * 0.5);
  const v = (o: Record<string, string>) => ({ ["--w" as string]: `${w}px`, ["--i" as string]: String(i), ...o }) as React.CSSProperties;
  if (system === "spectrum") return v({ "--sp-bg": spectrumColor(r.year), "--sp-ink": "#121212", "--sp-line": "transparent" });
  if (system === "groove") return v({ "--sp-bg": "#121212", "--sp-ink": "#fff", "--sp-line": "#121212" });
  return v({ "--sp-bg": "var(--bg)", "--sp-ink": "var(--ink)", "--sp-line": "var(--line)" });
}

/** Home: title, the record of the year under your finger, and the shelf. */
export default function HomeShelf({ years }: { years: Year[] }) {
  const asc = [...years].sort((a, b) => a.year - b.year);
  const latest = asc[asc.length - 1];
  const [cur, setCur] = useState<Year>(latest);
  const [tape, setTape] = useState<Tape | null>(null);
  const pick = (r: Year) => { setCur(r); setTape(null); };
  const { current } = usePlayer();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth; }, []);
  const playing = current?.year === cur.year;

  return (
    <div className="intro">
      <section className="wrap hero">
        <div>
          <h1 className="big">
            <span className="ln"><span style={{ ["--d" as string]: "100" }}>One label.</span></span>
            <span className="ln"><span style={{ ["--d" as string]: "260" }}>Not records.</span></span>
          </h1>
          <p className="hero-copy">
            <b>Simpático Records doesn&apos;t release records. It builds an archive.</b> Every year since the early
            eighties, one compilation: the songs that sounded best. First on tapes, then on CDs, now on Spotify. Still
            doing it, every year. Pull one off the shelf.
          </p>
        </div>
        {tape ? (
          <Link className="hero-rec" href={`/tapes/${tape.slug}`} aria-label={`Open the ${kind(tape)} ${tape.title}`}>
            <Carrier key={tape.slug} x={tape} playing={!!tape.playlistId && current?.playlistId === tape.playlistId} />
          </Link>
        ) : (
          <Link className="hero-rec" href={`/collections/${yearSlug(cur.year)}`} aria-label={`Open the best of ${cur.year}`}>
            <SpinningCover r={cur} playing={playing} priority />
          </Link>
        )}
      </section>

      <div className="shelf" ref={ref}>
        <Link className="tapes-lbl" href="/tapes"><b>The Tapes</b>Tapes and CDs, the eighties to 2007. Being found.</Link>
        {TAPES_SORTED.map((x, i) => (
          <Link key={x.slug} href={`/tapes/${x.slug}`} className={`spine tsp${isCd(x) ? " cd" : ""}${tape?.slug === x.slug ? " cur" : ""}`}
            onMouseEnter={() => setTape(x)} onFocus={() => setTape(x)}
            style={{ ["--i" as string]: String(i), ["--sp-bg" as string]: x.spine.bg, ["--sp-ink" as string]: x.spine.ink, ["--sp-line" as string]: x.spine.bg } as React.CSSProperties}
            aria-label={`${x.title}, a ${kind(x)}, ${tapeDate(x)}`}>
            <span className="t">{x.title}</span>
            <span className="y">{x.year ? `’${String(x.year).slice(2)}` : "?"}</span>
          </Link>
        ))}
        {asc.map((r, i) => (
          <Link key={r.year} href={`/collections/${yearSlug(r.year)}`}
            className={`spine${current?.year === r.year ? " playing" : ""}${!tape && cur.year === r.year ? " cur" : ""}`}
            style={spineStyle(r, COVER_SYSTEM, i + TAPES_SORTED.length)}
            aria-label={`The best of ${r.year}, ${r.songs} songs`}
            onMouseEnter={() => pick(r)} onFocus={() => pick(r)}>
            <span className="sr">SR</span>
            <span className="t">The best of {r.year}</span>
            <span className="y">{yy(r.year)}</span>
          </Link>
        ))}
      </div>
      <div className="wrap readout" aria-live="polite">
        {tape ? (<>
          <b>{tape.title}</b>
          <span>A {kind(tape)}, {tapeDate(tape)}. {tapeCount(tape)} songs. Opens with {tape.sides.A[0].title}, {tape.sides.A[0].artist}.</span>
        </>) : (<>
          <b>{cur.year}</b>
          {cur.year === RELEASE.year && isReleaseOn() && <em className="new">New release</em>}
          <span>{cur.songs} songs, {hm(totalSeconds(cur))}. Opens with {cur.tracks[0].title}, {cur.tracks[0].artist}.</span>
        </>)}
      </div>
    </div>
  );
}

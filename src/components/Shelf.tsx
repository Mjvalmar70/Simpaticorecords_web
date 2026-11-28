"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CoverSystem, Year } from "@/lib/archive";
import { hm, totalSeconds, yearSlug, yy } from "@/lib/archive";
import { COVER_SYSTEM } from "@/lib/site";
import { spectrumColor } from "./Cover";
import { usePlayer } from "./player/PlayerProvider";

function spineStyle(r: Year, system: CoverSystem): React.CSSProperties {
  const w = Math.round(18 + r.songs * 0.5);
  const v = (o: Record<string, string>) => ({ ["--w" as string]: `${w}px`, ...o }) as React.CSSProperties;
  if (system === "spectrum") return v({ "--sp-bg": spectrumColor(r.year), "--sp-ink": "#121212", "--sp-line": "transparent" });
  if (system === "groove") return v({ "--sp-bg": "#121212", "--sp-ink": "#fff", "--sp-line": "#121212" });
  return v({ "--sp-bg": "var(--bg)", "--sp-ink": "var(--ink)", "--sp-line": "var(--line)" });
}

export default function Shelf({ years }: { years: Year[] }) {
  const asc = [...years].sort((a, b) => a.year - b.year);
  const [cur, setCur] = useState<Year>(asc[asc.length - 1]);
  const { current } = usePlayer();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth; }, []);

  return (
    <>
      <div className="shelf" ref={ref}>
        <Link className="tapes-lbl" href="/tapes"><b>The Tapes</b>Before 2005. Being found.</Link>
        {[0, 1, 2, 3].map((i) => <span key={i} className="tape" aria-hidden="true">?</span>)}
        {asc.map((r) => (
          <Link key={r.year} href={`/collections/${yearSlug(r.year)}`}
            className={`spine${current?.year === r.year ? " playing" : ""}`}
            style={spineStyle(r, COVER_SYSTEM)}
            aria-label={`The best of ${r.year}, ${r.songs} songs`}
            onMouseEnter={() => setCur(r)} onFocus={() => setCur(r)}>
            <span className="sr">SR</span>
            <span className="t">The best of {r.year}</span>
            <span className="y">{yy(r.year)}</span>
          </Link>
        ))}
      </div>
      <div className="wrap readout" aria-live="polite">
        <b>{cur.year}</b>
        <span>{cur.songs} songs, {hm(totalSeconds(cur))}. Opens with {cur.tracks[0].title}, {cur.tracks[0].artist}.</span>
      </div>
    </>
  );
}

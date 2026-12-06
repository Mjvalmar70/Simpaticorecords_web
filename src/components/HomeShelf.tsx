"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Year } from "@/lib/archive";
import { yearSlug } from "@/lib/archive";
import { kind, type Tape } from "@/lib/tapes";
import Carrier from "./Carrier";
import Crate, { crateItems, type CrateItem } from "./Crate";
import SpinningCover from "./SpinningCover";
import { usePlayer } from "./player/PlayerProvider";

/** Home: title, the record in front, and the shelf as a crate. */
export default function HomeShelf({ years }: { years: Year[] }) {
  const asc = [...years].sort((a, b) => a.year - b.year);
  const latest = asc[asc.length - 1];
  const [cur, setCur] = useState<Year>(latest);
  const [tape, setTape] = useState<Tape | null>(null);
  const { current } = usePlayer();
  const items = useMemo(() => crateItems(years), [years]);
  // the crate opens about a third of the way in, among the CDs and the first years
  const start = Math.round(items.length * 0.34);
  // the record in the hero follows the one in front of the crate, once it has settled
  const wait = useRef<ReturnType<typeof setTimeout>>();
  const front = useCallback((x: CrateItem) => {
    clearTimeout(wait.current);
    wait.current = setTimeout(() => { if (x.kind === "year") { setCur(x.r); setTape(null); } else setTape(x.t); }, 320);
  }, []);
  useEffect(() => () => clearTimeout(wait.current), []);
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
            doing it, every year. Touch the shelf and pull one out.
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

      <Crate items={items} start={start} onFront={front} />
    </div>
  );
}

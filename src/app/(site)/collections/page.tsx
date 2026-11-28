import type { Metadata } from "next";
import Link from "next/link";
import Cover from "@/components/Cover";
import { YEARS, hm, totalSeconds, yearSlug } from "@/lib/archive";

export const metadata: Metadata = { title: "The archive" };

export default function ArchivePage() {
  const all = [...YEARS].sort((a, b) => b.year - a.year);
  const songs = all.reduce((a, r) => a + r.songs, 0);
  const hours = Math.round(all.reduce((a, r) => a + totalSeconds(r), 0) / 3600);
  return (
    <section className="wrap page">
      <h1 className="big">The archive</h1>
      <p className="lede"><b>{all.length} years, {songs} songs, about {hours} hours.</b> On Spotify since 2005, one compilation a year, each titled the same way: the best of that year, by simpaticorecords. Before that, tapes and CDs.</p>
      <div className="grid">
        {all.map((r, i) => (
          <Link key={r.year} href={`/collections/${yearSlug(r.year)}`}>
            <Cover r={r} priority={i < 4} />
            <p><b>{r.year}</b><span>{r.songs} songs · {hm(totalSeconds(r))}</span></p>
          </Link>
        ))}
      </div>
    </section>
  );
}

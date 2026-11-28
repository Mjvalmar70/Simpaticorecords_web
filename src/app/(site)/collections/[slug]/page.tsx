import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "@/components/Cover";
import PlayButton from "@/components/player/PlayButton";
import { YEARS, hm, ms, spotifyUrl, totalSeconds, yearSlug, yy } from "@/lib/archive";

const bySlug = (slug: string) => YEARS.find((r) => yearSlug(r.year) === slug);

export function generateStaticParams() {
  return YEARS.map((r) => ({ slug: yearSlug(r.year) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = bySlug(params.slug);
  if (!r) return {};
  return {
    title: `The best of ${r.year}`,
    description: `${r.songs} songs, ${hm(totalSeconds(r))}. Opens with ${r.tracks[0].title} by ${r.tracks[0].artist}.`,
  };
}

export default function YearPage({ params }: { params: { slug: string } }) {
  const r = bySlug(params.slug);
  if (!r) notFound();
  const asc = [...YEARS].sort((a, b) => a.year - b.year);
  const i = asc.indexOf(r);
  const prev = asc[i - 1], next = asc[i + 1];
  const T = totalSeconds(r);
  const li = r.durations.indexOf(Math.max(...r.durations));
  const longest = r.tracks[li] ? r.tracks[li].title : ms(r.durations[li]);

  return (
    <div className="wrap">
      <div className="yr fade">
        <div className="sleeve"><Cover r={r} priority /></div>
        <div>
          <div className="crumb"><Link href="/collections">Archive</Link> · SR–{yy(r.year)}</div>
          <h1>{r.year}</h1>
          <p className="ttl">The best of {r.year} by simpaticorecords</p>
          <p className="meta">{r.songs} songs · {hm(T)} · longest: {longest}</p>
          <PlayButton label="Play the year" item={{ playlistId: r.playlistId, title: `The best of ${r.year}`, meta: `${r.songs} songs · ${hm(T)}`, year: r.year }} />
          <a className="ext" href={spotifyUrl(r.playlistId)}>Open on Spotify ↗</a>
          <div className="notes">
            <h2 className="label">Liner notes</h2>
            <ol className="tl">
              {r.tracks.map((t, k) => (
                <li key={k}>
                  <span className="n">{k + 1}</span>
                  <span>{t.title}<span className="a">{t.artist}</span></span>
                  <span className="d">{ms(r.durations[k])}</span>
                </li>
              ))}
              {r.tracks.length < r.songs && <li className="more">And {r.songs - r.tracks.length} more, in the player.</li>}
            </ol>
          </div>
        </div>
      </div>
      <nav className="pn" aria-label="Other years">
        {prev ? <Link href={`/collections/${yearSlug(prev.year)}`}><small>Previous year</small>← {prev.year}</Link> : <Link href="/tapes"><small>Before</small>← Tapes</Link>}
        {next ? <Link href={`/collections/${yearSlug(next.year)}`} style={{ textAlign: "right" }}><small>Next year</small>{next.year} →</Link> : <span />}
      </nav>
    </div>
  );
}

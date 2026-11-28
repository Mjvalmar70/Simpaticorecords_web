import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlayButton from "@/components/player/PlayButton";
import { spotifyUrl } from "@/lib/archive";
import { TAPES, TAPES_SORTED, getTape, tapeCount, tapeDate, type TapeTrack } from "@/lib/tapes";

export function generateStaticParams() {
  return TAPES.map((x) => ({ slug: x.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const x = getTape(params.slug);
  if (!x) return {};
  const first = x.sides.A[0];
  return {
    title: `${x.title} · The Tapes`,
    description: `A Simpático Records tape, ${tapeDate(x)}. ${tapeCount(x)} songs. Opens with ${first.title} by ${first.artist}.`,
    openGraph: { images: [x.cover] },
  };
}

function Side({ name, tracks, start }: { name: string; tracks: TapeTrack[]; start: number }) {
  return (
    <div className="side">
      <h2 className="label">Side {name}</h2>
      <ol className="tl">
        {tracks.map((t, k) => (
          <li key={k}>
            <span className="n">{start + k}</span>
            <span>{t.title}<span className="a">{t.artist}</span></span>
            <span className="d" />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TapePage({ params }: { params: { slug: string } }) {
  const x = getTape(params.slug);
  if (!x) notFound();
  const i = TAPES_SORTED.indexOf(x);
  const prev = TAPES_SORTED[i - 1], next = TAPES_SORTED[i + 1];
  const n = tapeCount(x);

  return (
    <div className="wrap">
      <div className="yr tape-pg fade">
        <div className="sleeve">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="jcard" src={x.cover} alt={`The cover of ${x.title}`} />
          {x.inlay && (
            <figure className="inlay">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.inlay} alt={`The original handwritten inlay of ${x.title}`} loading="lazy" />
              <figcaption>The original inlay, by hand.</figcaption>
            </figure>
          )}
        </div>
        <div>
          <div className="crumb"><Link href="/tapes">The Tapes</Link> · SR–{x.cat}</div>
          <h1 className="tape-h">{x.title}</h1>
          <p className="meta">{tapeDate(x)} · {n} songs{x.sides.B ? " · two sides" : ""}</p>
          <p className="dated">{x.dated}{x.note ? <><br />{x.note}</> : null}</p>
          {x.playlistId ? (
            <>
              <PlayButton label="Play the tape" item={{ playlistId: x.playlistId, title: x.title, meta: `The Tapes · ${tapeDate(x)}` }} />
              <a className="ext" href={spotifyUrl(x.playlistId)}>Open on Spotify ↗</a>
            </>
          ) : (
            <p className="soon">Being digitised. On Spotify soon.</p>
          )}
          <div className="notes">
            <Side name="A" tracks={x.sides.A} start={1} />
            {x.sides.B && <Side name="B" tracks={x.sides.B} start={x.sides.A.length + 1} />}
            {x.incomplete && <p className="soon">The rest of this tape is still being transcribed.</p>}
          </div>
        </div>
      </div>
      <nav className="pn" aria-label="Other tapes">
        {prev ? <Link href={`/tapes/${prev.slug}`}><small>{tapeDate(prev)}</small>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/tapes/${next.slug}`} style={{ textAlign: "right" }}><small>{tapeDate(next)}</small>{next.title} →</Link>
          : <Link href="/collections/archive-2005" style={{ textAlign: "right" }}><small>After the tapes</small>2005 →</Link>}
      </nav>
    </div>
  );
}

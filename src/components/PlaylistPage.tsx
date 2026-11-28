import Link from "next/link";
import type { Playlist } from "@/lib/archive";
import { spotifyUrl } from "@/lib/archive";
import { PlaylistCover } from "./Cover";
import SpinningCover from "./SpinningCover";

export default function PlaylistPage({ p, kind, all }: { p: Playlist; kind: "Moods" | "Styles"; all: Playlist[] }) {
  const base = kind === "Moods" ? "/moods" : "/styles";
  const i = all.indexOf(p);
  const prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
  return (
    <div className="wrap">
      <section className="page pl fade">
        <div className="pl-head">
          <div className="pl-rec"><SpinningCover><PlaylistCover p={p} kind={kind === "Moods" ? "mood" : "style"} /></SpinningCover></div>
          <div className="crumb"><Link href={base}>{kind}</Link> · {i + 1} of {all.length}</div>
          <h1>{p.title}</h1>
          {p.description && <p className="desc">{p.description}</p>}
          <a className="ext" href={spotifyUrl(p.playlistId)}>Open on Spotify ↗</a>
        </div>
        <div className="spotify">
          <iframe
            title={`${p.title} on Spotify`}
            src={`https://open.spotify.com/embed/playlist/${p.playlistId}?utm_source=generator`}
            width="100%" height="480" loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
        </div>
      </section>
      <nav className="pn" aria-label={`Other ${kind.toLowerCase()}`}>
        <Link href={`${base}/${prev.slug}`}><small>Previous</small>← {prev.title}</Link>
        <Link href={`${base}/${next.slug}`} style={{ textAlign: "right" }}><small>Next</small>{next.title} →</Link>
      </nav>
      <section className="more-pl">
        <h2 className="label">All {kind.toLowerCase()}</h2>
        <ul className="list cols3">
          {all.map((x) => <li key={x.slug}><Link href={`${base}/${x.slug}`} aria-current={x === p ? "page" : undefined}>{x.title}<i>→</i></Link></li>)}
        </ul>
      </section>
    </div>
  );
}

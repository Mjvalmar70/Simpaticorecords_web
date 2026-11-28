import Link from "next/link";
import type { Playlist } from "@/lib/archive";
import { spotifyUrl } from "@/lib/archive";
import PlayButton from "./player/PlayButton";

export default function PlaylistPage({ p, kind, all }: { p: Playlist; kind: "Moods" | "Styles"; all: Playlist[] }) {
  const base = kind === "Moods" ? "/moods" : "/styles";
  const i = all.indexOf(p);
  const prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
  return (
    <div className="wrap">
      <section className="page pl fade">
        <div>
          <div className="crumb"><Link href={base}>{kind}</Link></div>
          <h1>{p.title}</h1>
          {p.description && <p className="desc">{p.description}</p>}
          <PlayButton label="Play" item={{ playlistId: p.playlistId, title: p.title, meta: kind === "Moods" ? "A mood" : "A style" }} />
          <a className="ext" href={spotifyUrl(p.playlistId)}>Open on Spotify ↗</a>
        </div>
        <div>
          <h2 className="label">More {kind.toLowerCase()}</h2>
          <ul className="list">
            {all.filter((x) => x !== p).map((x) => <li key={x.slug}><Link href={`${base}/${x.slug}`}>{x.title}<i>→</i></Link></li>)}
          </ul>
        </div>
      </section>
      <nav className="pn" aria-label={`Other ${kind.toLowerCase()}`}>
        <Link href={`${base}/${prev.slug}`}><small>Previous</small>← {prev.title}</Link>
        <Link href={`${base}/${next.slug}`} style={{ textAlign: "right" }}><small>Next</small>{next.title} →</Link>
      </nav>
    </div>
  );
}

import Link from "next/link";
import PlayButton from "@/components/player/PlayButton";
import { getYear, hm, spotifyUrl, totalSeconds, yearSlug, yy } from "@/lib/archive";
import { RELEASE, isReleaseOn, reelEmbed } from "@/lib/site";

/** Home: the year just pressed, with its film from Instagram when there is one. */
export default function NewRelease() {
  const r = getYear(RELEASE.year);
  const embed = reelEmbed(RELEASE.reel);
  if (!r || !isReleaseOn() || !embed) return null;
  const T = totalSeconds(r);
  const first = r.tracks[0], last = r.tracks[r.tracks.length - 1];
  return (
    <section className={`wrap release${embed ? " has-reel" : ""}`} aria-labelledby="release-h">
      <div>
        <p className="release-tag"><i aria-hidden="true" />New release · SR–{yy(r.year)}</p>
        <h2 className="h2" id="release-h">The best of {r.year}</h2>
        <p className="lede">
          <b>Pressed.</b> {r.songs} songs, {hm(T)}, in four sides: from {first.title} by {first.artist}
          {" "}to {last.title.replace(/ \(feat\..*$/, "")} by {last.artist.split(",")[0]}.
        </p>
        <PlayButton label={`Play ${r.year}`} item={{ playlistId: r.playlistId, title: `The best of ${r.year}`, meta: `${r.songs} songs · ${hm(T)}`, year: r.year }} />
        <Link className="ext first" href={`/collections/${yearSlug(r.year)}`}>Liner notes →</Link>
        <a className="ext" href={spotifyUrl(r.playlistId)}>Open on Spotify ↗</a>
      </div>
      {embed && (
        <div className="reel">
          <iframe src={embed} title={`The best of ${r.year}: the film`} loading="lazy" allow="encrypted-media; fullscreen" />
        </div>
      )}
    </section>
  );
}

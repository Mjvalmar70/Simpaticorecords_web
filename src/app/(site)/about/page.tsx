import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="wrap page">
      <h1 className="big">One label.<br />Not records.</h1>
      <div className="prose" style={{ marginTop: "clamp(28px,4vw,48px)" }}>
        <p>Simpático Records doesn&apos;t release records. It builds an archive. It started as tapes made for friends, became CDs, then downloads, then playlists. The habit stayed the same: listen all year, keep what sounds right, put it in order.</p>
        <p>Every December the year closes with one compilation, <em>The best of</em> that year, by simpaticorecords. Alongside them, moods for the seasons and the run, and styles that cut the same archive by texture instead of by date.</p>
      </div>
      <ul className="timeline">
        <li><b>Before</b><span>Cassettes, then CDs. <Link href="/tapes">The Tapes</Link> are being found.</span></li>
        <li><b>2005 –</b><span>One compilation a year, on Spotify. <Link href="/collections">The archive</Link>.</span></li>
        <li><b>Next</b><span>Guest selectors, radio pages and a merch shelf.</span></li>
      </ul>
    </div>
  );
}

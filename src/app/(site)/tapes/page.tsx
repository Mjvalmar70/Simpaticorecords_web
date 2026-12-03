import type { Metadata } from "next";
import Link from "next/link";
import TapeForm from "@/components/TapeForm";
import { TAPES_SORTED, isCd, tapeCount, tapeDate } from "@/lib/tapes";

export const metadata: Metadata = {
  title: "The Tapes",
  description: "Before Spotify the archive was physical: cassettes, then CDs, made by hand from the mid-eighties to 2007. They are being found, dated and digitised.",
};

export default function TapesPage() {
  return (
    <div className="wrap page">
      <section>
        <h1 className="big">The Tapes</h1>
        <p className="lede">
          <b>Before Spotify the archive was physical:</b> cassettes first, then CDs, made by hand from the mid-eighties to 2007.
          They are being dug out, dated and digitised. Most carry no date, so each one is dated by its newest song.
          {" "}{TAPES_SORTED.length} found so far.
        </p>
      </section>
      <div className="grid tapes-grid">
        {TAPES_SORTED.map((x) => (
          <Link key={x.slug} href={`/tapes/${x.slug}`}>
            <span className={`tcard${isCd(x) ? " cd" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.cover} alt="" loading="lazy" />
            </span>
            <p><b className="pt">{x.title}</b><span>{tapeDate(x)}</span></p>
            <p className="pd">SR–{x.cat} · {isCd(x) ? "CD" : "Tape"} · {tapeCount(x)} songs</p>
          </Link>
        ))}
      </div>
      <section style={{ marginTop: "clamp(56px,7vw,96px)" }}>
        <h2 className="h2">Have one of the tapes?</h2>
        <p className="lede">Many of them were made for someone. If one of them ended up with you, tell us what it is.</p>
        <TapeForm />
      </section>
    </div>
  );
}

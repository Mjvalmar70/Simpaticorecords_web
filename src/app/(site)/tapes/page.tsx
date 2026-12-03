import type { Metadata } from "next";
import Link from "next/link";
import TapeForm from "@/components/TapeForm";
import { MISSING, TAPES_SORTED, isCd, tapeCount, tapeDate, type Tape } from "@/lib/tapes";

export const metadata: Metadata = {
  title: "The Tapes",
  description: "Before Spotify the archive was physical: cassettes, then CDs, made by hand from the mid-eighties to 2007. They are being found, dated and digitised.",
};

function Card({ x }: { x: Tape }) {
  return (
    <Link href={`/tapes/${x.slug}`}>
      <span className={`tcard${isCd(x) ? " cd" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={x.cover} alt="" loading="lazy" />
      </span>
      <p><b className="pt">{x.title}</b><span>{tapeDate(x)}</span></p>
      <p className="pd">SR–{x.cat} · {isCd(x) ? "CD" : "Tape"} · {tapeCount(x)} songs</p>
    </Link>
  );
}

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
        {TAPES_SORTED.map((x) => {
          if (!x.series) return <Card key={x.slug} x={x} />;
          if (x.series.part !== Math.min(...TAPES_SORTED.filter((y) => y.series?.name === x.series!.name).map((y) => y.series!.part))) return null;
          const name = x.series.name;
          const parts = Array.from({ length: x.series.of }, (_, k) => k + 1);
          return (
            <div key={name} className="series">
              <p className="series-h"><b>{name}</b> {x.series.of} CDs. Side by side, the covers spell the name.</p>
              <div className="series-row">
                {parts.map((n) => {
                  const got = TAPES_SORTED.find((y) => y.series?.name === name && y.series.part === n);
                  if (got) return <Card key={n} x={got} />;
                  const gap = MISSING.find((m) => m.series === name && m.part === n);
                  return (
                    <div key={n} className="gap">
                      <span className="tcard cd">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {gap && <img src={gap.cover} alt="" loading="lazy" />}
                      </span>
                      <p><b className="pt">{gap?.title ?? `${name} ${n}`}</b><span>Missing</span></p>
                      <p className="pd">Still to be found. Have it?</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <section style={{ marginTop: "clamp(56px,7vw,96px)" }}>
        <h2 className="h2">Have one of the tapes?</h2>
        <p className="lede">Many of them were made for someone. If one of them ended up with you, tell us what it is.</p>
        <TapeForm />
      </section>
    </div>
  );
}

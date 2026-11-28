import Link from "next/link";
import Shelf from "@/components/Shelf";
import { MOODS, STYLES, YEARS } from "@/lib/archive";

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="big">One label.<br />Not records.</h1>
        <p>
          <b>Simpático Records doesn&apos;t release records. It builds an archive.</b> Every year since 2005, one
          compilation: the songs that sounded right. Before that, tapes and CDs, still being found. Pull a year off the shelf.
        </p>
      </section>

      <Shelf years={YEARS} />

      <section className="wrap index">
        <div>
          <h2 className="h2">Moods and styles</h2>
          <p className="lede">The same ears, cut another way: seven moods for the seasons and the run, eighteen styles from acid jazz to weird songs.</p>
        </div>
        <div className="cols">
          <div>
            <h3>Moods</h3>
            <ul className="list">
              {MOODS.map((m) => <li key={m.slug}><Link href={`/moods/${m.slug}`}>{m.title.replace(/ Mood$/, "")}<i>→</i></Link></li>)}
            </ul>
          </div>
          <div>
            <h3>Styles</h3>
            <ul className="list two">
              {STYLES.map((s) => <li key={s.slug}><Link href={`/styles/${s.slug}`}>{s.title}<i>→</i></Link></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

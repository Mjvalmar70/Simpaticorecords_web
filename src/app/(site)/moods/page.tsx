import type { Metadata } from "next";
import Link from "next/link";
import { MOODS } from "@/lib/archive";

export const metadata: Metadata = { title: "Moods" };

export default function Page() {
  return (
    <section className="wrap page">
      <h1 className="big">Moods</h1>
      <p className="lede">Seven moods, cut by season and by pace. Electronic for the most part; made to be left on.</p>
      <ul className="list cols3" style={{ marginTop: "clamp(28px,4vw,56px)" }}>
        {MOODS.map((p) => (
          <li key={p.slug}><Link href={`/moods/${p.slug}`}><span>{p.title}{p.description && <span className="sub">{p.description}</span>}</span><i>→</i></Link></li>
        ))}
      </ul>
    </section>
  );
}

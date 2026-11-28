import type { Metadata } from "next";
import Link from "next/link";
import { STYLES } from "@/lib/archive";

export const metadata: Metadata = { title: "Styles" };

export default function Page() {
  return (
    <section className="wrap page">
      <h1 className="big">Styles</h1>
      <p className="lede">Eighteen styles, from acid jazz to weird songs. The archive cut by texture instead of by year.</p>
      <ul className="list cols3" style={{ marginTop: "clamp(28px,4vw,56px)" }}>
        {STYLES.map((p) => (
          <li key={p.slug}><Link href={`/styles/${p.slug}`}><span>{p.title}{p.description && <span className="sub">{p.description}</span>}</span><i>→</i></Link></li>
        ))}
      </ul>
    </section>
  );
}

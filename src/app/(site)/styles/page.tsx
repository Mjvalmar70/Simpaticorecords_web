import type { Metadata } from "next";
import Link from "next/link";
import { STYLES } from "@/lib/archive";

export const metadata: Metadata = { title: "Styles" };

export default function Page() {
  return (
    <section className="wrap page index">
      <div>
        <h1 className="big">Styles</h1>
        <p className="lede">Eighteen styles, from acid jazz to weird songs. The archive cut by texture instead of by year.</p>
      </div>
      <ul className="list" style={{ alignSelf: "end" }}>
        {STYLES.map((p) => (
          <li key={p.slug}><Link href={`/styles/${p.slug}`}><span>{p.title}{p.description && <span className="mute" style={{ display: "block", fontSize: 15 }}>{p.description}</span>}</span><i>→</i></Link></li>
        ))}
      </ul>
    </section>
  );
}

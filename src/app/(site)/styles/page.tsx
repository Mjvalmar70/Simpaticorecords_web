import type { Metadata } from "next";
import Link from "next/link";
import { STYLES } from "@/lib/archive";
import { PlaylistCover } from "@/components/Cover";

export const metadata: Metadata = { title: "Styles" };

export default function Page() {
  return (
    <section className="wrap page">
      <h1 className="big">Styles</h1>
      <p className="lede">Eighteen styles, from acid jazz to weird songs. The archive cut by texture instead of by year.</p>
      <div className="grid">
        {STYLES.map((p) => (
          <Link key={p.slug} href={`/styles/${p.slug}`}>
            <PlaylistCover p={p} kind="style" />
            <p><b className="pt">{p.title.replace(/ Mood$/, "")}</b></p>
            {p.description && <p className="pd">{p.description}</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}

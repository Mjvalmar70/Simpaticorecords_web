import type { Metadata } from "next";
import Link from "next/link";
import { MOODS } from "@/lib/archive";
import { PlaylistCover } from "@/components/Cover";

export const metadata: Metadata = { title: "Moods" };

export default function Page() {
  return (
    <section className="wrap page">
      <h1 className="big">Moods</h1>
      <p className="lede">Seven moods, cut by season and by pace. Electronic for the most part; made to be left on.</p>
      <div className="grid">
        {MOODS.map((p) => (
          <Link key={p.slug} href={`/moods/${p.slug}`}>
            <PlaylistCover p={p} kind="mood" />
            <p><b className="pt">{p.title.replace(/ Mood$/, "")}</b></p>
            {p.description && <p className="pd">{p.description}</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaylistPage from "@/components/PlaylistPage";
import { MOODS } from "@/lib/archive";

export function generateStaticParams() {
  return MOODS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = MOODS.find((x) => x.slug === params.slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default function Page({ params }: { params: { slug: string } }) {
  const p = MOODS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return <PlaylistPage p={p} kind="Moods" all={MOODS} />;
}

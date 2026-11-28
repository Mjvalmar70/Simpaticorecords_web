import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap page">
      <h1 className="big">Not on the shelf.</h1>
      <p className="lede">This page isn&apos;t in the archive. <Link href="/">Back to the shelf</Link>.</p>
    </main>
  );
}

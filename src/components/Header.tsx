"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  ["/collections", "Archive"],
  ["/moods", "Moods"],
  ["/styles", "Styles"],
  ["/tapes", "The Tapes"],
  ["/merch", "Merch"],
  ["/about", "About"],
] as const;

export default function Header() {
  const path = usePathname() || "/";
  return (
    <header className="hdr">
      <div className="wrap">
        <Link className="mark" href="/">Simpático <span>Records</span></Link>
        <nav className="nav" aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

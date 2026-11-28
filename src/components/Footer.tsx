import Link from "next/link";
import { siteContact } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <span><b>Simpático Records</b> · One label. Not records.</span>
        <nav aria-label="Elsewhere">
          <a href={siteContact.spotifyProfileUrl}>Spotify ↗</a>
          <a href={siteContact.instagramUrl}>Instagram ↗</a>
          <Link href="/tapes">Have one of the tapes?</Link>
        </nav>
      </div>
    </footer>
  );
}

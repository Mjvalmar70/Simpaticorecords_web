const defaultContactEmail = "hello@simpaticorecords.com";
const defaultInstagramUrl = "https://instagram.com/simpaticorecords";
const defaultSpotifyProfileUrl = "https://open.spotify.com/user/simpaticorecords";

export const siteContact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? defaultContactEmail,
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? defaultInstagramUrl,
  spotifyProfileUrl:
    process.env.NEXT_PUBLIC_SPOTIFY_PROFILE_URL ?? defaultSpotifyProfileUrl,
};

export const contactEmailHref = `mailto:${siteContact.email}`;

// Cover system used across the site: "groove" (the record as its tracklist),
// "spectrum" (one colour per year) or "found" (the photographs, edited).
import type { CoverSystem } from "./archive";
export const COVER_SYSTEM: CoverSystem = "groove";

// The year's release, highlighted on the home until `until` (checked at build time:
// Vercel rebuilds on every push). `reel` is the Instagram reel's link; empty = no reel yet.
export const RELEASE = {
  year: 2026,
  until: "2027-02-01",
  reel: "",
};
export const isReleaseOn = () => new Date() < new Date(RELEASE.until);

/** Instagram post or reel link → its embed address. */
export const reelEmbed = (url: string) => {
  const m = url.match(/instagram\.com\/(?:[^/]+\/)?(reel|p)\/([A-Za-z0-9_-]+)/);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed` : "";
};

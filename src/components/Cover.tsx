import type { CoverSystem, Year } from "@/lib/archive";
import { totalSeconds, yy } from "@/lib/archive";
import { COVER_SYSTEM } from "@/lib/site";

/** Spectrum colour of a year: hue runs from blue (2005) to red (latest). */
export function spectrumColor(year: number) {
  const k = Math.max(0, Math.min(1, (year - 2005) / 20));
  const h = Math.round(250 - k * 222);
  const L = (0.74 + 0.07 * Math.sin(k * Math.PI)).toFixed(3);
  return `oklch(${L} 0.115 ${h})`;
}

/** Grooves: every song is a ring, as wide as it is long, track 1 at the edge. */
function Grooves({ r }: { r: Year }) {
  const T = totalSeconds(r);
  const R1 = 47.5, R0 = 17, span = R1 - R0;
  const gap = Math.min(0.16, (span / r.songs) * 0.32);
  const longest = Math.max(...r.durations);
  let acc = 0;
  const rings = r.durations.map((d, i) => {
    const w = (d / T) * span;
    const mid = R1 - (acc + w / 2);
    acc += w;
    return (
      <circle key={i} cx="50" cy="50" r={mid.toFixed(3)} fill="none"
        stroke={d === longest ? "#e5361b" : "#121212"}
        strokeWidth={Math.max(0.05, w - gap).toFixed(3)} />
    );
  });
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`The best of ${r.year}: ${r.songs} songs drawn as grooves`}>
      <rect width="100" height="100" fill="#fff" />
      {rings}
      <circle cx="50" cy="50" r="16.2" fill="#fff" />
      <circle cx="50" cy="50" r=".9" fill="#121212" />
      <text className="yr" x="50" y="46.2" textAnchor="middle" fontSize="7.2" letterSpacing="-.3" fill="#121212">{r.year}</text>
      <text x="50" y="58" textAnchor="middle" fontSize="2.9" fill="#121212">Simpático Records</text>
      <text x="50" y="61.6" textAnchor="middle" fontSize="2.6" fill="#6b6b6b">{`SR–${yy(r.year)} · ${r.songs} songs`}</text>
    </svg>
  );
}

export default function Cover({ r, system = COVER_SYSTEM, priority = false }: { r: Year; system?: CoverSystem; priority?: boolean }) {
  if (system === "spectrum") {
    return (
      <span className="cv spectrum" style={{ ["--c" as string]: spectrumColor(r.year) }} role="img" aria-label={`The best of ${r.year}`}>
        <span className="top"><span>Simpático Records</span><span>SR–{yy(r.year)}</span></span>
        <span className="num">{yy(r.year)}</span>
      </span>
    );
  }
  if (system === "found") {
    return (
      <span className="cv found">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/covers-bw/${r.year}.jpg`} alt={`The best of ${r.year}`} loading={priority ? "eager" : "lazy"} decoding="async" />
        <span className="strip"><b>SR–{yy(r.year)}</b><span>The best of {r.year}</span></span>
      </span>
    );
  }
  return <span className="cv groove"><Grooves r={r} /></span>;
}

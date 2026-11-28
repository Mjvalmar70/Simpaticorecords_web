import type { CoverSystem, Playlist, Year } from "@/lib/archive";
import { totalSeconds, yy } from "@/lib/archive";
import { COVER_SYSTEM } from "@/lib/site";

/** Spectrum colour of a year: hue runs from blue (2005) to red (latest). */
export function spectrumColor(year: number) {
  const k = Math.max(0, Math.min(1, (year - 2005) / 20));
  const h = Math.round(250 - k * 222);
  const L = (0.74 + 0.07 * Math.sin(k * Math.PI)).toFixed(3);
  return `oklch(${L} 0.115 ${h})`;
}

/** Grooves: black vinyl. Only the gaps between songs are drawn, in the order they play,
 *  each song as wide as it is long; the longest song of the year is the red band. */
function Grooves({ r }: { r: Year }) {
  const T = totalSeconds(r);
  const R1 = 47.6, R0 = 18.4, span = R1 - R0;
  const longest = Math.max(...r.durations);
  let acc = 0;
  const seps: JSX.Element[] = [];
  let red: JSX.Element | null = null;
  r.durations.forEach((d, i) => {
    const w = (d / T) * span;
    const outer = R1 - acc;
    if (d === longest && !red) red = <circle key="red" cx="50" cy="50" r={(outer - w / 2).toFixed(3)} fill="none" stroke="#e5361b" strokeWidth={(w * 0.82).toFixed(3)} />;
    if (i > 0) seps.push(<circle key={i} cx="50" cy="50" r={outer.toFixed(3)} fill="none" stroke="#4a4a4a" strokeWidth=".16" />);
    acc += w;
  });
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`The best of ${r.year}: ${r.songs} songs as grooves`}>
      <circle cx="50" cy="50" r="49.6" fill="#121212" />
      <circle cx="50" cy="50" r={R1} fill="none" stroke="#2e2e2e" strokeWidth=".35" />
      <circle cx="50" cy="50" r={R0} fill="none" stroke="#2e2e2e" strokeWidth=".35" />
      {red}
      {seps}
      <circle cx="50" cy="50" r="16.2" fill="#fff" />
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
  return (
    <span className="cv groove">
      <span className="disc">
        <Grooves r={r} />
        {/* The label is HTML, not SVG text: Safari mis-draws SVG text in a turning layer. */}
        <span className="lbl" aria-hidden="true">
          <b>{r.year}</b>
          <i />
          <span>Simpático Records</span>
          <small>SR–{yy(r.year)} · {r.songs} songs</small>
        </span>
      </span>
      <span className="sheen" aria-hidden="true" />
    </span>
  );
}

function ink(hex: string) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150 ? "#121212" : "#ffffff";
}

/** Moods: coloured vinyl, white label. Styles: black vinyl, coloured label.
 *  Same grooves as the years: only the gaps between songs, each song as wide as it is long. */
export function PlaylistCover({ p, kind }: { p: Playlist; kind: "mood" | "style" }) {
  const d = p.durations.length ? p.durations : [1];
  const T = d.reduce((a, b) => a + b, 0);
  const R1 = 47.6, R0 = 18.4, span = R1 - R0;
  const mood = kind === "mood";
  const disc = mood ? p.color : "#121212";
  const sep = mood ? "rgba(0,0,0,.2)" : "#4a4a4a";
  const label = mood ? "#ffffff" : p.color;
  const text = ink(label);
  let acc = 0;
  const seps = d.map((x, i) => {
    const outer = R1 - acc; acc += (x / T) * span;
    return i ? <circle key={i} cx="50" cy="50" r={outer.toFixed(3)} fill="none" stroke={sep} strokeWidth=".16" /> : null;
  });
  const title = p.title.replace(/ Mood$/, "");
  return (
    <span className={`cv groove pl ${kind}`}>
      <span className="disc">
        <svg viewBox="0 0 100 100" role="img" aria-label={`${p.title}: ${kind}`}>
          <circle cx="50" cy="50" r="49.6" fill={disc} fillOpacity={mood ? 0.94 : 1} />
          <circle cx="50" cy="50" r={R1} fill="none" stroke={mood ? "rgba(0,0,0,.22)" : "#2e2e2e"} strokeWidth=".35" />
          <circle cx="50" cy="50" r={R0} fill="none" stroke={mood ? "rgba(0,0,0,.22)" : "#2e2e2e"} strokeWidth=".35" />
          {seps}
          <circle cx="50" cy="50" r="16.2" fill={label} />
        </svg>
        <span className="lbl" aria-hidden="true" style={{ color: text, ["--fs" as string]: title.length > 12 || Math.max(...title.split(" ").map((w) => w.length)) > 8 ? "3.9cqw" : "5.2cqw" }}>
          <b>{title}</b>
          <i style={{ background: text }} />
          <span>Simpático Records</span>
        </span>
      </span>
      <span className="sheen" aria-hidden="true" />
    </span>
  );
}

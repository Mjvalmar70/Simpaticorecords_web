import type { Metadata } from "next";
import { contactEmailHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Merch · Side A",
  description: "Side A: nine pieces, three marks. Sweatshirts, tees and caps from Simpático Records, made to order. Coming soon.",
};

interface Piece { name: string; colour: string; detail: string; photo?: string; swatch: string; ink: string }
const FAMILIES: { title: string; spec: string; pieces: Piece[] }[] = [
  {
    title: "Caps",
    spec: "Six panels · washed cotton twill · embroidered front",
    pieces: [
      { name: "Signature", colour: "Washed navy · cream thread", detail: "The full signature, 115 mm", photo: "/images/merch/cap-signature.jpg", swatch: "#2a3750", ink: "#efe9dc" },
      { name: "S.", colour: "Ecru, navy peak · navy and red thread", detail: "The initial with its dot, 43 mm", photo: "/images/merch/cap-s.jpg", swatch: "#e9e3d6", ink: "#2a3750" },
      { name: "Mixtape", colour: "Washed charcoal · cream, black and red thread", detail: "The tape, 55 mm", photo: "/images/merch/cap-mixtape.jpg", swatch: "#33302d", ink: "#efe9dc" },
    ],
  },
  {
    title: "Sweatshirts",
    spec: "Crewneck · heavy cotton · embroidered left chest",
    pieces: [
      { name: "Signature", colour: "Heather grey · navy thread", detail: "The full signature, 90 mm", photo: "/images/merch/sweat-signature.jpg", swatch: "#b9b8b3", ink: "#2a3750" },
      { name: "S.", colour: "Washed indigo · cream and red thread", detail: "The initial with its dot, 38 mm", photo: "/images/merch/sweat-s.jpg", swatch: "#2b3448", ink: "#efe9dc" },
      { name: "Mixtape", colour: "Washed charcoal · cream, black and red thread", detail: "The tape, 48 mm", photo: "/images/merch/sweat-mixtape.jpg", swatch: "#3a3734", ink: "#efe9dc" },
    ],
  },
  {
    title: "Tees",
    spec: "Boxy fit · heavy cotton · printed",
    pieces: [
      { name: "Signature", colour: "Natural ecru · navy ink", detail: "The signature, centred, 270 mm", photo: "/images/merch/tee-signature.jpg", swatch: "#e9e3d6", ink: "#2a3750" },
      { name: "Mixtape", colour: "Washed black · cream and red", detail: "Tape and name, left chest, 100 mm", photo: "/images/merch/tee-mixtape.jpg", swatch: "#262422", ink: "#efe9dc" },
      { name: "One label.", colour: "Washed indigo · cream and red", detail: "The line, centred, 240 mm", photo: "/images/merch/tee-one-label.jpg", swatch: "#34466a", ink: "#efe9dc" },
    ],
  },
];

export default function MerchPage() {
  return (
    <div className="wrap page merch">
      <section>
        <p className="release-tag"><i aria-hidden="true" />Coming soon</p>
        <h1 className="big">Side A</h1>
        <p className="lede">
          <b>Nine pieces, three marks:</b> the signature, the S. and the tape. Caps, sweatshirts and tees, embroidered
          and printed to order in small runs. The first samples are on their way.
        </p>
      </section>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="m-hero" src="/images/merch/side-a.jpg" alt="The Side A cap, sweatshirt and tee on a wooden table, next to a record and a 1987 tape." width={1600} height={1067} />

      {FAMILIES.map((f) => (
        <section key={f.title} className="m-fam" aria-labelledby={`m-${f.title}`}>
          <div className="m-head">
            <h2 className="h2" id={`m-${f.title}`}>{f.title}</h2>
            <p className="mute">{f.spec}</p>
          </div>
          <div className="m-grid">
            {f.pieces.map((p) => (
              <figure key={p.name} className="m-piece">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={`${f.title === "Tees" ? "Tee" : f.title.replace(/s$/, "")} ${p.name}: ${p.colour.toLowerCase()}`} width={640} height={800} loading="lazy" />
                ) : (
                  <span className="m-swatch" style={{ ["--sw" as string]: p.swatch, ["--sw-ink" as string]: p.ink } as React.CSSProperties}>
                    <b>{p.name}</b><small>Photo soon</small>
                  </span>
                )}
                <figcaption>
                  <b>{p.name}</b>
                  <span>{p.colour}</span>
                  <span>{p.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      <section className="m-end">
        <p className="lede"><b>Want one when it&apos;s ready, or one to give?</b> Write to us and we&apos;ll tell you first.</p>
        <a className="ext first" href={`${contactEmailHref}?subject=Side%20A`}>Write to Simpático Records →</a>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import TapeForm from "@/components/TapeForm";

export const metadata: Metadata = {
  title: "The Tapes",
  description: "Before 2005 the archive was physical: cassettes and CDs, made by hand since the mid-eighties. They are being found.",
};

export default function TapesPage() {
  return (
    <div className="wrap page">
      <section className="tp">
        <div>
          <h1 className="big">The Tapes</h1>
          <p className="lede">
            <b>Before 2005 the archive was physical:</b> cassettes and CDs, made by hand, the earliest probably from the mid-eighties.
            They are being dug out, dated and digitised. When a tape is found, it takes its place on the shelf, to the left of 2005.
          </p>
        </div>
        <div className="cass" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => <span key={i} className="tape">?</span>)}
        </div>
      </section>
      <section style={{ marginTop: "clamp(56px,7vw,96px)" }}>
        <h2 className="h2">Have one of the tapes?</h2>
        <p className="lede">Many of them were made for someone. If one of them ended up with you, tell us what it is.</p>
        <TapeForm />
      </section>
    </div>
  );
}

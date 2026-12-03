"use client";

import type { Tape } from "@/lib/tapes";
import CdCase from "./CdCase";
import TapeCase from "./TapeCase";

/** The thing itself: a cassette case or a CD jewel case, depending on what was found. */
export default function Carrier(props: { x: Tape; playing?: boolean; openDelay?: number; open?: boolean }) {
  return props.x.format === "cd" ? <CdCase {...props} /> : <TapeCase {...props} />;
}

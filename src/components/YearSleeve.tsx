"use client";

import type { Year } from "@/lib/archive";
import SpinningCover from "./SpinningCover";
import { usePlayer } from "./player/PlayerProvider";

/** The sleeve on a year page: the record turns faster while that year is playing. */
export default function YearSleeve({ r }: { r: Year }) {
  const { current } = usePlayer();
  return <div className="sleeve"><SpinningCover r={r} playing={current?.year === r.year} priority /></div>;
}

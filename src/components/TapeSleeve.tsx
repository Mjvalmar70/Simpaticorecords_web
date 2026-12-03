"use client";

import { useRef, useState } from "react";
import type { Tape } from "@/lib/tapes";
import Carrier from "./Carrier";
import { usePlayer } from "./player/PlayerProvider";

/** The tape or CD on its own page: the cover first. Take it (hover, or tap) and the case opens;
 *  while it plays it stays open and the reels, or the disc, turn. */
export default function TapeSleeve({ x }: { x: Tape }) {
  const { current } = usePlayer();
  const playing = !!x.playlistId && current?.playlistId === x.playlistId;
  const [held, setHeld] = useState(false);
  const kind = useRef("mouse");
  return (
    <button type="button" className="tc-hold" aria-label={held ? "Close the case" : "Open the case"} aria-pressed={held || playing}
      onPointerDown={(e) => { kind.current = e.pointerType; }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHeld(false); }}
      onClick={() => { if (kind.current !== "mouse") setHeld((h) => !h); }}>
      <Carrier x={x} playing={playing} open={held || playing} />
    </button>
  );
}

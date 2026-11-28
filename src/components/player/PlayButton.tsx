"use client";

import { usePlayer, type Playable } from "./PlayerProvider";

export default function PlayButton({ item, label }: { item: Playable; label: string }) {
  const { play } = usePlayer();
  return (
    <button className="play" onClick={() => play(item)}>
      <i><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></i>
      {label}
    </button>
  );
}

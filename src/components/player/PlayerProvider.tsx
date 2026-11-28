"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { getYear, spotifyUrl } from "@/lib/archive";
import SpinningCover from "@/components/SpinningCover";

export interface Playable {
  playlistId: string;
  title: string;
  meta: string;
  year?: number;
}

interface Ctx { current: Playable | null; play: (p: Playable) => void; stop: () => void }
const PlayerCtx = createContext<Ctx>({ current: null, play: () => {}, stop: () => {} });
export const usePlayer = () => useContext(PlayerCtx);

/* Spotify iFrame API types (minimal) */
interface Controller { loadUri: (u: string) => void; play: () => void; pause: () => void; addListener: (e: string, cb: () => void) => void }
interface IFrameAPI { createController: (el: HTMLElement, o: { uri: string; width: string; height: number }, cb: (c: Controller) => void) => void }
declare global { interface Window { onSpotifyIframeApiReady?: (api: IFrameAPI) => void } }

export default function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Playable | null>(null);
  const [failed, setFailed] = useState(false);
  const api = useRef<IFrameAPI | null>(null);
  const ctl = useRef<Controller | null>(null);
  const slot = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const loading = useRef(false);

  const start = useCallback((uri: string) => {
    if (ctl.current) { ctl.current.loadUri(uri); ctl.current.play(); return; }
    if (!api.current || !slot.current) { pending.current = uri; return; }
    api.current.createController(slot.current, { uri, width: "100%", height: 80 }, (c) => {
      ctl.current = c;
      c.addListener("ready", () => c.play());
    });
  }, []);

  const loadApi = useCallback(() => {
    if (loading.current) return;
    loading.current = true;
    window.onSpotifyIframeApiReady = (A) => {
      api.current = A;
      if (pending.current) { const u = pending.current; pending.current = null; start(u); }
    };
    const s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    s.onerror = () => setFailed(true);
    document.body.appendChild(s);
    window.setTimeout(() => { if (!api.current) setFailed(true); }, 4000);
  }, [start]);

  const play = useCallback((p: Playable) => {
    setCurrent(p);
    loadApi();
    start(`spotify:playlist:${p.playlistId}`);
  }, [loadApi, start]);

  const stop = useCallback(() => { ctl.current?.pause(); setCurrent(null); }, []);

  useEffect(() => { document.documentElement.dataset.playing = current?.year ? String(current.year) : ""; }, [current]);

  const yr = current?.year ? getYear(current.year) : undefined;

  return (
    <PlayerCtx.Provider value={{ current, play, stop }}>
      {children}
      <aside className={`player${current ? " on" : ""}`} aria-label="Now playing" aria-hidden={!current}>
        <div className="wrap">
          {yr ? <div className="pc"><SpinningCover r={yr} playing /></div> : <span className="dot" aria-hidden="true" />}
          <div className="np">
            <small>On air</small>
            <b>{current?.title}</b>
            <span>{current?.meta}</span>
          </div>
          <div className="deck">
            <div className="emb" hidden={failed}><div ref={slot} /></div>
            {failed && current && (
              <div className="emb">
                <iframe key={current.playlistId} title={`${current.title} on Spotify`}
                  src={`https://open.spotify.com/embed/playlist/${current.playlistId}?utm_source=generator`}
                  height="80" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
              </div>
            )}
            {current && <a className="off" href={spotifyUrl(current.playlistId)}>Spotify ↗</a>}
          </div>
          <button className="x-btn" onClick={stop} aria-label="Stop and close the player">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </aside>
    </PlayerCtx.Provider>
  );
}

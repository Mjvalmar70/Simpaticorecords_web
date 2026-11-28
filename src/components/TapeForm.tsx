"use client";

import { useState } from "react";

export default function TapeForm() {
  const [form, setForm] = useState({ name: "", email: "", what: "", memory: "" });
  const [photo, setPhoto] = useState<{ name: string; data: string } | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  /* The photo is shrunk in the browser (longest side 1600 px, JPEG) before it is sent. */
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) { setPhoto(null); setPreview(null); return; }
    const img = new Image();
    img.src = URL.createObjectURL(f);
    await img.decode();
    const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    const url = c.toDataURL("image/jpeg", 0.85);
    setPreview(url);
    setPhoto({ name: f.name.replace(/\.[^.]+$/, "") + ".jpg", data: url.split(",")[1] });
  }
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, photo }) });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") return <p className="ok fade">Thank you. That tape has a place on the shelf now; we’ll write back.</p>;

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input id="tf-name" required value={form.name} onChange={set("name")} autoComplete="name" /></label>
      <label>Email<input id="tf-email" type="email" required value={form.email} onChange={set("email")} autoComplete="email" /></label>
      <label>What you have <small>The tape or CD, the year if you know it, what’s written on it.</small><textarea id="tf-what" required rows={3} value={form.what} onChange={set("what")} /></label>
      <label>A memory <small>Optional. Where it played, who it was for.</small><textarea id="tf-memory" rows={3} value={form.memory} onChange={set("memory")} /></label>
      <label>A photo of the cover <small>Optional. The case, the card inside, the handwriting: whatever you have.</small>
        <input id="tf-photo" type="file" accept="image/*" onChange={pick} />
      </label>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview && <img className="tf-prev" src={preview} alt="Your photo, ready to send" />}
      <button className="btn" disabled={status === "loading"}>{status === "loading" ? "Sending…" : "Send"}</button>
      {status === "error" && <p className="err">It didn’t go through. Try again in a moment.</p>}
    </form>
  );
}

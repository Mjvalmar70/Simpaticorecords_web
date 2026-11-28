"use client";

import { useState } from "react";

export default function TapeForm() {
  const [form, setForm] = useState({ name: "", email: "", what: "", memory: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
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
      <button className="btn" disabled={status === "loading"}>{status === "loading" ? "Sending…" : "Send"}</button>
      {status === "error" && <p className="err">It didn’t go through. Try again in a moment.</p>}
    </form>
  );
}

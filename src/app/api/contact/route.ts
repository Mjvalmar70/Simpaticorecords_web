import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY ?? "placeholder");
  const { name, email, what, memory, photo } = await req.json();

  if (!name || !email || !what) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "Simpático Records <hello@simpaticorecords.com>",
    to: "mjvalmar70@gmail.com",
    replyTo: email,
    attachments:
      photo && typeof photo.data === "string" && photo.data.length < 4_000_000
        ? [{ filename: String(photo.name || "tape.jpg").replace(/[^\w.\- ]/g, "_"), content: photo.data }]
        : undefined,
    subject: `Tape submission from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      ``,
      `What they have:`,
      what,
      ``,
      memory ? `A memory:\n${memory}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

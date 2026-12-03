import { NextResponse } from "next/server";
import { z } from "zod";
import { saveContactMessage } from "@/lib/data/store";

const Schema = z.object({
  email: z.string().email(),
  locale: z.enum(["ro", "fr", "en", "es"]).optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const { email, locale } = parsed.data;
  await saveContactMessage({
    name: "Newsletter Subscriber",
    email,
    topic: "Newsletter",
    message: `Newsletter subscription (${locale ?? "ro"}) for ${email}.`,
  });

  return NextResponse.json({ ok: true });
}

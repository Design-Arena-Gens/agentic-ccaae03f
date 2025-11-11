import { type NextRequest, NextResponse } from "next/server";

const rateLimitStore = new Map<string, { count: number; timestamp: number }>();
const WINDOW_MS = 1000 * 60;
const MAX_REQUESTS = 5;

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for") ??
    request.ip ??
    "anonymous";

  const entry = rateLimitStore.get(ip) ?? { count: 0, timestamp: Date.now() };
  const now = Date.now();

  if (now - entry.timestamp > WINDOW_MS) {
    entry.count = 0;
    entry.timestamp = now;
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);

  if (entry.count > MAX_REQUESTS) {
    return NextResponse.json(
      { message: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const payload = await request.json().catch(() => null);

  if (!payload) {
    return NextResponse.json(
      { message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const { name, email, message } = payload;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return NextResponse.json(
      { message: "Please provide your name, email, and context." },
      { status: 422 }
    );
  }

  // Simulate work by logging to stdout (would connect to CRM, email, etc.)
  console.log("New contact submission", {
    name,
    email,
    focus: payload.focus ?? "not specified",
    message
  });

  return NextResponse.json({ ok: true });
}

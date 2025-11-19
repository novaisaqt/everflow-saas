import { NextResponse } from "next/server";
import { validateCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const { valid } = validateCredentials(email, password);
  if (!valid) {
    return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("auth-token", "valid", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
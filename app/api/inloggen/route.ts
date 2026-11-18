import { NextResponse } from "next/server";
import { TOEGANG_COOKIE, TOEGANG_MAX_AGE, codeKlopt, maakToken } from "@/lib/toegang";

export async function POST(req: Request) {
  const form = await req.formData();
  const invoer = String(form.get("code") ?? "");

  if (!codeKlopt(invoer)) {
    // Kleine vertraging maakt raden met een script trager.
    await new Promise((r) => setTimeout(r, 1000));
    return NextResponse.redirect(new URL("/inloggen?fout=1", req.url), 303);
  }

  const res = NextResponse.redirect(new URL("/", req.url), 303);
  res.cookies.set(TOEGANG_COOKIE, maakToken()!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TOEGANG_MAX_AGE,
  });
  return res;
}

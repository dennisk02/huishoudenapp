import { NextResponse, type NextRequest } from "next/server";
import { TOEGANG_COOKIE, tokenGeldig } from "@/lib/toegang";

const OPEN_PADEN = ["/inloggen", "/api/inloggen"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (OPEN_PADEN.includes(pathname)) return NextResponse.next();

  if (tokenGeldig(request.cookies.get(TOEGANG_COOKIE)?.value)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Niet ingelogd" }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/inloggen", request.url));
}

export const config = {
  matcher: [
    // Alles behalve Next-bestanden en openbare bestanden (iconen, manifest, service worker).
    "/((?!_next/static|_next/image|favicon\\.ico|manifest\\.json|sw\\.js|.*\\.(?:png|svg)$).*)",
  ],
};

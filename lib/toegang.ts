import { createHmac, timingSafeEqual } from "node:crypto";

// Eén gedeelde gezinscode (APP_TOEGANGSCODE) beschermt de hele app.
// Na inloggen staat er een cookie met een HMAC van de code; wijzig je de code,
// dan zijn alle bestaande cookies meteen ongeldig.

export const TOEGANG_COOKIE = "huishoud_toegang";
export const TOEGANG_MAX_AGE = 60 * 60 * 24 * 365; // een jaar

function code(): string | null {
  const c = process.env.APP_TOEGANGSCODE?.trim();
  return c ? c : null;
}

export function toegangIngesteld(): boolean {
  return code() !== null;
}

function gelijk(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function maakToken(): string | null {
  const c = code();
  if (!c) return null;
  return createHmac("sha256", c).update("huishoud-toegang-v1").digest("hex");
}

export function codeKlopt(invoer: string): boolean {
  const c = code();
  if (!c) return false;
  return gelijk(invoer.trim(), c);
}

export function tokenGeldig(token: string | undefined): boolean {
  const verwacht = maakToken();
  if (!verwacht || !token) return false;
  return gelijk(token, verwacht);
}

import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "er_admin_session";
const SECRET = process.env.ADMIN_SESSION_SECRET || "er-regenerative-arch-021003-secret";

export function getExpectedAdminCode(): string {
  return process.env.ADMIN_ACCESS_CODE || "021003";
}

export function signSessionToken(): string {
  const payload = "authenticated";
  const sig = crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const expected = signSessionToken();
  if (token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

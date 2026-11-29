import { SignJWT, jwtVerify } from "jose";
const secret = () => new TextEncoder().encode(process.env.JWT_SECRET || "");
export const COOKIE = "admin_token";
export async function signToken(email: string) {
  return new SignJWT({ email }).setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d").sign(secret());
}
export async function verifyToken(token?: string) {
  if (!token) return null;
  try { return (await jwtVerify(token, secret())).payload; } catch { return null; }
}

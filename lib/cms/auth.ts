import crypto from "node:crypto"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { getCmsSiteId } from "@/lib/cms/site"

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7

function getCookieName(): string {
  return `cms_admin_session_${getCmsSiteId()}`
}

export interface AdminSession {
  username: string
  exp: number
}

export function getConfiguredAdminUsername(): string {
  return (
    process.env.CMS_ADMIN_USERNAME?.trim() ||
    process.env.CMS_ADMIN_EMAIL?.trim() ||
    ""
  )
}

export function isAuthConfigured(): boolean {
  return Boolean(
    getConfiguredAdminUsername() && process.env.CMS_ADMIN_PASSWORD?.trim()
  )
}

function getSigningSecret(): string {
  return (
    process.env.CMS_AUTH_SECRET?.trim() ||
    process.env.CMS_ADMIN_PASSWORD?.trim() ||
    "fallback-dev-cms-signing-key"
  )
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest()
  const hashB = crypto.createHash("sha256").update(b).digest()
  return crypto.timingSafeEqual(hashA, hashB)
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const expectedUsername = getConfiguredAdminUsername()
  const expectedPassword = process.env.CMS_ADMIN_PASSWORD?.trim()
  if (!expectedUsername || !expectedPassword) return false

  return (
    timingSafeStringEqual(
      username.trim().toLowerCase(),
      expectedUsername.toLowerCase()
    ) && timingSafeStringEqual(password, expectedPassword)
  )
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("base64url")
}

export function createAdminSessionToken(username: string): string {
  const payload: AdminSession = {
    username,
    exp: Date.now() + SESSION_TTL_MS,
  }
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  )
  const signature = signPayload(encoded)
  return `${encoded}.${signature}`
}

export function verifyAdminSessionToken(
  token?: string | null
): AdminSession | null {
  if (!token || !token.includes(".")) return null
  const [encoded, signature] = token.split(".")
  if (!encoded || !signature) return null

  const expectedSig = signPayload(encoded)
  if (!timingSafeStringEqual(signature, expectedSig)) return null

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as { username?: string; email?: string; exp?: number }
    const identity = parsed?.username || parsed?.email
    if (!identity || typeof parsed.exp !== "number") return null
    if (Date.now() > parsed.exp) return null
    return { username: identity, exp: parsed.exp }
  } catch {
    return null
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isAuthConfigured()) return null
  const store = await cookies()
  const token = store.get(getCookieName())?.value
  return verifyAdminSessionToken(token)
}

export async function setAdminSessionCookie(username: string) {
  const store = await cookies()
  const token = createAdminSessionToken(username)
  store.set(getCookieName(), token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_TTL_MS / 1000,
  })
}

export async function clearAdminSessionCookie() {
  const store = await cookies()
  store.delete(getCookieName())
}

export async function requireAdminApi(): Promise<
  | { session: AdminSession; errorResponse: null }
  | { session: null; errorResponse: NextResponse }
> {
  const session = await getAdminSession()
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized. Please sign in to CMS admin." },
        { status: 401 }
      ),
    }
  }
  return { session, errorResponse: null }
}

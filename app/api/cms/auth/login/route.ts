import { NextResponse } from "next/server"

import {
  isAuthConfigured,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/cms/auth"

export async function POST(request: Request) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "CMS_ADMIN_USERNAME and CMS_ADMIN_PASSWORD are not set in environment variables.",
      },
      { status: 503 }
    )
  }

  try {
    const body = (await request.json()) as {
      username?: string
      email?: string
      password?: string
    }
    const username = (body.username ?? body.email ?? "").trim()
    const password = body.password ?? ""

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      )
    }

    await setAdminSessionCookie(username)
    return NextResponse.json({ ok: true, username, email: username })
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 })
  }
}

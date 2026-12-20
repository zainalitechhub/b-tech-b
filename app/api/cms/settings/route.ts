import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { isDatabaseConfigured, saveCmsSettings } from "@/lib/cms/db"
import type { CmsSiteSettings } from "@/lib/cms/types"

export async function PUT(request: Request) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    )
  }

  try {
    const body = (await request.json()) as CmsSiteSettings
    const saved = await saveCmsSettings(body)
    return NextResponse.json({ ok: true, settings: saved })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update settings." },
      { status: 500 }
    )
  }
}

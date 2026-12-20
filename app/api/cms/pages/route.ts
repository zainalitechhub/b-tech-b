import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { isDatabaseConfigured, saveCmsPage } from "@/lib/cms/db"
import type { CmsPageConfig } from "@/lib/cms/types"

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
    const body = (await request.json()) as CmsPageConfig
    if (!body?.slug) {
      return NextResponse.json({ error: "Page slug is required." }, { status: 400 })
    }
    const saved = await saveCmsPage(body)
    return NextResponse.json({ ok: true, page: saved })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update page." },
      { status: 500 }
    )
  }
}

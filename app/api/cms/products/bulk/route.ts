import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { bulkUpsertCmsProducts, isDatabaseConfigured } from "@/lib/cms/db"
import type { CmsProductRecord } from "@/lib/cms/types"

export async function POST(request: Request) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    )
  }

  try {
    const body = (await request.json()) as {
      items?: CmsProductRecord[]
      mode?: "upsert" | "skip-existing"
    }

    const items = Array.isArray(body.items) ? body.items : []
    if (items.length === 0) {
      return NextResponse.json(
        { error: "No product items in chunk payload." },
        { status: 400 }
      )
    }
    if (items.length > 50) {
      return NextResponse.json(
        { error: "Chunk size exceeds 50 items per batch." },
        { status: 400 }
      )
    }

    const result = await bulkUpsertCmsProducts(
      items,
      body.mode === "skip-existing" ? "skip-existing" : "upsert"
    )
    return NextResponse.json({ ok: true, ...result })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Bulk import chunk failed." },
      { status: 500 }
    )
  }
}

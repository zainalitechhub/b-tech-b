import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import {
  getCmsSnapshot,
  isDatabaseConfigured,
  upsertCmsProduct,
} from "@/lib/cms/db"
import type { CmsProductRecord } from "@/lib/cms/types"

export async function GET() {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  const snapshot = await getCmsSnapshot()
  return NextResponse.json({ products: snapshot.products })
}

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
    const body = (await request.json()) as CmsProductRecord
    if (!body?.sku?.trim() || !body?.name?.trim()) {
      return NextResponse.json(
        { error: "SKU and product name are required." },
        { status: 400 }
      )
    }

    const record: CmsProductRecord = {
      ...body,
      id:
        body.id?.trim() ||
        `${body.sku.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`,
      sku: body.sku.trim(),
      name: body.name.trim(),
      visible: body.visible ?? true,
      sortOrder: Number(body.sortOrder ?? 0),
    }
    const saved = await upsertCmsProduct(record)
    return NextResponse.json({ ok: true, product: saved })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save product." },
      { status: 500 }
    )
  }
}

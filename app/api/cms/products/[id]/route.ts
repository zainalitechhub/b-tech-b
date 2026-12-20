import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import {
  deleteCmsProduct,
  isDatabaseConfigured,
  upsertCmsProduct,
} from "@/lib/cms/db"
import type { CmsProductRecord } from "@/lib/cms/types"

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    )
  }

  try {
    const { id } = await context.params
    const productId = decodeURIComponent(id)
    const body = (await request.json()) as CmsProductRecord
    const saved = await upsertCmsProduct({
      ...body,
      id: productId,
    })
    return NextResponse.json({ ok: true, product: saved })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update product." },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    )
  }

  try {
    const { id } = await context.params
    const productId = decodeURIComponent(id)
    const removed = await deleteCmsProduct(productId)
    return NextResponse.json({ ok: true, removed })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete product." },
      { status: 500 }
    )
  }
}

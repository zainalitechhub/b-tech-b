import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { isDatabaseConfigured, saveCmsSection } from "@/lib/cms/db"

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
    const sectionId = decodeURIComponent(id)
    const body = (await request.json()) as {
      visible?: boolean
      data?: Record<string, unknown>
      resetToDefault?: boolean
    }
    const saved = await saveCmsSection({
      id: sectionId,
      visible: body.visible,
      data: body.data,
      resetToDefault: body.resetToDefault,
    })
    return NextResponse.json({ ok: true, section: saved })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update section." },
      { status: 500 }
    )
  }
}

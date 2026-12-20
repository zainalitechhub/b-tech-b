import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { deleteCmsEnquiry, updateCmsEnquiryStatus } from "@/lib/cms/db"
import type { EnquiryStatus } from "@/lib/cms/types"

const validStatuses = new Set<EnquiryStatus>([
  "new",
  "reviewed",
  "quoted",
  "archived",
])

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  const { id } = await context.params
  try {
    const body = (await request.json()) as { status?: string }
    const status = body.status as EnquiryStatus
    if (!validStatuses.has(status)) {
      return NextResponse.json({ error: "Invalid lead status." }, { status: 400 })
    }
    const ok = await updateCmsEnquiryStatus(id, status)
    if (!ok) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 })
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update lead." },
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

  const { id } = await context.params
  try {
    const ok = await deleteCmsEnquiry(id)
    if (!ok) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 })
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete lead." },
      { status: 500 }
    )
  }
}

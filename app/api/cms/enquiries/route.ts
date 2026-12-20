import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { createCmsEnquiry, listCmsEnquiries } from "@/lib/cms/db"
import type { EnquiryStatus } from "@/lib/cms/types"

export async function GET(request: Request) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get("page") || "1")
    const pageSize = Number(searchParams.get("pageSize") || "10")
    const status = (searchParams.get("status") || "all") as
      | EnquiryStatus
      | "all"
    const search = searchParams.get("q") || ""

    const result = await listCmsEnquiries({
      page,
      pageSize,
      status,
      search,
    })
    return NextResponse.json(result)
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load leads & enquiries.",
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      referenceCode?: string
      source?: string
      customerName?: string
      companyName?: string
      email?: string
      phone?: string
      subject?: string
      summaryText?: string
      payload?: Record<string, unknown>
    }

    const customerName = String(body.customerName ?? "").trim()
    const email = String(body.email ?? "").trim()
    const summaryText = String(body.summaryText ?? "").trim()

    if (!customerName || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid contact name and business email are required." },
        { status: 400 }
      )
    }

    const referenceCode =
      String(body.referenceCode ?? "").trim() ||
      `ENQ-${Math.floor(1000 + Math.random() * 9000)}`

    const result = await createCmsEnquiry({
      referenceCode,
      source: body.source ?? "web-form",
      customerName,
      companyName: String(body.companyName ?? "").trim(),
      email,
      phone: String(body.phone ?? "").trim(),
      subject: String(body.subject ?? "").trim(),
      summaryText: summaryText || `Enquiry from ${customerName} (${email})`,
      payload: body.payload ?? {},
    })

    return NextResponse.json({ ok: true, ...result })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit enquiry." },
      { status: 500 }
    )
  }
}

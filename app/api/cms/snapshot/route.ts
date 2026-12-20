import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import { getAdminCmsSnapshot } from "@/lib/cms/db"

export async function GET() {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  const snapshot = await getAdminCmsSnapshot()
  return NextResponse.json(snapshot)
}

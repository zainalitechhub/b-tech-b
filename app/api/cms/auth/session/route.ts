import { NextResponse } from "next/server"

import { getAdminSession, isAuthConfigured } from "@/lib/cms/auth"
import { isCloudinaryConfigured } from "@/lib/cms/cloudinary"
import { isDatabaseConfigured } from "@/lib/cms/db"

export async function GET() {
  const session = await getAdminSession()
  return NextResponse.json({
    authenticated: Boolean(session),
    username: session?.username ?? null,
    status: {
      dbConnected: isDatabaseConfigured(),
      cloudinaryConfigured: isCloudinaryConfigured(),
      authConfigured: isAuthConfigured(),
    },
  })
}

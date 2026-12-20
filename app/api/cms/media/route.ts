import { NextResponse } from "next/server"

import { requireAdminApi } from "@/lib/cms/auth"
import {
  destroyCloudinaryUrl,
  isCloudinaryConfigured,
  uploadBufferToCloudinary,
} from "@/lib/cms/cloudinary"

const MAX_FILE_BYTES = 10 * 1024 * 1024 // 10 MB

export async function POST(request: Request) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error: "Media storage credentials are not configured.",
      },
      { status: 503 }
    )
  }

  try {
    const formData = await request.formData()
    const file = formData.get("file")
    const folderRaw = String(formData.get("folder") ?? "general")
    const previousUrl = String(formData.get("previousUrl") ?? "").trim()

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Image file is required." },
        { status: 400 }
      )
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files are supported." },
        { status: 400 }
      )
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 10 MB limit." },
        { status: 400 }
      )
    }

    const safeFolder = folderRaw.replace(/[^a-zA-Z0-9_-]/g, "") || "general"
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const uploaded = await uploadBufferToCloudinary(buffer, safeFolder)

    let deletedPrevious = false
    if (previousUrl && previousUrl !== uploaded.url) {
      deletedPrevious = await destroyCloudinaryUrl(previousUrl)
    }

    return NextResponse.json({
      ok: true,
      url: uploaded.url,
      publicId: uploaded.publicId,
      deletedPrevious,
    })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Image upload failed." },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi()
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await request.json()) as { url?: string }
    if (!body?.url) {
      return NextResponse.json({ error: "Image URL is required." }, { status: 400 })
    }
    const deleted = await destroyCloudinaryUrl(body.url)
    return NextResponse.json({ ok: true, deleted })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Media deletion failed." },
      { status: 500 }
    )
  }
}

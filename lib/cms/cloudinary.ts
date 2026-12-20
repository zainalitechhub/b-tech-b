import { v2 as cloudinary } from "cloudinary"

import { getCmsSiteId } from "@/lib/cms/site"

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  )
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true,
  })
}

export function getBaseCloudinaryFolder(): string {
  const siteId = getCmsSiteId()
  const raw = process.env.CLOUDINARY_FOLDER?.trim().replace(/^\/+|\/+$/g, "")
  if (!raw) return `polly-sites/${siteId}`
  if (raw.endsWith(`/${siteId}`) || raw === siteId) return raw
  return `${raw}/${siteId}`
}

export function isCloudinaryUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return parsed.hostname === "res.cloudinary.com"
  } catch {
    return false
  }
}

export function extractCloudinaryPublicId(url: string): string | null {
  if (!isCloudinaryUrl(url)) return null
  try {
    const parsed = new URL(url)
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim()
    const marker = "/image/upload/"
    const idx = parsed.pathname.indexOf(marker)
    if (idx === -1) return null

    if (cloudName && !parsed.pathname.startsWith(`/${cloudName}/`)) {
      return null
    }

    let rest = parsed.pathname.slice(idx + marker.length)
    const versionMatch = rest.match(/(?:^|\/)v\d+\/(.+)$/)
    if (versionMatch?.[1]) {
      rest = versionMatch[1]
    }
    const dotIdx = rest.lastIndexOf(".")
    if (dotIdx !== -1) {
      rest = rest.slice(0, dotIdx)
    }
    return decodeURIComponent(rest) || null
  } catch {
    return null
  }
}

export async function uploadBufferToCloudinary(
  buffer: Buffer,
  subFolder: string
): Promise<{ url: string; publicId: string }> {
  if (!isCloudinaryConfigured()) {
    throw new Error("Media storage environment variables are not configured.")
  }
  configureCloudinary()

  const folder = `${getBaseCloudinaryFolder()}/${subFolder}`.replace(/\/+/g, "/")

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        overwrite: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Media upload failed."))
          return
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        })
      }
    )
    stream.end(buffer)
  })
}

export async function destroyCloudinaryUrl(
  url?: string | null
): Promise<boolean> {
  if (!url || !isCloudinaryConfigured()) return false
  const publicId = extractCloudinaryPublicId(url)
  if (!publicId) return false

  configureCloudinary()
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" })
    return true
  } catch {
    return false
  }
}

export function collectCloudinaryUrlsDeep(value: unknown): string[] {
  const urls = new Set<string>()

  function walk(node: unknown) {
    if (typeof node === "string") {
      if (isCloudinaryUrl(node)) {
        urls.add(node)
      }
      return
    }
    if (Array.isArray(node)) {
      for (const item of node) walk(item)
      return
    }
    if (node && typeof node === "object") {
      for (const v of Object.values(node)) walk(v)
    }
  }

  walk(value)
  return Array.from(urls)
}

export async function cleanupRemovedCloudinaryUrls(
  previousState: unknown,
  nextState: unknown
): Promise<number> {
  const prevUrls = collectCloudinaryUrlsDeep(previousState)
  if (prevUrls.length === 0) return 0

  const nextSet = new Set(collectCloudinaryUrlsDeep(nextState))
  const removed = prevUrls.filter((u) => !nextSet.has(u))
  if (removed.length === 0) return 0

  let deleted = 0
  await Promise.all(
    removed.map(async (url) => {
      const ok = await destroyCloudinaryUrl(url)
      if (ok) deleted += 1
    })
  )
  return deleted
}

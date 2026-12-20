"use client"

import * as React from "react"
import {
  ImageIcon,
  Loader2Icon,
  RotateCcwIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface MediaPickerFieldProps {
  label: string
  value: string
  folder: string
  defaultValue?: string
  cloudinaryConfigured: boolean
  onChange: (nextUrl: string) => void
  helperText?: string
}

export function MediaPickerField({
  label,
  value,
  folder,
  defaultValue,
  cloudinaryConfigured,
  onChange,
  helperText,
}: MediaPickerFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    setError(null)
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", folder)
      if (value) {
        formData.append("previousUrl", value)
      }

      const res = await fetch("/api/cms/media", {
        method: "POST",
        body: formData,
      })
      const payload = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !payload.url) {
        throw new Error(payload.error || "Upload failed")
      }
      onChange(payload.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2.5 rounded-xl border bg-muted/25 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <Label className="text-xs font-semibold tracking-wide text-foreground uppercase">
          {label}
        </Label>
        <div className="flex items-center gap-1.5">
          {defaultValue && value !== defaultValue && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => onChange(defaultValue)}
            >
              <RotateCcwIcon className="size-3" />
              Default
            </Button>
          )}
          {value && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              className="text-destructive hover:text-destructive"
              onClick={() => onChange("")}
            >
              <Trash2Icon className="size-3" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-background">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="size-6 text-muted-foreground/50" />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileSelect}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={uploading || !cloudinaryConfigured}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? (
                <Loader2Icon className="size-3.5 animate-spin" />
              ) : (
                <UploadIcon className="size-3.5" />
              )}
              {uploading ? "Uploading..." : "Upload Image"}
            </Button>
            {!cloudinaryConfigured && (
              <span className="text-[11px] text-amber-700 dark:text-amber-400">
                Configure media storage credentials to upload files directly.
              </span>
            )}
          </div>

          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste /images/... or https:// image URL"
            className="h-8 font-mono text-xs"
          />
          {helperText && (
            <p className="text-[11px] text-muted-foreground">{helperText}</p>
          )}
          {error && <p className="text-xs font-medium text-destructive">{error}</p>}
        </div>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import { Loader2Icon, SaveIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { CmsPageConfig } from "@/lib/cms/types"

interface PageMetaDrawerProps {
  page: CmsPageConfig | null
  open: boolean
  dbConnected: boolean
  onOpenChange: (open: boolean) => void
  onSaved: (updated: CmsPageConfig) => void
}

export function PageMetaDrawer({
  page,
  open,
  dbConnected,
  onOpenChange,
  onSaved,
}: PageMetaDrawerProps) {
  const [draft, setDraft] = React.useState<CmsPageConfig | null>(
    page ? { ...page } : null
  )
  const [prevPage, setPrevPage] = React.useState(page)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  if (page !== prevPage) {
    setPrevPage(page)
    setDraft(page ? { ...page } : null)
    setError(null)
  }

  if (!draft) return null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!draft) return
    setSaving(true)
    setError(null)

    try {
      const res = await fetch("/api/cms/pages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      })
      const payload = (await res.json()) as {
        page?: CmsPageConfig
        error?: string
      }
      if (!res.ok || !payload.page) {
        throw new Error(payload.error || "Failed to save page settings")
      }
      onSaved(payload.page)
      onOpenChange(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[95vw] gap-0 p-0 sm:max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="flex h-full flex-col">
          <SheetHeader className="border-b px-6 py-4">
            <Badge variant="outline" className="w-fit font-mono text-xs">
              {draft.slug}
            </Badge>
            <SheetTitle>Page Navigation & SEO Settings</SheetTitle>
            <SheetDescription>
              Hide/show this entire route across menus and direct links, or rename
              its navigation label.
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-5">
            {draft.slug !== "/" && (
              <div className="flex items-center justify-between rounded-xl border bg-muted/35 px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium">Page Visible Publicly</p>
                  <p className="text-xs text-muted-foreground">
                    Hiding removes this link from header, mobile drawer & footer.
                  </p>
                </div>
                <Switch
                  checked={draft.visible}
                  onCheckedChange={(v) => setDraft({ ...draft, visible: v })}
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <Label>Header & Footer Navigation Label</Label>
              <Input
                value={draft.navLabel}
                onChange={(e) => setDraft({ ...draft, navLabel: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label>SEO Browser Title</Label>
              <Input
                value={draft.metaTitle}
                onChange={(e) => setDraft({ ...draft, metaTitle: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label>SEO Meta Description</Label>
              <Textarea
                rows={4}
                value={draft.metaDescription}
                onChange={(e) =>
                  setDraft({ ...draft, metaDescription: e.target.value })
                }
              />
            </div>
          </div>

          <SheetFooter className="border-t bg-muted/20 px-6 py-4">
            {error && (
              <p className="mb-2 w-full text-xs font-medium text-destructive">
                {error}
              </p>
            )}
            <div className="flex w-full justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!dbConnected || saving}>
                {saving ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : (
                  <SaveIcon className="size-4" />
                )}
                Save Page
              </Button>
            </div>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}

"use client"

import * as React from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  Loader2Icon,
  PlusIcon,
  RotateCcwIcon,
  SaveIcon,
  Trash2Icon,
} from "lucide-react"

import { MediaPickerField } from "@/components/admin/media-picker-field"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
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
import type { CmsSectionRecord } from "@/lib/cms/types"

interface SectionEditorDrawerProps {
  section: CmsSectionRecord | null
  open: boolean
  cloudinaryConfigured: boolean
  dbConnected: boolean
  onOpenChange: (open: boolean) => void
  onSaved: (updated: CmsSectionRecord) => void
}

function formatFieldLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_.-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function isImageKey(key: string): boolean {
  const lower = key.toLowerCase()
  return (
    lower === "image" ||
    lower.endsWith("image") ||
    lower.endsWith("imageurl") ||
    lower === "logo" ||
    lower.endsWith("logourl")
  )
}

function isMultilineValue(key: string, val: string): boolean {
  const lower = key.toLowerCase()
  return (
    lower.includes("description") ||
    lower.includes("summary") ||
    lower.includes("body") ||
    lower.includes("answer") ||
    lower.includes("note") ||
    lower.includes("detail") ||
    lower.includes("subtitle") ||
    val.length > 75
  )
}

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function SectionEditorDrawer({
  section,
  open,
  cloudinaryConfigured,
  dbConnected,
  onOpenChange,
  onSaved,
}: SectionEditorDrawerProps) {
  const [visible, setVisible] = React.useState(section?.visible ?? true)
  const [draft, setDraft] = React.useState<Record<string, unknown>>(() =>
    section ? cloneJson(section.data) : {}
  )
  const [prevSection, setPrevSection] = React.useState(section)
  const [saving, setSaving] = React.useState(false)
  const [resetting, setResetting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  if (section !== prevSection) {
    setPrevSection(section)
    if (section) {
      setVisible(section.visible)
      setDraft(cloneJson(section.data))
      setError(null)
    }
  }

  if (!section) return null

  function updateRootField(key: string, nextVal: unknown) {
    setDraft((prev) => ({ ...prev, [key]: nextVal }))
  }

  async function handleSave() {
    if (!section) return
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(
        `/api/cms/sections/${encodeURIComponent(section.id)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visible, data: draft }),
        }
      )
      const payload = (await res.json()) as {
        section?: CmsSectionRecord
        error?: string
      }
      if (!res.ok || !payload.section) {
        throw new Error(payload.error || "Failed to save section")
      }
      onSaved(payload.section)
      onOpenChange(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  async function handleResetDefault() {
    if (!section) return
    setResetting(true)
    setError(null)
    try {
      const res = await fetch(
        `/api/cms/sections/${encodeURIComponent(section.id)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resetToDefault: true }),
        }
      )
      const payload = (await res.json()) as {
        section?: CmsSectionRecord
        error?: string
      }
      if (!res.ok || !payload.section) {
        throw new Error(payload.error || "Failed to reset section")
      }
      setDraft(cloneJson(payload.section.data))
      setVisible(payload.section.visible)
      onSaved(payload.section)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset failed")
    } finally {
      setResetting(false)
    }
  }

  const primitiveEntries = Object.entries(draft).filter(
    ([, v]) => typeof v === "string" || typeof v === "number" || typeof v === "boolean"
  )
  const arrayEntries = Object.entries(draft).filter(([, v]) => Array.isArray(v))

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[96vw] gap-0 p-0 sm:max-w-4xl lg:max-w-5xl"
      >
        <SheetHeader className="border-b px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <Badge variant="outline" className="font-mono text-[11px]">
              {section.pageSlug}
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              {section.id}
            </Badge>
          </div>
          <SheetTitle className="text-lg">{section.title}</SheetTitle>
          <SheetDescription>{section.description}</SheetDescription>

          <div className="mt-2 flex items-center justify-between rounded-xl border bg-muted/40 px-3.5 py-2.5">
            <div>
              <p className="text-sm font-medium text-foreground">
                Show Section on Live Website
              </p>
              <p className="text-xs text-muted-foreground">
                Turn off to completely hide this section without deleting content.
              </p>
            </div>
            <Switch checked={visible} onCheckedChange={setVisible} />
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-6 pb-8">
            {primitiveEntries.length > 0 && (
              <div className="flex flex-col gap-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Copy, Headlines, Media & Buttons
                </p>
                {primitiveEntries.map(([key, value]) => {
                  if (typeof value === "boolean") {
                    return (
                      <div
                        key={key}
                        className="flex items-center justify-between rounded-lg border px-3 py-2.5"
                      >
                        <Label className="text-sm">{formatFieldLabel(key)}</Label>
                        <Switch
                          checked={value}
                          onCheckedChange={(checked) =>
                            updateRootField(key, checked)
                          }
                        />
                      </div>
                    )
                  }

                  const strVal = String(value ?? "")
                  if (isImageKey(key)) {
                    return (
                      <MediaPickerField
                        key={key}
                        label={formatFieldLabel(key)}
                        value={strVal}
                        folder="sections"
                        cloudinaryConfigured={cloudinaryConfigured}
                        onChange={(nextUrl) => updateRootField(key, nextUrl)}
                      />
                    )
                  }

                  return (
                    <div key={key} className="flex flex-col gap-1.5">
                      <Label className="text-xs font-medium text-muted-foreground">
                        {formatFieldLabel(key)}
                      </Label>
                      {isMultilineValue(key, strVal) ? (
                        <Textarea
                          rows={3}
                          value={strVal}
                          onChange={(e) => updateRootField(key, e.target.value)}
                        />
                      ) : (
                        <Input
                          value={strVal}
                          onChange={(e) => updateRootField(key, e.target.value)}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {arrayEntries.map(([arrayKey, rawArr]) => {
              const items = rawArr as unknown[]
              return (
                <div key={arrayKey} className="flex flex-col gap-3">
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        {formatFieldLabel(arrayKey)} ({items.length})
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Add, reorder, edit, or delete individual cards & list items.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const sample = items[0]
                        if (typeof sample === "string") {
                          updateRootField(arrayKey, [...items, "New item"])
                          return
                        }
                        if (sample && typeof sample === "object") {
                          const template: Record<string, unknown> = {}
                          for (const [k, v] of Object.entries(
                            sample as Record<string, unknown>
                          )) {
                            if (k === "id") {
                              template[k] = `item-${Date.now().toString(36)}`
                            } else if (Array.isArray(v)) {
                              template[k] = []
                            } else if (typeof v === "boolean") {
                              template[k] = true
                            } else {
                              template[k] = ""
                            }
                          }
                          updateRootField(arrayKey, [...items, template])
                        }
                      }}
                    >
                      <PlusIcon className="size-3.5" />
                      Add Item
                    </Button>
                  </div>

                  <div className="flex flex-col gap-3">
                    {items.map((item, idx) => {
                      if (typeof item === "string") {
                        return (
                          <div key={idx} className="flex items-center gap-2">
                            <Input
                              value={item}
                              onChange={(e) => {
                                const copy = [...items]
                                copy[idx] = e.target.value
                                updateRootField(arrayKey, copy)
                              }}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => {
                                const copy = items.filter((_, i) => i !== idx)
                                updateRootField(arrayKey, copy)
                              }}
                            >
                              <Trash2Icon className="size-4 text-destructive" />
                            </Button>
                          </div>
                        )
                      }

                      if (!item || typeof item !== "object") return null
                      const obj = item as Record<string, unknown>

                      return (
                        <div
                          key={idx}
                          className="flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-xs"
                        >
                          <div className="flex items-center justify-between gap-2 border-b pb-2">
                            <span className="font-mono text-xs font-semibold text-primary">
                              #{idx + 1}{" "}
                              {String(
                                obj.title || obj.label || obj.zone || obj.question || ""
                              ).slice(0, 42)}
                            </span>
                            <div className="flex items-center gap-1">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                disabled={idx === 0}
                                onClick={() => {
                                  const copy = [...items]
                                  ;[copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]]
                                  updateRootField(arrayKey, copy)
                                }}
                              >
                                <ArrowUpIcon className="size-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                disabled={idx === items.length - 1}
                                onClick={() => {
                                  const copy = [...items]
                                  ;[copy[idx], copy[idx + 1]] = [copy[idx + 1], copy[idx]]
                                  updateRootField(arrayKey, copy)
                                }}
                              >
                                <ArrowDownIcon className="size-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => {
                                  const copy = items.filter((_, i) => i !== idx)
                                  updateRootField(arrayKey, copy)
                                }}
                              >
                                <Trash2Icon className="size-3.5 text-destructive" />
                              </Button>
                            </div>
                          </div>

                          <div className="flex flex-col gap-3">
                            {Object.entries(obj).map(([subKey, subVal]) => {
                              if (subKey === "id" && typeof subVal === "string") {
                                return null
                              }
                              if (Array.isArray(subVal)) {
                                const subStrings = subVal.map(String)
                                return (
                                  <div
                                    key={subKey}
                                    className="flex flex-col gap-1.5 rounded-lg bg-muted/35 p-2.5"
                                  >
                                    <div className="flex items-center justify-between">
                                      <Label className="text-[11px] font-semibold uppercase text-muted-foreground">
                                        {formatFieldLabel(subKey)}
                                      </Label>
                                      <Button
                                        type="button"
                                        variant="ghost"
                                        size="xs"
                                        onClick={() => {
                                          const copy = [...items]
                                          copy[idx] = {
                                            ...obj,
                                            [subKey]: [...subStrings, ""],
                                          }
                                          updateRootField(arrayKey, copy)
                                        }}
                                      >
                                        <PlusIcon className="size-3" />
                                        Line
                                      </Button>
                                    </div>
                                    {subStrings.map((sVal, sIdx) => (
                                      <div
                                        key={sIdx}
                                        className="flex items-center gap-1.5"
                                      >
                                        <Input
                                          className="h-8 text-xs"
                                          value={sVal}
                                          onChange={(e) => {
                                            const nextList = [...subStrings]
                                            nextList[sIdx] = e.target.value
                                            const copy = [...items]
                                            copy[idx] = {
                                              ...obj,
                                              [subKey]: nextList,
                                            }
                                            updateRootField(arrayKey, copy)
                                          }}
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon-xs"
                                          onClick={() => {
                                            const nextList = subStrings.filter(
                                              (_, i) => i !== sIdx
                                            )
                                            const copy = [...items]
                                            copy[idx] = {
                                              ...obj,
                                              [subKey]: nextList,
                                            }
                                            updateRootField(arrayKey, copy)
                                          }}
                                        >
                                          <Trash2Icon className="size-3 text-destructive" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                )
                              }

                              const subStr = String(subVal ?? "")
                              if (isImageKey(subKey)) {
                                return (
                                  <MediaPickerField
                                    key={subKey}
                                    label={formatFieldLabel(subKey)}
                                    value={subStr}
                                    folder="sections"
                                    cloudinaryConfigured={cloudinaryConfigured}
                                    onChange={(nextUrl) => {
                                      const copy = [...items]
                                      copy[idx] = { ...obj, [subKey]: nextUrl }
                                      updateRootField(arrayKey, copy)
                                    }}
                                  />
                                )
                              }

                              return (
                                <div key={subKey} className="flex flex-col gap-1">
                                  <Label className="text-[11px] font-medium text-muted-foreground">
                                    {formatFieldLabel(subKey)}
                                  </Label>
                                  {isMultilineValue(subKey, subStr) ? (
                                    <Textarea
                                      rows={2}
                                      className="text-sm"
                                      value={subStr}
                                      onChange={(e) => {
                                        const copy = [...items]
                                        copy[idx] = {
                                          ...obj,
                                          [subKey]: e.target.value,
                                        }
                                        updateRootField(arrayKey, copy)
                                      }}
                                    />
                                  ) : (
                                    <Input
                                      className="h-9 text-sm"
                                      value={subStr}
                                      onChange={(e) => {
                                        const copy = [...items]
                                        copy[idx] = {
                                          ...obj,
                                          [subKey]: e.target.value,
                                        }
                                        updateRootField(arrayKey, copy)
                                      }}
                                    />
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>

        <SheetFooter className="border-t bg-muted/20 px-6 py-4">
          {error && (
            <p className="mb-2 w-full text-xs font-medium text-destructive">
              {error}
            </p>
          )}
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!dbConnected || resetting || saving}
              onClick={handleResetDefault}
            >
              {resetting ? (
                <Loader2Icon className="size-3.5 animate-spin" />
              ) : (
                <RotateCcwIcon className="size-3.5" />
              )}
              Reset to Default
            </Button>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={!dbConnected || saving}
                onClick={handleSave}
              >
                {saving ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : (
                  <SaveIcon className="size-4" />
                )}
                Save & Publish Section
              </Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

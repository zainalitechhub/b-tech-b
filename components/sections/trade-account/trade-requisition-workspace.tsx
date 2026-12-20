"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import {
  Building2Icon,
  CheckCircle2Icon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PrinterIcon,
  RotateCcwIcon,
  SendIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

const DEPARTMENT_OPTIONS = [
  {
    id: "hardware-fixings",
    label: "Hardware, Fasteners & Tooling (SIC 47520)",
  },
  {
    id: "paints-coatings",
    label: "Trade Paints, Coatings & Decorating (SIC 47520)",
  },
  {
    id: "glazing-glass",
    label: "Glazing Hardware, Sealants & Flat Glass (SIC 47520)",
  },
  {
    id: "wholesale-bulk",
    label: "Mixed Non-Specialised Wholesale & Site PPE (SIC 46900)",
  },
] as const

const FULFILMENT_ITEMS = [
  { label: "Cannock Yard Collection (Walsall Road WS11 0HP)", value: "yard-collection" },
  { label: "UK Palletised Road Delivery", value: "uk-pallet-delivery" },
  { label: "Recurring Weekly / Monthly Trade Account", value: "recurring-account" },
]

const VOLUME_ITEMS = [
  { label: "Boxed Trade Cartons / Outers (MOQ)", value: "cartons" },
  { label: "Half-Pallet Mixed Allocation", value: "half-pallet" },
  { label: "Single or Multi-Pallet Wholesale Load", value: "full-pallets" },
]

interface RequisitionFormState {
  departments: string[]
  fulfilment: string
  volumeScale: string
  stockSchedule: string
  companyName: string
  contactName: string
  email: string
  phone: string
  postcode: string
}

type FormErrors = Partial<
  Record<
    "departments" | "companyName" | "contactName" | "email" | "postcode",
    string
  >
>

const VALID_DEPTS = new Set<string>(DEPARTMENT_OPTIONS.map((d) => d.id))

function createTradeRefCode(): string {
  return `BT-${Math.floor(1000 + Math.random() * 9000)}`
}

export function TradeRequisitionWorkspace({
  settings,
}: {
  settings?: CmsSiteSettings
}) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const addressFull = settings?.address.full ?? siteConfig.address.full
  const contactEmail = settings?.contact.email ?? siteConfig.contact.email
  const searchParams = useSearchParams()

  const deptParam = searchParams.get("department")
  const notesParam = searchParams.get("notes") ?? ""

  const initialDepartments =
    deptParam && VALID_DEPTS.has(deptParam)
      ? [deptParam]
      : ["hardware-fixings"]

  const [form, setForm] = React.useState<RequisitionFormState>({
    departments: initialDepartments,
    fulfilment: "uk-pallet-delivery",
    volumeScale: "cartons",
    stockSchedule: notesParam,
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    postcode: "",
  })

  const [errors, setErrors] = React.useState<FormErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null)
  const [savedToDb, setSavedToDb] = React.useState(false)
  const [copied, setCopied] = React.useState(false)

  const hasPrefill = Boolean(deptParam || notesParam)

  function updateField<K extends keyof RequisitionFormState>(
    key: K,
    value: RequisitionFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function toggleDepartment(id: string) {
    setForm((prev) => {
      const exists = prev.departments.includes(id)
      const next = exists
        ? prev.departments.filter((d) => d !== id)
        : [...prev.departments, id]
      return { ...prev, departments: next }
    })
    setErrors((prev) => ({ ...prev, departments: undefined }))
  }

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (form.departments.length === 0) {
      next.departments = "Select at least one wholesale division."
    }
    if (!form.companyName.trim()) {
      next.companyName = "Please enter your company or trading name."
    }
    if (!form.contactName.trim()) {
      next.contactName = "Please enter a buyer contact name."
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      next.email = "Please enter a valid business email address."
    }
    if (!form.postcode.trim()) {
      next.postcode = "Please enter your delivery or business postcode."
    }
    return next
  }

  const deptLabels = form.departments.map(
    (id) => DEPARTMENT_OPTIONS.find((d) => d.id === id)?.label ?? id
  )
  const fulfilmentLabel =
    FULFILMENT_ITEMS.find((f) => f.value === form.fulfilment)?.label ??
    form.fulfilment
  const volumeLabel =
    VOLUME_ITEMS.find((v) => v.value === form.volumeScale)?.label ??
    form.volumeScale

  function buildBriefText(refCode: string): string {
    return [
      `Trade Requisition Reference: ${refCode}`,
      `Supplier: ${companyName} (Co. No. ${companyNumber})`,
      `Yard: ${addressFull}`,
      `--------------------------------------------------`,
      `Buyer Company: ${form.companyName} (${form.contactName})`,
      `Business Email: ${form.email}${form.phone ? ` | Tel: ${form.phone}` : ""}`,
      `Delivery / Site Postcode: ${form.postcode.toUpperCase()}`,
      `Selected Divisions: ${deptLabels.join("; ")}`,
      `Fulfilment Preference: ${fulfilmentLabel}`,
      `Order Scale: ${volumeLabel}`,
      `Requested SKUs & Quantities:\n${form.stockSchedule.trim() || "General trade price list requested across selected divisions."}`,
    ].join("\n")
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const refCode = createTradeRefCode()
    const summaryText = buildBriefText(refCode)

    setSubmitting(true)
    try {
      const res = await fetch("/api/cms/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode: refCode,
          source: "trade-account-requisition",
          customerName: form.contactName,
          companyName: form.companyName,
          email: form.email,
          phone: form.phone,
          subject: `Trade Requisition (${form.postcode.toUpperCase()})`,
          summaryText,
          payload: {
            departments: form.departments,
            fulfilment: form.fulfilment,
            volumeScale: form.volumeScale,
            postcode: form.postcode.toUpperCase(),
          },
        }),
      })
      if (res.ok) {
        const data = (await res.json()) as { savedToDb?: boolean }
        setSavedToDb(Boolean(data.savedToDb))
      } else {
        setSavedToDb(false)
      }
    } catch {
      setSavedToDb(false)
    } finally {
      setSubmitting(false)
      setSubmittedRef(refCode)
    }
  }

  async function handleCopy() {
    if (!submittedRef) return
    try {
      await navigator.clipboard.writeText(buildBriefText(submittedRef))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Main Form / Confirmation View */}
        <div className="lg:col-span-8">
          {submittedRef ? (
            <Card className="border-terracotta/30 shadow-md">
              <CardHeader className="border-b pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="terracotta" className="font-mono text-[11px]">
                    REQUISITION BRIEF READY
                  </Badge>
                  <span className="font-mono text-xs font-semibold text-terracotta">
                    Ref: {submittedRef}
                  </span>
                </div>
                <CardTitle className="pt-2 text-2xl">
                  Trade Requisition Compiled
                </CardTitle>
                <CardDescription>
                  Copy or print your wholesale stock specification below for{" "}
                  {companyName}.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-5 pt-6">
                <Alert>
                  <CheckCircle2Icon className="text-terracotta" />
                  <AlertTitle>
                    {form.companyName} ({form.postcode.toUpperCase()})
                  </AlertTitle>
                  <AlertDescription>
                    Registered Trade Yard: {addressFull}.
                    {savedToDb
                      ? " Logged securely into the trade desk portal for review."
                      : ""}
                  </AlertDescription>
                </Alert>

                <pre className="rounded-xl border bg-stone-surface/50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                  {buildBriefText(submittedRef)}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  {contactEmail && (
                    <Button
                      variant="terracotta"
                      size="lg"
                      render={
                        <a
                          href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Trade Requisition ${submittedRef} — ${form.companyName}`)}&body=${encodeURIComponent(buildBriefText(submittedRef))}`}
                        />
                      }
                      nativeButton={false}
                    >
                      <MailIcon data-icon="inline-start" />
                      Open in Email App
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant={contactEmail ? "outline" : "terracotta"}
                    size="lg"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <CheckIcon data-icon="inline-start" />
                        Copied Brief
                      </>
                    ) : (
                      <>
                        <CopyIcon data-icon="inline-start" />
                        Copy Trade Brief
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => window.print()}
                  >
                    <PrinterIcon data-icon="inline-start" />
                    Print
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    onClick={() => setSubmittedRef(null)}
                  >
                    <RotateCcwIcon data-icon="inline-start" />
                    Edit Schedule
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-xs">
              <CardHeader className="border-b pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    B2B ACCOUNT &amp; QUOTE FORM
                  </Badge>
                  {hasPrefill && (
                    <Badge variant="terracotta" className="font-mono text-[10px]">
                      Pre-Filled From Selection
                    </Badge>
                  )}
                </div>
                <CardTitle className="pt-1 text-2xl">
                  Request Bulk Pricing or Open a Cannock Trade Account
                </CardTitle>
                <CardDescription>
                  Select the divisions and approximate stock schedule your site,
                  workshop, or hardware counter requires.
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
                  {/* Section 1: Wholesale Divisions */}
                  <FieldSet>
                    <FieldLegend>1. Wholesale Divisions Needed *</FieldLegend>
                    <FieldGroup>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {DEPARTMENT_OPTIONS.map((dept) => {
                          const checked = form.departments.includes(dept.id)
                          return (
                            <label
                              key={dept.id}
                              htmlFor={`dept-${dept.id}`}
                              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-xs transition-colors ${
                                checked
                                  ? "border-terracotta bg-terracotta/5"
                                  : "bg-card hover:border-terracotta/40"
                              }`}
                            >
                              <Checkbox
                                id={`dept-${dept.id}`}
                                checked={checked}
                                onCheckedChange={() => toggleDepartment(dept.id)}
                                className="mt-0.5"
                              />
                              <span className="font-medium leading-snug text-foreground">
                                {dept.label}
                              </span>
                            </label>
                          )
                        })}
                      </div>
                      {errors.departments && (
                        <FieldError>{errors.departments}</FieldError>
                      )}
                    </FieldGroup>
                  </FieldSet>

                  <Separator />

                  {/* Section 2: Fulfilment & Stock List */}
                  <FieldSet>
                    <FieldLegend>2. Fulfilment &amp; Stock Requirements</FieldLegend>
                    <FieldGroup>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field>
                          <FieldLabel htmlFor="req-fulfilment">
                            Collection or Delivery Preference
                          </FieldLabel>
                          <Select
                            items={FULFILMENT_ITEMS}
                            value={form.fulfilment}
                            onValueChange={(val) =>
                              updateField(
                                "fulfilment",
                                val ?? "uk-pallet-delivery"
                              )
                            }
                          >
                            <SelectTrigger id="req-fulfilment" className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                {FULFILMENT_ITEMS.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="req-volume">
                            Estimated Order Tier
                          </FieldLabel>
                          <Select
                            items={VOLUME_ITEMS}
                            value={form.volumeScale}
                            onValueChange={(val) =>
                              updateField("volumeScale", val ?? "cartons")
                            }
                          >
                            <SelectTrigger id="req-volume" className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                {VOLUME_ITEMS.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </Field>
                      </div>

                      <Field>
                        <FieldLabel htmlFor="req-schedule">
                          SKUs, Paint Quantities, Fixings &amp; Glazing Notes
                        </FieldLabel>
                        <Textarea
                          id="req-schedule"
                          rows={4}
                          value={form.stockSchedule}
                          onChange={(e) =>
                            updateField("stockSchedule", e.target.value)
                          }
                          placeholder="List SKU codes, paint litigation/colour requirements, screw box sizes, or mixed pallet targets..."
                        />
                        <FieldDescription>
                          Any lines added from the Trade Catalogue appear here
                          automatically.
                        </FieldDescription>
                      </Field>
                    </FieldGroup>
                  </FieldSet>

                  <Separator />

                  {/* Section 3: Business Details */}
                  <FieldSet>
                    <FieldLegend>3. Commercial Buyer Contact Details</FieldLegend>
                    <FieldGroup>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field data-invalid={!!errors.companyName || undefined}>
                          <FieldLabel htmlFor="req-company">
                            Company / Trading Name *
                          </FieldLabel>
                          <Input
                            id="req-company"
                            placeholder="e.g. Midlands Contractors Ltd"
                            value={form.companyName}
                            aria-invalid={!!errors.companyName || undefined}
                            onChange={(e) =>
                              updateField("companyName", e.target.value)
                            }
                          />
                          {errors.companyName && (
                            <FieldError>{errors.companyName}</FieldError>
                          )}
                        </Field>

                        <Field data-invalid={!!errors.contactName || undefined}>
                          <FieldLabel htmlFor="req-contact">
                            Buyer Name *
                          </FieldLabel>
                          <Input
                            id="req-contact"
                            placeholder="Full name"
                            value={form.contactName}
                            aria-invalid={!!errors.contactName || undefined}
                            onChange={(e) =>
                              updateField("contactName", e.target.value)
                            }
                          />
                          {errors.contactName && (
                            <FieldError>{errors.contactName}</FieldError>
                          )}
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <Field data-invalid={!!errors.email || undefined}>
                          <FieldLabel htmlFor="req-email">
                            Business Email *
                          </FieldLabel>
                          <Input
                            id="req-email"
                            type="email"
                            placeholder="purchasing@company.co.uk"
                            value={form.email}
                            aria-invalid={!!errors.email || undefined}
                            onChange={(e) => updateField("email", e.target.value)}
                          />
                          {errors.email && (
                            <FieldError>{errors.email}</FieldError>
                          )}
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="req-phone">
                            Telephone (Optional)
                          </FieldLabel>
                          <Input
                            id="req-phone"
                            type="tel"
                            placeholder="+44 ..."
                            value={form.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                          />
                        </Field>

                        <Field data-invalid={!!errors.postcode || undefined}>
                          <FieldLabel htmlFor="req-postcode">
                            Postcode *
                          </FieldLabel>
                          <Input
                            id="req-postcode"
                            placeholder="e.g. WS11 0HP"
                            value={form.postcode}
                            aria-invalid={!!errors.postcode || undefined}
                            onChange={(e) =>
                              updateField("postcode", e.target.value)
                            }
                          />
                          {errors.postcode && (
                            <FieldError>{errors.postcode}</FieldError>
                          )}
                        </Field>
                      </div>
                    </FieldGroup>
                  </FieldSet>

                  <Button
                    type="submit"
                    variant="terracotta"
                    size="xl"
                    disabled={submitting}
                    className="w-full sm:w-fit"
                  >
                    {submitting
                      ? "Logging Trade Requisition..."
                      : "Submit Trade Requisition Brief"}
                    <SendIcon data-icon="inline-end" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Sticky Summary & Yard Verification Card */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
          <Card className="border-terracotta/25 shadow-xs">
            <CardHeader className="border-b pb-4">
              <span className="font-mono text-[11px] font-semibold text-terracotta uppercase">
                LIVE SPECIFICATION
              </span>
              <CardTitle className="pt-1 text-xl">Requisition Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pt-4 text-xs">
              <div>
                <span className="font-mono text-[10px] text-muted-foreground uppercase">
                  Selected Divisions ({form.departments.length})
                </span>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {deptLabels.map((lbl) => (
                    <li key={lbl}>
                      <Badge variant="secondary" className="text-[11px]">
                        {lbl.split(" (")[0]}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 border-t pt-3">
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Fulfilment</span>
                  <span className="text-right font-semibold text-foreground">
                    {fulfilmentLabel.split(" (")[0]}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Volume Tier</span>
                  <span className="text-right font-semibold text-foreground">
                    {volumeLabel.split(" (")[0]}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-iron-deep text-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-white">
                Cannock Wholesale Trade Yard
              </CardTitle>
              <CardDescription className="text-white/70">
                Registered England &amp; Wales Supplier
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-xs text-white/85">
              <p className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
                <span>{addressFull}</span>
              </p>
              <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2Icon className="size-3.5 text-terracotta" />
                  Co. No. {companyNumber}
                </span>
                <span>SIC 46900 · 47520</span>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </section>
  )
}

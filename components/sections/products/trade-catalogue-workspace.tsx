"use client"

import * as React from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardListIcon,
  LayoutGridIcon,
  MinusIcon,
  PackageIcon,
  PlusIcon,
  SearchIcon,
  TableIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  btechCategoryTabs,
  btechProducts,
  type BTechCategory,
  type BTechProduct,
} from "@/data/products-data"
import { cn } from "@/lib/utils"

type AvailabilityFilter = "all" | "In Stock" | "Pallet Lot" | "Order to Spec"
type SortMode = "default" | "moq-asc" | "sku-asc"
type ViewMode = "grid" | "sheet"

interface RequisitionItem {
  product: BTechProduct
  qty: number
}

const VALID_CATEGORIES = new Set<string>([
  "all",
  "hardware-fixings",
  "paints-coatings",
  "glazing-glass",
  "wholesale-bulk",
])

const AVAILABILITY_ITEMS = [
  { label: "All Availability", value: "all" },
  { label: "In Stock", value: "In Stock" },
  { label: "Pallet Lot", value: "Pallet Lot" },
  { label: "Order to Spec", value: "Order to Spec" },
]

const SORT_ITEMS = [
  { label: "Featured Order", value: "default" },
  { label: "Lowest MOQ First", value: "moq-asc" },
  { label: "SKU Code (A–Z)", value: "sku-asc" },
]

interface TradeCatalogueWorkspaceProps {
  products?: BTechProduct[]
  data?: Record<string, unknown>
}

export function TradeCatalogueWorkspace({
  products = btechProducts,
  data,
}: TradeCatalogueWorkspaceProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const emptyMessage = String(
    data?.emptyMessage ||
      "Clear your search filter or submit a custom wholesale sourcing request on the Trade Account desk."
  )

  const initialCatParam = searchParams.get("category") ?? "all"
  const initialQueryParam = searchParams.get("q") ?? ""

  const [category, setCategory] = React.useState<"all" | BTechCategory>(
    VALID_CATEGORIES.has(initialCatParam)
      ? (initialCatParam as "all" | BTechCategory)
      : "all"
  )
  const [search, setSearch] = React.useState(initialQueryParam)
  const [availability, setAvailability] =
    React.useState<AvailabilityFilter>("all")
  const [sortBy, setSortBy] = React.useState<SortMode>("default")
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid")
  const [page, setPage] = React.useState(1)
  const [tray, setTray] = React.useState<RequisitionItem[]>([])

  const currentQuery = `${initialCatParam}|${initialQueryParam}`
  const [prevQuery, setPrevQuery] = React.useState(currentQuery)
  if (currentQuery !== prevQuery) {
    setPrevQuery(currentQuery)
    if (VALID_CATEGORIES.has(initialCatParam)) {
      setCategory(initialCatParam as "all" | BTechCategory)
    }
    if (initialQueryParam) {
      setSearch(initialQueryParam)
    }
    setPage(1)
  }

  const pageSize = viewMode === "grid" ? 6 : 8

  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { all: products.length }
    for (const p of products) {
      counts[p.category] = (counts[p.category] ?? 0) + 1
    }
    return counts
  }, [products])

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = products.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (availability !== "all" && item.availability !== availability) {
        return false
      }
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.packFormat.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      )
    })

    if (sortBy === "moq-asc") {
      return [...list].sort((a, b) => a.moqUnits - b.moqUnits)
    }
    if (sortBy === "sku-asc") {
      return [...list].sort((a, b) => a.sku.localeCompare(b.sku))
    }
    return list
  }, [availability, category, products, search, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = React.useMemo(() => {
    const start = (safePage - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, pageSize, safePage])

  function addToTray(product: BTechProduct) {
    setTray((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, qty: i.qty + product.moqUnits }
            : i
        )
      }
      return [...prev, { product, qty: product.moqUnits }]
    })
  }

  function updateTrayQty(id: string, delta: number) {
    setTray((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    )
  }

  function removeFromTray(id: string) {
    setTray((prev) => prev.filter((i) => i.product.id !== id))
  }

  function handleSendTrayToQuote() {
    const summaryLines = tray.map(
      (i) => `${i.product.sku} — ${i.product.name} (Qty: ${i.qty} cases/tubs)`
    )
    const params = new URLSearchParams()
    if (category !== "all") params.set("department", category)
    if (summaryLines.length > 0) params.set("notes", summaryLines.join("; "))
    router.push(`/trade-account?${params.toString()}`)
  }

  return (
    <section className="section-pad-sm bg-background">
      <div className="site-container flex flex-col gap-6">
        {/* Architectural Horizontal Division Switcher Rail */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {btechCategoryTabs.map((tab) => {
            const active = category === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id)
                  setPage(1)
                }}
                className={cn(
                  "flex flex-col justify-between gap-2 rounded-xl border p-4 text-left transition-all",
                  active
                    ? "border-terracotta bg-iron-deep text-white shadow-sm"
                    : "bg-card hover:border-terracotta/50"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-[10px] font-semibold tracking-wider uppercase",
                      active ? "text-terracotta" : "text-muted-foreground"
                    )}
                  >
                    {tab.sic}
                  </span>
                  <Badge
                    variant={active ? "terracotta" : "secondary"}
                    className="h-5 px-1.5 font-mono text-[10px]"
                  >
                    {categoryCounts[tab.id] ?? 0}
                  </Badge>
                </div>
                <span className="font-heading text-sm font-semibold leading-snug">
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Architectural Command Bar: Search + Availability + Sort + View Mode */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search SKU (e.g. BT-PNT-101), product name, pack format..."
              className="h-10 pr-9 pl-9 text-sm"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearch("")
                  setPage(1)
                }}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <XIcon className="size-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              items={AVAILABILITY_ITEMS}
              value={availability}
              onValueChange={(val) => {
                setAvailability((val as AvailabilityFilter) || "all")
                setPage(1)
              }}
            >
              <SelectTrigger className="h-10 w-40 text-xs">
                <SelectValue placeholder="Stock Status" />
              </SelectTrigger>
              <SelectContent>
                {AVAILABILITY_ITEMS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              items={SORT_ITEMS}
              value={sortBy}
              onValueChange={(val) => setSortBy((val as SortMode) || "default")}
            >
              <SelectTrigger className="h-10 w-40 text-xs">
                <SelectValue placeholder="Sort Order" />
              </SelectTrigger>
              <SelectContent>
                {SORT_ITEMS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Grid vs Order Sheet Toggle */}
            <div className="flex items-center rounded-lg border bg-muted/40 p-1">
              <button
                type="button"
                onClick={() => {
                  setViewMode("grid")
                  setPage(1)
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  viewMode === "grid"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutGridIcon className="size-3.5" />
                Spec Cards
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("sheet")
                  setPage(1)
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  viewMode === "sheet"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <TableIcon className="size-3.5" />
                Order Sheet
              </button>
            </div>
          </div>
        </div>

        {/* Main Workspace Split: Catalogue Grid/Sheet + Active Requisition Tray */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-8 xl:col-span-9">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Showing{" "}
                <strong className="text-foreground">{filtered.length}</strong>{" "}
                trade stock lines
                {category !== "all" ? ` in ${category.replace("-", " ")}` : ""}
              </span>
              <span className="font-mono">
                Page {safePage} of {totalPages}
              </span>
            </div>

            {paginated.length === 0 ? (
              <Card className="p-10 text-center">
                <PackageIcon className="mx-auto size-10 text-muted-foreground/50" />
                <p className="mt-3 font-heading text-lg font-semibold">
                  No matching stock lines found
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {emptyMessage}
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCategory("all")
                      setSearch("")
                      setAvailability("all")
                      setPage(1)
                    }}
                  >
                    Reset Filters
                  </Button>
                </div>
              </Card>
            ) : viewMode === "grid" ? (
              <div className="grid gap-5 md:grid-cols-2">
                {paginated.map((item) => {
                  const inTray = tray.find((t) => t.product.id === item.id)
                  return (
                    <Card
                      key={item.id}
                      className="flex flex-col overflow-hidden transition-shadow hover:shadow-md"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b bg-muted">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 35vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                          <Badge
                            variant="default"
                            className="bg-iron-deep/85 font-mono text-[10px] text-white backdrop-blur-xs"
                          >
                            {item.sku}
                          </Badge>
                          <Badge
                            variant={
                              item.availability === "In Stock"
                                ? "terracotta"
                                : "secondary"
                            }
                            className="font-mono text-[10px]"
                          >
                            {item.availability}
                          </Badge>
                        </div>
                      </div>

                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground uppercase">
                          <span>{item.categoryLabel}</span>
                          <span>{item.sicCode}</span>
                        </div>
                        <CardTitle className="text-lg leading-snug">
                          {item.name}
                        </CardTitle>
                        <CardDescription className="text-xs leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="mt-auto flex flex-col gap-4 pt-0">
                        <div className="grid grid-cols-2 gap-2.5 rounded-lg border bg-stone-surface/45 p-3 text-xs">
                          <div>
                            <span className="block font-mono text-[10px] text-muted-foreground uppercase">
                              Pack Spec
                            </span>
                            <span className="font-medium text-foreground">
                              {item.packFormat}
                            </span>
                          </div>
                          <div>
                            <span className="block font-mono text-[10px] text-muted-foreground uppercase">
                              Min Order / Pallet
                            </span>
                            <span className="font-mono font-semibold text-foreground">
                              MOQ {item.moqUnits} · {item.palletTier}
                            </span>
                          </div>
                        </div>

                        <ul className="space-y-1 text-xs text-muted-foreground">
                          {item.specs.slice(0, 2).map((spec) => (
                            <li key={spec} className="flex items-start gap-1.5">
                              <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-terracotta" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>

                        <Button
                          type="button"
                          variant={inTray ? "secondary" : "default"}
                          className="w-full"
                          onClick={() => addToTray(item)}
                        >
                          {inTray ? (
                            <>
                              <CheckIcon className="size-4 text-terracotta" />
                              In Requisition ({inTray.qty}) · Add +{item.moqUnits}
                            </>
                          ) : (
                            <>
                              <PlusIcon className="size-4" />
                              Add {item.moqUnits} Min to Requisition
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>SKU</TableHead>
                      <TableHead>Product Line</TableHead>
                      <TableHead>Pack Format</TableHead>
                      <TableHead>MOQ</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Add</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginated.map((item) => {
                      const inTray = tray.find((t) => t.product.id === item.id)
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="font-mono text-xs font-semibold">
                            {item.sku}
                          </TableCell>
                          <TableCell>
                            <p className="font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {item.categoryLabel} · {item.palletTier}
                            </p>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {item.packFormat}
                          </TableCell>
                          <TableCell className="font-mono text-xs font-semibold">
                            {item.moqUnits}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px]">
                              {item.availability}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              type="button"
                              size="xs"
                              variant={inTray ? "secondary" : "terracotta"}
                              onClick={() => addToTray(item)}
                            >
                              <PlusIcon className="size-3" />
                              {inTray ? `(${inTray.qty})` : "Add"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Pagination Footer */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <span className="text-xs text-muted-foreground">
                  Page {safePage} of {totalPages}
                </span>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    <ChevronLeftIcon className="size-4" />
                    Prev
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (num) => (
                      <Button
                        key={num}
                        variant={num === safePage ? "terracotta" : "outline"}
                        size="sm"
                        className="w-9 font-mono"
                        onClick={() => setPage(num)}
                      >
                        {num}
                      </Button>
                    )
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                    <ChevronRightIcon className="size-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Trade Requisition Tray */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4 xl:col-span-3">
            <Card className="border-terracotta/30 shadow-sm">
              <CardHeader className="border-b pb-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta uppercase">
                    <ClipboardListIcon className="size-4" />
                    Trade Requisition Tray
                  </span>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {tray.length} SKUs
                  </Badge>
                </div>
                <CardDescription className="text-xs">
                  Add case/tub lines below and push directly into the Trade
                  Account requisition form.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-3 pt-4">
                {tray.length === 0 ? (
                  <p className="rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground">
                    Your trade list is empty. Click &ldquo;Add Min to
                    Requisition&rdquo; on any item to compile a stock enquiry.
                  </p>
                ) : (
                  <div className="flex max-h-80 flex-col gap-2.5 overflow-y-auto pr-1">
                    {tray.map((entry) => (
                      <div
                        key={entry.product.id}
                        className="flex flex-col gap-2 rounded-lg border bg-stone-surface/40 p-2.5 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] font-semibold text-terracotta">
                              {entry.product.sku}
                            </span>
                            <p className="line-clamp-1 font-medium text-foreground">
                              {entry.product.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromTray(entry.product.id)}
                            className="text-muted-foreground hover:text-destructive"
                            aria-label={`Remove ${entry.product.sku}`}
                          >
                            <Trash2Icon className="size-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-muted-foreground">
                            Qty (cases/tubs):
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateTrayQty(entry.product.id, -1)}
                              className="flex size-6 items-center justify-center rounded border bg-card hover:bg-muted"
                            >
                              <MinusIcon className="size-3" />
                            </button>
                            <span className="w-7 text-center font-mono font-semibold">
                              {entry.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateTrayQty(entry.product.id, 1)}
                              className="flex size-6 items-center justify-center rounded border bg-card hover:bg-muted"
                            >
                              <PlusIcon className="size-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <Button
                  type="button"
                  variant="terracotta"
                  size="lg"
                  disabled={tray.length === 0}
                  onClick={handleSendTrayToQuote}
                  className="mt-1 w-full"
                >
                  Load Into Trade Quote
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  )
}

import { depotMetrics, type DepotMetric } from "@/data/home-data"

interface DepotMetricsBandProps {
  data?: Record<string, unknown>
}

export function DepotMetricsBand({ data }: DepotMetricsBandProps) {
  const items: DepotMetric[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as DepotMetric[])
      : depotMetrics

  return (
    <section className="border-b border-white/10 bg-iron-deep text-white">
      <div className="site-container grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {items.map((metric) => (
          <div
            key={metric.code + metric.label}
            className="flex flex-col gap-1.5 px-4 py-6 first:pl-0 last:pr-0 sm:px-6"
          >
            <span className="font-mono text-[11px] font-medium tracking-wider text-terracotta uppercase">
              {metric.code}
            </span>
            <p className="font-heading text-2xl font-bold tracking-tight text-white">
              {metric.value}
            </p>
            <p className="text-xs text-white/75">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

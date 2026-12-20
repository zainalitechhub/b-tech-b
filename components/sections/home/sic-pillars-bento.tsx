import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { sicPillarCards, type SicPillarCard } from "@/data/home-data"

interface SicPillarsBentoProps {
  data?: Record<string, unknown>
}

export function SicPillarsBento({ data }: SicPillarsBentoProps) {
  const eyebrow = String(data?.eyebrow || "Core Commercial Classifications")
  const headline = String(
    data?.headline ||
      "Three Specialist Wholesale Streams Operating From One Cannock Base."
  )
  const description = String(
    data?.description ||
      "Structured around our official UK SIC activities — covering heavy trade hardware, paints and glazing alongside flexible non-specialised wholesale distribution."
  )
  const cards: SicPillarCard[] =
    Array.isArray(data?.cards) && data.cards.length > 0
      ? (data.cards as SicPillarCard[])
      : sicPillarCards

  return (
    <section className="section-pad border-b bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <span className="type-eyebrow text-terracotta">{eyebrow}</span>
            <h2 className="type-h2 text-foreground">{headline}</h2>
          </div>
          <p className="type-body max-w-md text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="flex flex-col overflow-hidden border bg-card transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b bg-muted">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <Badge
                  variant="terracotta"
                  className="absolute top-3.5 left-3.5 font-mono text-[10px]"
                >
                  {card.sicCode}
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="type-h3">{card.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {card.subtitle}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 pt-0">
                <ul className="flex flex-col gap-2 border-t pt-4">
                  {card.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-foreground/85"
                    >
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="border-t bg-stone-surface/40 py-3.5">
                <Button
                  variant="ghost"
                  className="w-full justify-between px-1 font-semibold hover:bg-transparent hover:text-terracotta"
                  render={<Link href={card.ctaHref} />}
                  nativeButton={false}
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRightIcon className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

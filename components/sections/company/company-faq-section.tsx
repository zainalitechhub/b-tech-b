import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { companyFaqs, type TradeFaqItem } from "@/data/company-data"

interface CompanyFaqSectionProps {
  data?: Record<string, unknown>
}

export function CompanyFaqSection({ data }: CompanyFaqSectionProps) {
  const eyebrow = String(data?.eyebrow || "TRADE BUYER QUESTIONS")
  const headline = String(
    data?.headline || "Answers on MOQs, Yard Collections & Mixed Pallets."
  )
  const faqs: TradeFaqItem[] =
    Array.isArray(data?.faqs) && data.faqs.length > 0
      ? (data.faqs as TradeFaqItem[])
      : companyFaqs

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid gap-10 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <span className="type-eyebrow text-terracotta">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
          <p className="type-body text-muted-foreground">
            Practical answers for builders, decorating firms, glazing fitters,
            and independent UK hardware resellers ordering from Cannock.
          </p>
        </div>

        <div className="lg:col-span-7">
          <Accordion className="rounded-2xl border bg-card px-6 py-2 shadow-xs">
            {faqs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

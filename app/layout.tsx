import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google"
import type { Metadata } from "next"

import { SiteChrome } from "@/components/layout/site-chrome"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { getCmsSnapshot } from "@/lib/cms/db"
import { buildThemeCssOverrides } from "@/lib/cms/theme"
import { cn } from "@/lib/utils"

import "./globals.css"

export const revalidate = 3600

const fontSans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const fontHeading = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
})

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getCmsSnapshot()
  const customFavicon = settings.branding.faviconUrl?.trim()
  return {
    title: {
      default: `${settings.name} | Hardware, Paints, Glazing & UK Trade Wholesale`,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    keywords: [
      "UK Hardware Wholesale",
      "Paints and Coatings Wholesale",
      "Glazing Supplies Staffordshire",
      "Cannock Trade Depot",
      "Non-specialised Wholesale UK",
      settings.name,
    ],
    ...(customFavicon
      ? {
          icons: {
            icon: [{ url: customFavicon }],
            apple: [{ url: customFavicon }],
          },
        }
      : {}),
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { settings, pages } = await getCmsSnapshot()

  const visiblePages = pages
    .filter((p) => p.visible)
    .map((p) => ({ label: p.navLabel, href: p.slug }))

  const addressLabel = `${settings.address.street}, ${settings.address.city} ${settings.address.postcode}`
  const themeCss = buildThemeCssOverrides(settings.branding)
  const defaultThemeMode = settings.branding.defaultThemeMode || "light"

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontSans.variable,
        fontHeading.variable,
        fontMono.variable
      )}
    >
      <head>
        {themeCss ? (
          <style
            id="cms-theme-overrides"
            dangerouslySetInnerHTML={{ __html: themeCss }}
          />
        ) : null}
      </head>
      <body className="flex min-h-svh flex-col bg-background text-foreground selection:bg-terracotta/25 selection:text-foreground">
        <ThemeProvider defaultTheme={defaultThemeMode}>
          <SiteChrome
            header={
              <SiteHeader
                companyName={settings.name}
                shortName={settings.shortName}
                addressLabel={addressLabel}
                companyNumber={settings.companyNumber}
                sicCode={settings.sicCode}
                hoursLabel={settings.contact.hours}
                ctaLabel={settings.branding.headerCtaLabel}
                ctaHref={settings.branding.headerCtaHref}
                logoLightUrl={settings.branding.logoLightUrl}
                logoDarkUrl={settings.branding.logoDarkUrl}
                visiblePages={visiblePages}
              />
            }
            footer={
              <SiteFooter
                companyName={settings.name}
                shortName={settings.shortName}
                companyNumber={settings.companyNumber}
                sicCode={settings.sicCode}
                addressFull={settings.address.full}
                phone={settings.contact.phone}
                email={settings.contact.email}
                hours={settings.contact.hours}
                footerStatement={settings.branding.footerStatement}
                ctaLabel={settings.branding.footerCtaLabel}
                ctaHref={settings.branding.footerCtaHref}
                copyrightNote={settings.branding.copyrightNote}
                logoLightUrl={settings.branding.logoLightUrl}
                logoDarkUrl={settings.branding.logoDarkUrl}
                visiblePages={visiblePages}
                extraLinksTitle={settings.footerLinksTitle}
                extraLinks={settings.footerLinks}
                socials={settings.socials}
              />
            }
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}

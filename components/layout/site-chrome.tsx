"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

interface SiteChromeProps {
  header: React.ReactNode
  footer: React.ReactNode
  children: React.ReactNode
}

export function SiteChrome({ header, footer, children }: SiteChromeProps) {
  const pathname = usePathname()
  const isAdmin = pathname === "/admin" || pathname?.startsWith("/admin/")

  if (isAdmin) {
    return <div className="min-h-svh flex-1">{children}</div>
  }

  return (
    <>
      {header}
      <div className="flex-1">{children}</div>
      {footer}
    </>
  )
}

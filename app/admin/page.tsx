import type { Metadata } from "next"

import { CmsAdminShell } from "@/components/admin/cms-admin-shell"
import { getAdminSession } from "@/lib/cms/auth"
import { getAdminCmsSnapshot, listCmsEnquiries } from "@/lib/cms/db"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "CMS Studio",
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const [session, snapshot] = await Promise.all([
    getAdminSession(),
    getAdminCmsSnapshot(),
  ])
  const initialEnquiriesPage = session
    ? await listCmsEnquiries({ page: 1, pageSize: 10 })
    : undefined

  return (
    <CmsAdminShell
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.username ?? null}
      initialSnapshot={snapshot}
      initialEnquiriesPage={initialEnquiriesPage}
    />
  )
}

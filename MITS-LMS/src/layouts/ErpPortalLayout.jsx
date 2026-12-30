import { ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminTopbar from '../components/admin/AdminTopbar'

/**
 * Shared university ERP shell for IoT Department role portals.
 */
function ErpPortalLayout({
  navItems,
  portalLabel,
  roleBadgeLabel = 'ADMIN',
  roleIcon = ShieldCheck,
  footerTag = 'MITS IoT Department ERP',
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  const currentNav =
    navItems.find((item) => pathname.startsWith(item.path)) ?? navItems[0]

  return (
    <div className="flex min-h-screen bg-background text-text">
      <AdminSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
        portalLabel={portalLabel}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar
          title={currentNav.label}
          subtitle={currentNav.subtitle}
          onOpenSidebar={() => setMobileOpen(true)}
          roleBadgeLabel={roleBadgeLabel}
          RoleIcon={roleIcon}
        />

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>

        <footer className="border-t border-border bg-surface px-6 py-3 text-xs text-muted">
          <div className="flex flex-col items-center justify-between gap-1 sm:flex-row">
            <span>Madhav Institute of Technology & Science, Gwalior.</span>
            <span>{footerTag} · Department of Internet of Things</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default ErpPortalLayout

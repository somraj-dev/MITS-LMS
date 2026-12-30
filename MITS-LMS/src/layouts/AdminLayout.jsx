import { ShieldCheck } from 'lucide-react'
import { adminNavItems } from '../data/adminNavigation'
import ErpPortalLayout from './ErpPortalLayout'

/**
 * Classic university ERP layout for Admin IoT Department routes.
 */
function AdminLayout() {
  return (
    <ErpPortalLayout
      navItems={adminNavItems}
      portalLabel="IoT Dept · Admin ERP"
      roleBadgeLabel="ADMIN"
      roleIcon={ShieldCheck}
      footerTag="MITS Laboratory Management System · Admin ERP (Demo)"
    />
  )
}

export default AdminLayout

import { UserRound } from 'lucide-react'
import { studentNavItems } from '../data/adminNavigation'
import ErpPortalLayout from './ErpPortalLayout'

/**
 * Classic university ERP layout for Student IoT Department routes.
 */
function StudentLayout() {
  return (
    <ErpPortalLayout
      navItems={studentNavItems}
      portalLabel="IoT Dept · Student Portal"
      roleBadgeLabel="STUDENT"
      roleIcon={UserRound}
      footerTag="MITS Laboratory Management System · Student Portal (Demo)"
    />
  )
}

export default StudentLayout

import { GraduationCap } from 'lucide-react'
import { facultyNavItems } from '../data/adminNavigation'
import ErpPortalLayout from './ErpPortalLayout'

/**
 * Classic university ERP layout for Faculty IoT Department routes.
 */
function FacultyLayout() {
  return (
    <ErpPortalLayout
      navItems={facultyNavItems}
      portalLabel="IoT Dept · Faculty ERP"
      roleBadgeLabel="FACULTY"
      roleIcon={GraduationCap}
      footerTag="MITS Laboratory Management System · Faculty Portal (Demo)"
    />
  )
}

export default FacultyLayout

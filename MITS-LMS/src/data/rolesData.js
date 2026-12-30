import { GraduationCap, ShieldCheck, UserRound } from 'lucide-react'

/**
 * Available user roles and login configuration for MITS-LMS.
 */
export const rolesData = [
  {
    id: 'admin',
    label: 'ADMIN',
    subtitle: 'System & Department Administration',
    description:
      'Manage laboratories, inventory records, user access, and institute-wide analytics.',
    icon: ShieldCheck,
    loginPath: '/login/admin',
    dashboardPath: '/admin/dashboard',
    identifierLabel: 'Admin ID',
    identifierPlaceholder: 'e.g. ADMIN01',
  },
  {
    id: 'faculty',
    label: 'FACULTY',
    subtitle: 'Lab Coordinators & Instructors',
    description:
      'Approve student issue requests, oversee lab sessions, and publish learning resources.',
    icon: GraduationCap,
    loginPath: '/login/faculty',
    dashboardPath: '/faculty/dashboard',
    identifierLabel: 'Faculty ID',
    identifierPlaceholder: 'e.g. FAC101',
  },
  {
    id: 'student',
    label: 'STUDENT',
    subtitle: 'Undergraduate & Postgraduate Learners',
    description:
      'Explore lab components, submit borrowing requests, and access experiment manuals.',
    icon: UserRound,
    loginPath: '/login/student',
    dashboardPath: '/student/dashboard',
    identifierLabel: 'Enrollment Number',
    identifierPlaceholder: 'e.g. 0901CS231001',
  },
]

export function getRoleConfig(roleId) {
  return rolesData.find((role) => role.id === roleId) ?? null
}

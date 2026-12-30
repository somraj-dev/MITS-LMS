import {
  BarChart3,
  BookOpen,
  ClipboardList,
  Cpu,
  FlaskConical,
  Package,
} from 'lucide-react'

/**
 * Core platform capabilities displayed on the MITS-LMS landing page.
 */
export const featuresData = [
  {
    id: 'laboratory-management',
    title: 'Laboratory Management',
    description:
      'Organize department laboratories, schedules, seating capacity, and assigned lab coordinators.',
    icon: FlaskConical,
  },
  {
    id: 'component-explorer',
    title: 'Component Explorer',
    description:
      'Browse available hardware modules, sensors, instruments, and technical specifications across labs.',
    icon: Cpu,
  },
  {
    id: 'inventory-management',
    title: 'Inventory Management',
    description:
      'Track equipment stock levels, serial records, calibration status, and maintenance logs.',
    icon: Package,
  },
  {
    id: 'borrowing-management',
    title: 'Borrowing Management',
    description:
      'Streamline component issue requests, faculty approvals, due dates, and return verification.',
    icon: ClipboardList,
  },
  {
    id: 'learning-resources',
    title: 'Learning Resources',
    description:
      'Access lab manuals, experiment guides, safety protocols, and reference documentation.',
    icon: BookOpen,
  },
  {
    id: 'department-analytics',
    title: 'Department Analytics',
    description:
      'Monitor lab utilization trends, inventory demand, and borrowing activity across departments.',
    icon: BarChart3,
  },
]

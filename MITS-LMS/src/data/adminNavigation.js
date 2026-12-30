import {
  Activity,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  Cpu,
  FileText,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  Package,
  Settings,
  Users,
  Wrench,
} from 'lucide-react'

/**
 * The four official IoT Department component categories.
 */
export const IOT_CATEGORIES = [
  {
    id: 'Sensors',
    label: 'Sensors',
    description:
      'Ultrasonic, infrared, PIR motion, gas, light, and environmental sensing modules.',
    icon: Gauge,
  },
  {
    id: 'Actuators',
    label: 'Actuators',
    description:
      'Servo motors, DC motors, relay switches, motor drivers, and audio/visual indicators.',
    icon: Wrench,
  },
  {
    id: 'Microcontrollers',
    label: 'Microcontrollers',
    description:
      'ESP32, Arduino Uno, Raspberry Pi, and ARM Cortex embedded controller boards.',
    icon: Cpu,
  },
  {
    id: 'Other Components',
    label: 'Other Components',
    description:
      'Breadboards, resistor kits, jumper wires, LEDs, and prototyping accessories.',
    icon: Activity,
  },
]

/**
 * Primary ERP sidebar navigation routes for the Admin IoT portal.
 */
export const adminNavItems = [
  {
    id: 'dashboard',
    label: 'IoT Dashboard',
    path: '/admin/dashboard',
    icon: LayoutDashboard,
    subtitle: 'IoT Department overview, categories, and live equipment metrics',
  },
  {
    id: 'components',
    label: 'Component Explorer',
    path: '/admin/components',
    icon: Cpu,
    subtitle: 'Browse IoT Sensors, Actuators, Microcontrollers, and Other Components',
  },
  {
    id: 'inventory',
    label: 'Inventory Management',
    path: '/admin/inventory',
    icon: Package,
    subtitle: 'Manage IoT component stock, total quantities, and damaged units',
  },
  {
    id: 'borrowing',
    label: 'Borrowing Requests',
    path: '/admin/borrowing',
    icon: ClipboardList,
    subtitle: 'Approve or reject student borrowing requests and review history',
  },
  {
    id: 'borrowed',
    label: 'Borrowed Components',
    path: '/admin/borrowed',
    icon: ClipboardCheck,
    subtitle: 'Active Borrowed Components register and return verification',
  },
  {
    id: 'files',
    label: 'Lab Reference Files',
    path: '/admin/files',
    icon: FileText,
    subtitle: 'IoT Department lab manuals, safety SOPs, and datasheets',
  },
  {
    id: 'faculty',
    label: 'Faculty Management',
    path: '/admin/faculty',
    icon: GraduationCap,
    subtitle: 'IoT Department faculty coordinators and supervisors',
  },
  {
    id: 'students',
    label: 'Student Management',
    path: '/admin/students',
    icon: Users,
    subtitle: 'IoT Department students and borrowing eligibility records',
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    path: '/admin/reports',
    icon: BarChart3,
    subtitle: 'IoT inventory distribution, category metrics, and borrowing trends',
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/admin/settings',
    icon: Settings,
    subtitle: 'IoT Department ERP preferences and borrowing rules',
  },
]

/**
 * ERP sidebar navigation routes for the Faculty IoT portal.
 */
export const facultyNavItems = [
  {
    id: 'dashboard',
    label: 'IoT Dashboard',
    path: '/faculty/dashboard',
    icon: LayoutDashboard,
    subtitle: 'IoT Department overview, pending approvals, and inventory status',
  },
  {
    id: 'components',
    label: 'Component Explorer',
    path: '/faculty/components',
    icon: Cpu,
    subtitle: 'Browse IoT Sensors, Actuators, Microcontrollers, and Other Components',
  },
  {
    id: 'inventory',
    label: 'Inventory Management',
    path: '/faculty/inventory',
    icon: Package,
    subtitle: 'Manage IoT component stock, total quantities, and damaged units',
  },
  {
    id: 'borrowing',
    label: 'Borrowing Requests',
    path: '/faculty/borrowing',
    icon: ClipboardList,
    subtitle: 'Approve or reject student borrowing requests and review history',
  },
  {
    id: 'borrowed',
    label: 'Borrowed Components',
    path: '/faculty/borrowed',
    icon: ClipboardCheck,
    subtitle: 'Active Borrowed Components register and return verification',
  },
  {
    id: 'files',
    label: 'Lab Reference Files',
    path: '/faculty/files',
    icon: FileText,
    subtitle: 'IoT Department lab manuals, safety SOPs, and datasheets',
  },
]

/**
 * ERP sidebar navigation routes for the Student IoT portal.
 */
export const studentNavItems = [
  {
    id: 'dashboard',
    label: 'IoT Dashboard',
    path: '/student/dashboard',
    icon: LayoutDashboard,
    subtitle: 'IoT Department component availability and borrowing portal',
  },
  {
    id: 'components',
    label: 'Component Catalog',
    path: '/student/components',
    icon: Cpu,
    subtitle: 'Explore Sensors, Actuators, Microcontrollers, and Other Components',
  },
  {
    id: 'requests',
    label: 'My Borrowings',
    path: '/student/requests',
    icon: ClipboardCheck,
    subtitle: 'Track submitted borrowing requests and active borrowed components',
  },
  {
    id: 'files',
    label: 'Lab Reference Files',
    path: '/student/files',
    icon: FileText,
    subtitle: 'IoT Department manuals, datasheets, and safety guidelines',
  },
]

export const adminBrandInfo = {
  instituteShort: 'MITS Gwalior',
  departmentName: 'IoT Department',
  portalName: 'IoT Dept ERP',
  manualIcon: BookOpen,
}

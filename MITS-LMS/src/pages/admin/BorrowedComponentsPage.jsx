import { AlertTriangle, ClipboardCheck, Users } from 'lucide-react'
import BorrowedRegisterTable from '../../components/admin/BorrowedRegisterTable'
import SectionCard from '../../components/admin/SectionCard'
import StatCard from '../../components/admin/StatCard'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'

/**
 * Separate Borrowed Components register for Faculty and Admin.
 */
function BorrowedComponentsPage() {
  const { user } = useAuth()
  const { borrowedComponents, updateBorrowingStatus } = useAdminData()

  const actorLabel = user ? `${user.name} (${user.id})` : 'IoT Dept ERP'
  const totalUnitsOut = borrowedComponents.reduce(
    (sum, r) => sum + r.quantity,
    0,
  )
  const overdueLoans = borrowedComponents.filter(
    (r) => r.status === 'Overdue',
  ).length

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Active Borrowed Records"
          value={borrowedComponents.length}
          caption="Issued loans awaiting return"
          icon={Users}
          tone="navy"
        />
        <StatCard
          label="Borrowed Units in Register"
          value={totalUnitsOut}
          caption="Tracked across active student issues"
          icon={ClipboardCheck}
          tone="blue"
        />
        <StatCard
          label="Overdue Returns"
          value={overdueLoans}
          caption="Past expected return date"
          icon={AlertTriangle}
          tone="amber"
        />
      </div>

      <SectionCard
        title="Borrowed Components Register"
        subtitle="Complete record of student name, enrollment number, component, quantity, issue date, and expected return date"
      >
        <BorrowedRegisterTable
          rows={borrowedComponents}
          canManage
          onMarkReturned={(requestId) =>
            updateBorrowingStatus(requestId, 'Returned', actorLabel)
          }
        />
      </SectionCard>
    </div>
  )
}

export default BorrowedComponentsPage

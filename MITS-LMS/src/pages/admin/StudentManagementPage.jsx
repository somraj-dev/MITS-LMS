import DataTable from '../../components/admin/DataTable'
import SectionCard from '../../components/admin/SectionCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'

/**
 * IoT Department student directory and borrowing eligibility table.
 */
function StudentManagementPage() {
  const { studentsList } = useAdminData()

  return (
    <div className="mx-auto max-w-[1440px]">
      <SectionCard
        title="IoT Department Students"
        subtitle="Enrolled students, active component loans, and borrowing eligibility"
      >
        <DataTable
          rows={studentsList}
          searchKeys={['id', 'name', 'semester']}
          searchPlaceholder="Search by enrollment number, name, or semester..."
          filters={[
            {
              key: 'eligibility',
              label: 'Eligibility',
              options: ['Eligible', 'Restricted'],
            },
          ]}
          columns={[
            {
              key: 'id',
              label: 'Enrollment No.',
              render: (row) => (
                <span className="font-mono text-xs font-semibold text-primary">
                  {row.id}
                </span>
              ),
            },
            {
              key: 'name',
              label: 'Student Name',
              render: (row) => (
                <span className="font-medium text-text">{row.name}</span>
              ),
            },
            { key: 'semester', label: 'Semester' },
            { key: 'activeLoans', label: 'Active Loans', align: 'right' },
            { key: 'overdueCount', label: 'Overdue', align: 'right' },
            {
              key: 'eligibility',
              label: 'Eligibility',
              render: (row) => <StatusBadge status={row.eligibility} />,
            },
          ]}
        />
      </SectionCard>
    </div>
  )
}

export default StudentManagementPage

import DataTable from '../../components/admin/DataTable'
import SectionCard from '../../components/admin/SectionCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'

/**
 * IoT Department faculty coordinators and supervisors table.
 */
function FacultyManagementPage() {
  const { facultyList } = useAdminData()

  return (
    <div className="mx-auto max-w-[1440px]">
      <SectionCard
        title="IoT Department Faculty"
        subtitle="Faculty coordinators, specializations, and pending borrowing reviews"
      >
        <DataTable
          rows={facultyList}
          searchKeys={['id', 'name', 'specialization', 'email']}
          searchPlaceholder="Search faculty by ID, name, specialization, or email..."
          filters={[
            {
              key: 'status',
              label: 'Status',
              options: ['Active', 'On Leave'],
            },
          ]}
          columns={[
            {
              key: 'id',
              label: 'Faculty ID',
              render: (row) => (
                <span className="font-mono text-xs font-semibold text-primary">
                  {row.id}
                </span>
              ),
            },
            {
              key: 'name',
              label: 'Faculty Member',
              render: (row) => (
                <div>
                  <p className="font-medium text-text">{row.name}</p>
                  <p className="text-xs text-muted">
                    {row.designation} · {row.email}
                  </p>
                </div>
              ),
            },
            { key: 'specialization', label: 'Specialization' },
            {
              key: 'pendingApprovals',
              label: 'Pending Approvals',
              align: 'right',
            },
            {
              key: 'status',
              label: 'Status',
              render: (row) => <StatusBadge status={row.status} />,
            },
          ]}
        />
      </SectionCard>
    </div>
  )
}

export default FacultyManagementPage

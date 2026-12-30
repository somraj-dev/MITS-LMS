import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import ComponentFormModal from '../../components/admin/ComponentFormModal'
import DataTable from '../../components/admin/DataTable'
import InventoryStatusChart from '../../components/admin/InventoryStatusChart'
import SectionCard from '../../components/admin/SectionCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'
import { IOT_CATEGORIES } from '../../data/adminNavigation'

/**
 * IoT Department Inventory Management for Admin and Faculty.
 * Enforces Available = Total - Borrowed - Damaged without negative values.
 */
function InventoryPage() {
  const { user } = useAuth()
  const {
    components,
    categorySummaries,
    summaryStats,
    addComponent,
    updateComponent,
  } = useAdminData()

  const canManage = user?.role === 'admin' || user?.role === 'faculty'
  const actorLabel = user ? `${user.name} (${user.id})` : 'IoT Dept ERP'
  const categoryOptions = IOT_CATEGORIES.map((c) => c.id)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingComponent, setEditingComponent] = useState(null)

  function handleSave(values) {
    if (editingComponent) {
      return updateComponent(editingComponent.id, { ...values, actor: actorLabel })
    }
    return addComponent({ ...values, actor: actorLabel })
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <SectionCard
        title="IoT Inventory Stock Overview"
        subtitle="Aggregate unit availability, borrowed count, and damaged units across categories"
      >
        <InventoryStatusChart
          summaryStats={summaryStats}
          categorySummaries={categorySummaries}
        />
      </SectionCard>

      <SectionCard
        title="IoT Inventory Stock Ledger"
        subtitle="Update total or damaged quantities (Available = Total - Borrowed - Damaged)"
        action={
          canManage && (
            <button
              type="button"
              onClick={() => {
                setEditingComponent(null)
                setModalOpen(true)
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Component</span>
            </button>
          )
        }
      >
        <DataTable
          rows={components}
          searchKeys={['sku', 'name', 'category']}
          searchPlaceholder="Search inventory by part code, name, or category..."
          filters={[
            {
              key: 'category',
              label: 'Category',
              options: categoryOptions,
            },
            {
              key: 'status',
              label: 'Stock Status',
              options: ['Available', 'Low Stock', 'Out of Stock'],
            },
          ]}
          columns={[
            {
              key: 'sku',
              label: 'Part Code',
              render: (row) => (
                <span className="font-mono text-xs font-semibold text-primary">
                  {row.sku}
                </span>
              ),
            },
            {
              key: 'name',
              label: 'Component Name',
              render: (row) => (
                <span className="font-medium text-text">{row.name}</span>
              ),
            },
            { key: 'category', label: 'Category' },
            { key: 'totalQty', label: 'Total', align: 'right' },
            { key: 'availableQty', label: 'Available', align: 'right' },
            { key: 'borrowedQty', label: 'Borrowed', align: 'right' },
            { key: 'damagedQty', label: 'Damaged', align: 'right' },
            { key: 'lastAudited', label: 'Last Audit' },
            {
              key: 'status',
              label: 'Status',
              render: (row) => <StatusBadge status={row.status} />,
            },
            ...(canManage
              ? [
                  {
                    key: 'actions',
                    label: 'Manage',
                    align: 'right',
                    render: (row) => (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingComponent(row)
                          setModalOpen(true)
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-semibold text-text hover:bg-surface-muted"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Update Stock</span>
                      </button>
                    ),
                  },
                ]
              : []),
          ]}
        />
      </SectionCard>

      <ComponentFormModal
        isOpen={modalOpen}
        initialComponent={editingComponent}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  )
}

export default InventoryPage

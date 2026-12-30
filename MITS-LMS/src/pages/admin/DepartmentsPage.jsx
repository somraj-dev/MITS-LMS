import {
  ArrowRight,
  Building2,
  FlaskConical,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal'
import DepartmentFormModal from '../../components/admin/DepartmentFormModal'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'

/**
 * Department Management page with searchable cards and Add/Edit/Delete CRUD.
 */
function DepartmentsPage() {
  const {
    departments,
    addDepartment,
    updateDepartment,
    deleteDepartment,
  } = useAdminData()

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [formOpen, setFormOpen] = useState(false)
  const [editingDepartment, setEditingDepartment] = useState(null)
  const [deletingDepartment, setDeletingDepartment] = useState(null)

  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return departments.filter((dept) => {
      if (statusFilter !== 'ALL' && dept.status !== statusFilter) return false
      if (!q) return true
      return (
        dept.name.toLowerCase().includes(q) ||
        dept.code.toLowerCase().includes(q) ||
        dept.description.toLowerCase().includes(q) ||
        dept.hod.toLowerCase().includes(q) ||
        dept.block.toLowerCase().includes(q)
      )
    })
  }, [departments, searchQuery, statusFilter])

  function handleOpenAdd() {
    setEditingDepartment(null)
    setFormOpen(true)
  }

  function handleOpenEdit(dept) {
    setEditingDepartment(dept)
    setFormOpen(true)
  }

  function handleSaveDepartment(formValues) {
    if (editingDepartment) {
      updateDepartment(editingDepartment.id, formValues)
    } else {
      addDepartment(formValues)
    }
  }

  function handleConfirmDelete() {
    if (!deletingDepartment) return
    deleteDepartment(deletingDepartment.id)
    setDeletingDepartment(null)
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search departments by name, code, or faculty..."
              aria-label="Search departments"
              className="w-full rounded-lg border border-border-strong bg-surface py-2 pr-3 pl-9 text-sm text-text placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <select
            aria-label="Filter departments by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            <option value="ALL">Status: All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold tracking-wider text-on-primary uppercase shadow-xs hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Department</span>
        </button>
      </div>

      {filteredDepartments.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-10 text-center shadow-xs">
          <Building2
            className="mx-auto h-8 w-8 text-muted"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-text">
            No departments match your search criteria.
          </p>
          <p className="mt-1 text-xs text-muted">
            Try clearing your search or register a new department.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredDepartments.map((dept) => (
            <article
              key={dept.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-xs transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center rounded-lg bg-primary px-2.5 py-1 font-mono text-xs font-semibold text-on-primary">
                      {dept.code}
                    </span>
                    <StatusBadge status={dept.status} />
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(dept)}
                      aria-label={`Edit ${dept.name}`}
                      title="Edit department"
                      className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-muted hover:text-text"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingDepartment(dept)}
                      aria-label={`Delete ${dept.name}`}
                      title="Delete department"
                      className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <Link
                  to={`/admin/departments/${dept.id}`}
                  className="mt-3.5 block text-base font-semibold text-text hover:text-primary hover:underline"
                >
                  {dept.name}
                </Link>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                  {dept.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-border bg-surface-muted p-3">
                  <div className="flex items-center gap-2">
                    <FlaskConical
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-muted">Laboratories</p>
                      <p className="text-sm font-semibold text-text tabular-nums">
                        {dept.labsCount}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-muted">
                        Assigned Faculty
                      </p>
                      <p className="text-sm font-semibold text-text tabular-nums">
                        {dept.assignedFacultyCount}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs text-muted">
                  HOD: <span className="font-medium text-text">{dept.hod}</span> ·{' '}
                  {dept.block}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
                <span className="text-xs text-muted tabular-nums">
                  {dept.totalComponents} total components
                </span>
                <Link
                  to={`/admin/departments/${dept.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <DepartmentFormModal
        isOpen={formOpen}
        initialDepartment={editingDepartment}
        existingDepartments={departments}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveDepartment}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deletingDepartment)}
        title="Delete Department"
        itemName={
          deletingDepartment
            ? `${deletingDepartment.name} (${deletingDepartment.code})`
            : ''
        }
        warningText={
          deletingDepartment && deletingDepartment.labsCount > 0
            ? `This department has ${deletingDepartment.labsCount} linked laboratory record(s). Deleting it will also remove those linked laboratories.`
            : 'This action removes the department from the active ERP directory.'
        }
        onCancel={() => setDeletingDepartment(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}

export default DepartmentsPage

import {
  ArrowRight,
  Building2,
  FlaskConical,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  UserCheck,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal'
import LaboratoryFormModal from '../../components/admin/LaboratoryFormModal'
import SectionCard from '../../components/admin/SectionCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'

/**
 * Laboratory Management page displaying laboratories grouped by department
 * with search, department/status filters, and Add/Edit/Delete CRUD.
 */
function LaboratoriesPage() {
  const {
    departments,
    laboratories,
    facultyList,
    addLaboratory,
    updateLaboratory,
    deleteLaboratory,
  } = useAdminData()

  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [formOpen, setFormOpen] = useState(false)
  const [editingLab, setEditingLab] = useState(null)
  const [deletingLab, setDeletingLab] = useState(null)

  const groupedByDepartment = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()

    const matchingLabs = laboratories.filter((lab) => {
      if (departmentFilter !== 'ALL' && lab.departmentId !== departmentFilter) {
        return false
      }
      if (statusFilter !== 'ALL' && lab.status !== statusFilter) {
        return false
      }
      if (!q) return true
      return (
        lab.name.toLowerCase().includes(q) ||
        lab.code.toLowerCase().includes(q) ||
        lab.department.toLowerCase().includes(q) ||
        lab.departmentName.toLowerCase().includes(q) ||
        lab.description.toLowerCase().includes(q) ||
        lab.roomNumber.toLowerCase().includes(q) ||
        lab.inCharge.toLowerCase().includes(q)
      )
    })

    return departments
      .filter(
        (dept) => departmentFilter === 'ALL' || dept.id === departmentFilter,
      )
      .map((dept) => ({
        department: dept,
        labs: matchingLabs.filter((lab) => lab.departmentId === dept.id),
      }))
      .filter((group) => group.labs.length > 0 || (!q && statusFilter === 'ALL'))
  }, [
    departmentFilter,
    departments,
    laboratories,
    searchQuery,
    statusFilter,
  ])

  function handleOpenAdd() {
    setEditingLab(null)
    setFormOpen(true)
  }

  function handleOpenEdit(lab) {
    setEditingLab(lab)
    setFormOpen(true)
  }

  function handleSaveLab(formValues) {
    if (editingLab) {
      updateLaboratory(editingLab.id, formValues)
    } else {
      addLaboratory(formValues)
    }
  }

  function handleConfirmDelete() {
    if (!deletingLab) return
    deleteLaboratory(deletingLab.id)
    setDeletingLab(null)
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search labs by name, code, room, or faculty..."
              aria-label="Search laboratories"
              className="w-full rounded-lg border border-border-strong bg-surface py-2 pr-3 pl-9 text-sm text-text placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <select
            aria-label="Filter laboratories by department"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            <option value="ALL">Department: All</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.code} — {dept.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter laboratories by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            <option value="ALL">Status: All</option>
            <option value="Operational">Operational</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold tracking-wider text-on-primary uppercase shadow-xs hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Laboratory</span>
        </button>
      </div>

      {/* Grouped by Department */}
      {groupedByDepartment.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-10 text-center shadow-xs">
          <FlaskConical
            className="mx-auto h-8 w-8 text-muted"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-text">
            No laboratories match the selected filters.
          </p>
          <p className="mt-1 text-xs text-muted">
            Try resetting your search query or add a new laboratory.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedByDepartment.map(({ department, labs }) => (
            <SectionCard
              key={department.id}
              title={
                <span className="inline-flex items-center gap-2">
                  <span className="rounded bg-primary px-2 py-0.5 font-mono text-xs font-semibold text-on-primary">
                    {department.code}
                  </span>
                  <span>{department.name}</span>
                </span>
              }
              subtitle={`${labs.length} ${
                labs.length === 1 ? 'laboratory' : 'laboratories'
              } in ${department.block}`}
              action={
                <Link
                  to={`/admin/departments/${department.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Department Details</span>
                </Link>
              }
            >
              {labs.length === 0 ? (
                <p className="text-xs text-muted">
                  No laboratories currently assigned to this department.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {labs.map((lab) => (
                    <article
                      key={lab.id}
                      className="flex flex-col justify-between rounded-xl border border-border bg-surface-muted/60 p-4 transition-colors hover:border-border-strong hover:bg-surface"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-xs font-semibold text-primary">
                              {lab.code}
                            </span>
                            <span className="text-xs font-medium text-muted">
                              {lab.department}
                            </span>
                            <StatusBadge status={lab.status} />
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(lab)}
                              aria-label={`Edit ${lab.name}`}
                              title="Edit laboratory"
                              className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-muted hover:text-text"
                            >
                              <Pencil className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingLab(lab)}
                              aria-label={`Delete ${lab.name}`}
                              title="Delete laboratory"
                              className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <Link
                          to={`/admin/laboratories/${lab.id}`}
                          className="mt-2.5 block text-sm font-semibold text-text hover:text-primary hover:underline sm:text-base"
                        >
                          {lab.name}
                        </Link>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {lab.description}
                        </p>

                        <div className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-muted sm:grid-cols-2">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0 text-muted"
                              aria-hidden="true"
                            />
                            <span className="truncate">{lab.roomNumber}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <UserCheck
                              className="h-3.5 w-3.5 shrink-0 text-muted"
                              aria-hidden="true"
                            />
                            <span className="truncate">{lab.inCharge}</span>
                          </span>
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between border-t border-border/80 pt-3 text-xs">
                        <span className="text-muted tabular-nums">
                          {lab.availableComponentsCount} / {lab.componentsCount} units available ·{' '}
                          {lab.capacity} seats
                        </span>
                        <Link
                          to={`/admin/laboratories/${lab.id}`}
                          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                        >
                          <span>View Lab</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </SectionCard>
          ))}
        </div>
      )}

      <LaboratoryFormModal
        isOpen={formOpen}
        initialLab={editingLab}
        defaultDepartmentId={
          departmentFilter !== 'ALL' ? departmentFilter : undefined
        }
        departments={departments}
        existingLabs={laboratories}
        facultyList={facultyList}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveLab}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deletingLab)}
        title="Delete Laboratory"
        itemName={
          deletingLab ? `${deletingLab.name} (${deletingLab.code})` : ''
        }
        warningText="This removes the laboratory and its component allocation records from the ERP directory."
        onCancel={() => setDeletingLab(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}

export default LaboratoriesPage

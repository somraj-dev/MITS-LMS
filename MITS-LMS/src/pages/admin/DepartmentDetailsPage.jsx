import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  MapPin,
  PackageCheck,
  Pencil,
  Plus,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal'
import DepartmentFormModal from '../../components/admin/DepartmentFormModal'
import LaboratoryFormModal from '../../components/admin/LaboratoryFormModal'
import SectionCard from '../../components/admin/SectionCard'
import StatCard from '../../components/admin/StatCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'

/**
 * Dedicated Department Details page displaying department metrics,
 * assigned faculty, linked laboratories, and an Add Laboratory action.
 */
function DepartmentDetailsPage() {
  const { departmentId } = useParams()
  const {
    departments,
    laboratories,
    facultyList,
    updateDepartment,
    addLaboratory,
    updateLaboratory,
    deleteLaboratory,
  } = useAdminData()

  const department = departments.find((d) => d.id === departmentId)
  const deptLabs = laboratories.filter(
    (lab) => lab.departmentId === departmentId,
  )

  const [deptModalOpen, setDeptModalOpen] = useState(false)
  const [labModalOpen, setLabModalOpen] = useState(false)
  const [editingLab, setEditingLab] = useState(null)
  const [deletingLab, setDeletingLab] = useState(null)

  if (!department) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-8 text-center shadow-xs">
        <h2 className="text-lg font-semibold text-text">
          Department Not Found
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          The requested department record could not be found or was removed.
        </p>
        <Link
          to="/admin/departments"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Departments</span>
        </Link>
      </div>
    )
  }

  const operationalLabsCount = deptLabs.filter(
    (l) => l.status === 'Operational',
  ).length

  function handleSaveLab(formValues) {
    if (editingLab) {
      updateLaboratory(editingLab.id, formValues)
    } else {
      addLaboratory(formValues)
    }
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/departments"
          className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Departments</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDeptModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Department</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setEditingLab(null)
              setLabModalOpen(true)
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Laboratory</span>
          </button>
        </div>
      </div>

      {/* Department Profile Banner */}
      <div className="rounded-xl border border-border bg-surface p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-lg bg-primary px-3 py-1 font-mono text-xs font-semibold text-on-primary">
            {department.code}
          </span>
          <StatusBadge status={department.status} />
          <span className="text-xs text-muted">· {department.block}</span>
        </div>

        <h2 className="mt-3 text-xl font-semibold text-text">
          {department.name}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
          {department.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
          <span>
            Head of Department:{' '}
            <strong className="text-text">{department.hod}</strong>
          </span>
          <span>
            Assigned Faculty:{' '}
            <strong className="text-text">
              {department.assignedFacultyNames.length > 0
                ? department.assignedFacultyNames.join(', ')
                : 'None assigned'}
            </strong>
          </span>
        </div>
      </div>

      {/* Department Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Total Laboratories"
          value={deptLabs.length}
          caption="Belonging to department"
          icon={FlaskConical}
          tone="navy"
        />
        <StatCard
          label="Operational Labs"
          value={operationalLabsCount}
          caption="Active for sessions"
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Total Components"
          value={department.totalComponents}
          caption="Across department labs"
          icon={Cpu}
          tone="slate"
        />
        <StatCard
          label="Available Units"
          value={department.availableComponents}
          caption="Ready for issue"
          icon={PackageCheck}
          tone="blue"
        />
        <StatCard
          label="Assigned Faculty"
          value={department.assignedFacultyCount}
          caption="Supervisors & coordinators"
          icon={Users}
          tone="indigo"
        />
      </div>

      {/* Laboratories Belonging to This Department */}
      <SectionCard
        title={`Laboratories in ${department.name}`}
        subtitle="Click any laboratory to view its overview, assigned faculty, and component inventory"
        action={
          <button
            type="button"
            onClick={() => {
              setEditingLab(null)
              setLabModalOpen(true)
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-semibold text-text hover:bg-surface-muted"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Laboratory</span>
          </button>
        }
      >
        {deptLabs.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted p-8 text-center">
            <FlaskConical
              className="mx-auto h-7 w-7 text-muted"
              aria-hidden="true"
            />
            <p className="mt-2.5 text-sm font-medium text-text">
              No laboratories registered in this department yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setEditingLab(null)
                setLabModalOpen(true)
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add First Laboratory</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {deptLabs.map((lab) => (
              <article
                key={lab.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface-muted/60 p-4 transition-colors hover:border-border-strong hover:bg-surface"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-xs font-semibold text-primary">
                        {lab.code}
                      </span>
                      <StatusBadge status={lab.status} />
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingLab(lab)
                          setLabModalOpen(true)
                        }}
                        aria-label={`Edit ${lab.name}`}
                        className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-muted hover:text-text"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingLab(lab)}
                        aria-label={`Delete ${lab.name}`}
                        className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <Link
                    to={`/admin/laboratories/${lab.id}`}
                    className="mt-2.5 block text-sm font-semibold text-text hover:text-primary hover:underline"
                  >
                    {lab.name}
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {lab.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      {lab.roomNumber}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      {lab.inCharge}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-border/80 pt-3 text-xs">
                  <span className="text-muted tabular-nums">
                    {lab.availableComponentsCount} / {lab.componentsCount} units available
                  </span>
                  <Link
                    to={`/admin/laboratories/${lab.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    <span>Lab Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </SectionCard>

      <DepartmentFormModal
        isOpen={deptModalOpen}
        initialDepartment={department}
        existingDepartments={departments}
        onClose={() => setDeptModalOpen(false)}
        onSave={(values) => updateDepartment(department.id, values)}
      />

      <LaboratoryFormModal
        isOpen={labModalOpen}
        initialLab={editingLab}
        defaultDepartmentId={department.id}
        departments={departments}
        existingLabs={laboratories}
        facultyList={facultyList}
        onClose={() => setLabModalOpen(false)}
        onSave={handleSaveLab}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deletingLab)}
        title="Delete Laboratory"
        itemName={
          deletingLab ? `${deletingLab.name} (${deletingLab.code})` : ''
        }
        warningText="Deleting this laboratory removes it from the department and unlinks its component inventory."
        onCancel={() => setDeletingLab(null)}
        onConfirm={() => {
          if (deletingLab) deleteLaboratory(deletingLab.id)
          setDeletingLab(null)
        }}
      />
    </div>
  )
}

export default DepartmentDetailsPage

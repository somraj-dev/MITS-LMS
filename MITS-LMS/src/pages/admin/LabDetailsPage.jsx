import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Cpu,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  Pencil,
  UserCheck,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import LaboratoryFormModal from '../../components/admin/LaboratoryFormModal'
import SectionCard from '../../components/admin/SectionCard'
import StatCard from '../../components/admin/StatCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'

/**
 * Dedicated Laboratory Overview page showing lab metadata, assigned faculty,
 * aggregate component totals, and direct navigation to its component inventory.
 */
function LabDetailsPage() {
  const { labId } = useParams()
  const {
    departments,
    laboratories,
    components,
    facultyList,
    updateLaboratory,
  } = useAdminData()

  const [editModalOpen, setEditModalOpen] = useState(false)

  const lab = laboratories.find((item) => item.id === labId)

  if (!lab) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-8 text-center shadow-xs">
        <h2 className="text-lg font-semibold text-text">
          Laboratory Not Found
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          The requested laboratory record could not be found or was removed.
        </p>
        <Link
          to="/admin/laboratories"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Laboratories</span>
        </Link>
      </div>
    )
  }

  const labComponents = components.filter((c) => c.labId === lab.id)
  const matchedFaculty = facultyList.find(
    (f) => f.name.toLowerCase() === lab.inCharge.toLowerCase(),
  )
  const inventoryLink = `/admin/inventory?lab=${encodeURIComponent(lab.name)}`
  const explorerLink = `/admin/components?lab=${encodeURIComponent(lab.name)}`

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/laboratories"
          className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Laboratories</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setEditModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Laboratory</span>
          </button>

          <Link
            to={inventoryLink}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
          >
            <Package className="h-4 w-4" aria-hidden="true" />
            <span>View Component Inventory</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Laboratory Header & Information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-6 shadow-xs lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-lg bg-primary px-2.5 py-1 font-mono text-xs font-semibold text-on-primary">
              {lab.code}
            </span>
            <StatusBadge status={lab.status} />
            <Link
              to={`/admin/departments/${lab.departmentId}`}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-semibold text-primary hover:bg-surface-muted"
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lab.department} — {lab.departmentName}
              </span>
            </Link>
          </div>

          <h2 className="mt-3 text-xl font-semibold text-text">{lab.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {lab.description}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-4 text-xs text-muted sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>
                Building / Room:{' '}
                <strong className="text-text">{lab.roomNumber}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>
                Seating Capacity:{' '}
                <strong className="text-text">{lab.capacity} seats</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Assigned Faculty Card */}
        <div className="rounded-xl border border-border bg-surface p-6 shadow-xs">
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">
            Assigned Faculty
          </p>
          <div className="mt-4 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-muted text-primary">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text">{lab.inCharge}</p>
              <p className="text-xs text-muted">
                {matchedFaculty?.designation ?? 'Laboratory In-Charge'}
              </p>
              {matchedFaculty && (
                <div className="mt-2 space-y-1.5 text-xs text-muted">
                  <p className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    <span>{matchedFaculty.email}</span>
                  </p>
                  <div>
                    <StatusBadge status={matchedFaculty.status} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Component Totals & Inventory Navigation */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Components"
          value={lab.componentsCount}
          caption="Total registered units in this lab"
          icon={Cpu}
          tone="navy"
        />
        <StatCard
          label="Available Components"
          value={lab.availableComponentsCount}
          caption="Currently available for issue"
          icon={PackageCheck}
          tone="emerald"
        />
        <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div>
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">
              Component Inventory
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Inspect aggregate stock levels or browse the component catalog
              filtered to this laboratory.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to={inventoryLink}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover"
            >
              <span>Open Inventory</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to={explorerLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
            >
              <span>Component Explorer</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Aggregate Component Summary (no individual serial numbers) */}
      <SectionCard
        title="Laboratory Component Summary"
        subtitle="Aggregate quantities assigned to this laboratory (without individual serial numbers)"
        action={
          <Link
            to={inventoryLink}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Go to Inventory Management
          </Link>
        }
      >
        {labComponents.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted">
            No component batches have been assigned to this laboratory yet.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-surface-muted">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold tracking-wider text-muted uppercase">
                    Part Code
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold tracking-wider text-muted uppercase">
                    Component Name
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold tracking-wider text-muted uppercase">
                    Category
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold tracking-wider text-muted uppercase">
                    Total Qty
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold tracking-wider text-muted uppercase">
                    Available Qty
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold tracking-wider text-muted uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                {labComponents.map((cmp) => (
                  <tr key={cmp.id} className="hover:bg-surface-muted/80">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-primary">
                      {cmp.sku}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-text sm:text-sm">
                      {cmp.name}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted sm:text-sm">
                      {cmp.category}
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-text tabular-nums sm:text-sm">
                      {cmp.totalQty}
                    </td>
                    <td className="px-4 py-3 text-right text-xs font-semibold text-text tabular-nums sm:text-sm">
                      {cmp.availableQty}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={cmp.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      <LaboratoryFormModal
        isOpen={editModalOpen}
        initialLab={lab}
        departments={departments}
        existingLabs={laboratories}
        facultyList={facultyList}
        onClose={() => setEditModalOpen(false)}
        onSave={(values) => updateLaboratory(lab.id, values)}
      />
    </div>
  )
}

export default LabDetailsPage

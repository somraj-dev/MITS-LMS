import { useState } from 'react'
import ModalDialog from './ModalDialog'

function LaboratoryFormFields({
  initialLab,
  defaultDepartmentId,
  departments,
  existingLabs,
  facultyList,
  onClose,
  onSave,
}) {
  const isEdit = Boolean(initialLab)
  const fallbackDeptId = defaultDepartmentId || departments[0]?.id || ''

  const [name, setName] = useState(initialLab?.name ?? '')
  const [code, setCode] = useState(initialLab?.code ?? '')
  const [departmentId, setDepartmentId] = useState(
    initialLab?.departmentId ?? fallbackDeptId,
  )
  const [description, setDescription] = useState(
    initialLab?.description ?? '',
  )
  const [roomNumber, setRoomNumber] = useState(initialLab?.roomNumber ?? '')
  const [inCharge, setInCharge] = useState(initialLab?.inCharge ?? '')
  const [capacity, setCapacity] = useState(String(initialLab?.capacity ?? 35))
  const [status, setStatus] = useState(initialLab?.status ?? 'Operational')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedCode = code.trim().toUpperCase()

    if (!trimmedName || !trimmedCode || !departmentId) {
      setError('Laboratory name, code, and department are required.')
      return
    }

    const duplicate = existingLabs.some(
      (l) =>
        l.id !== initialLab?.id &&
        l.code.toLowerCase() === trimmedCode.toLowerCase(),
    )
    if (duplicate) {
      setError(`A laboratory with code "${trimmedCode}" already exists.`)
      return
    }

    onSave({
      name: trimmedName,
      code: trimmedCode,
      departmentId,
      description:
        description.trim() ||
        `Laboratory facility supporting ${trimmedName} practical sessions.`,
      roomNumber: roomNumber.trim() || 'Main Academic Block - Room 101',
      inCharge: inCharge.trim() || 'To be assigned',
      capacity: Number(capacity) || 35,
      status,
    })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="lab-name"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Laboratory Name *
          </label>
          <input
            id="lab-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. Embedded Systems Lab"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="lab-code"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Lab Code *
          </label>
          <input
            id="lab-code"
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. IOT-302"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="lab-department"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Department *
          </label>
          <select
            id="lab-department"
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            required
            className="w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.code} — {dept.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="lab-room"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Building / Room Number *
          </label>
          <input
            id="lab-room"
            type="text"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            placeholder="e.g. Innovation Wing - Room 302"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="lab-description"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Description
        </label>
        <textarea
          id="lab-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Equipment focus, coursework support, and lab setup..."
          className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="lab-faculty"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Assigned Faculty *
          </label>
          <input
            id="lab-faculty"
            type="text"
            list="faculty-suggestions"
            value={inCharge}
            onChange={(e) => setInCharge(e.target.value)}
            placeholder="e.g. Prof. A. Verma"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
          <datalist id="faculty-suggestions">
            {facultyList.map((f) => (
              <option key={f.id} value={f.name} />
            ))}
          </datalist>
        </div>

        <div>
          <label
            htmlFor="lab-capacity"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Seating Capacity
          </label>
          <input
            id="lab-capacity"
            type="number"
            min="1"
            max="200"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="lab-status"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Laboratory Status
        </label>
        <select
          id="lab-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        >
          <option value="Operational">Operational</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
        >
          {error}
        </p>
      )}

      <div className="flex items-center justify-end gap-2.5 border-t border-border pt-4">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover"
        >
          {isEdit ? 'Save Changes' : 'Add Laboratory'}
        </button>
      </div>
    </form>
  )
}

/**
 * Modal wrapper for adding or editing a laboratory.
 */
function LaboratoryFormModal({
  isOpen,
  initialLab,
  defaultDepartmentId,
  departments,
  existingLabs,
  facultyList,
  onClose,
  onSave,
}) {
  const isEdit = Boolean(initialLab)

  return (
    <ModalDialog
      isOpen={isOpen}
      title={isEdit ? 'Edit Laboratory' : 'Add New Laboratory'}
      subtitle={
        isEdit
          ? 'Update laboratory metadata, location, and assigned faculty'
          : 'Create a laboratory and assign it to an academic department'
      }
      onClose={onClose}
    >
      {isOpen && (
        <LaboratoryFormFields
          key={initialLab?.id ?? `new-lab-${defaultDepartmentId ?? 'any'}`}
          initialLab={initialLab}
          defaultDepartmentId={defaultDepartmentId}
          departments={departments}
          existingLabs={existingLabs}
          facultyList={facultyList}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </ModalDialog>
  )
}

export default LaboratoryFormModal

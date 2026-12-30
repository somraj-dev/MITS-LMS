import { useState } from 'react'
import ModalDialog from './ModalDialog'

function DepartmentFormFields({
  initialDepartment,
  existingDepartments,
  onClose,
  onSave,
}) {
  const isEdit = Boolean(initialDepartment)

  const [name, setName] = useState(initialDepartment?.name ?? '')
  const [code, setCode] = useState(initialDepartment?.code ?? '')
  const [description, setDescription] = useState(
    initialDepartment?.description ?? '',
  )
  const [hod, setHod] = useState(initialDepartment?.hod ?? '')
  const [block, setBlock] = useState(initialDepartment?.block ?? '')
  const [status, setStatus] = useState(initialDepartment?.status ?? 'Active')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedCode = code.trim()
    const trimmedDesc = description.trim()

    if (!trimmedName || !trimmedCode) {
      setError('Department name and code are required.')
      return
    }

    const duplicate = existingDepartments.some(
      (d) =>
        d.id !== initialDepartment?.id &&
        d.code.toLowerCase() === trimmedCode.toLowerCase(),
    )
    if (duplicate) {
      setError(`A department with code "${trimmedCode}" already exists.`)
      return
    }

    onSave({
      name: trimmedName,
      code: trimmedCode,
      description:
        trimmedDesc ||
        `Academic department overseeing ${trimmedName} laboratories and equipment.`,
      hod: hod.trim() || 'To be assigned',
      block: block.trim() || 'Main Academic Block',
      status,
    })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="dept-name"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Department Name *
          </label>
          <input
            id="dept-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. Internet of Things"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="dept-code"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Code *
          </label>
          <input
            id="dept-code"
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. IoT"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="dept-description"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Description
        </label>
        <textarea
          id="dept-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief overview of academic focus and laboratory facilities..."
          className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dept-hod"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Head of Department
          </label>
          <input
            id="dept-hod"
            type="text"
            value={hod}
            onChange={(e) => setHod(e.target.value)}
            placeholder="e.g. Dr. Manish Dixit"
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="dept-block"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Academic Block
          </label>
          <input
            id="dept-block"
            type="text"
            value={block}
            onChange={(e) => setBlock(e.target.value)}
            placeholder="e.g. Innovation & IoT Wing"
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="dept-status"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Status
        </label>
        <select
          id="dept-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        >
          <option value="Active">Active</option>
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
          {isEdit ? 'Save Changes' : 'Add Department'}
        </button>
      </div>
    </form>
  )
}

/**
 * Modal wrapper for adding or editing a department.
 */
function DepartmentFormModal({
  isOpen,
  initialDepartment,
  existingDepartments,
  onClose,
  onSave,
}) {
  const isEdit = Boolean(initialDepartment)

  return (
    <ModalDialog
      isOpen={isOpen}
      title={isEdit ? 'Edit Department' : 'Add Department'}
      subtitle={
        isEdit
          ? 'Update department details and institutional metadata'
          : 'Register a new academic department in MITS-LMS'
      }
      onClose={onClose}
    >
      {isOpen && (
        <DepartmentFormFields
          key={initialDepartment?.id ?? 'new-dept'}
          initialDepartment={initialDepartment}
          existingDepartments={existingDepartments}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </ModalDialog>
  )
}

export default DepartmentFormModal

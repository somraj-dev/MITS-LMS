import { useState } from 'react'
import ModalDialog from './ModalDialog'

function defaultReturnDate() {
  const dt = new Date()
  dt.setDate(dt.getDate() + 7)
  const year = dt.getFullYear()
  const month = String(dt.getMonth() + 1).padStart(2, '0')
  const day = String(dt.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function BorrowRequestForm({
  studentUser,
  components,
  initialComponent,
  onClose,
  onSubmitRequest,
}) {
  const availableComponents = components.filter((c) => c.availableQty > 0)
  const initialId =
    initialComponent?.id ?? availableComponents[0]?.id ?? ''

  const [componentId, setComponentId] = useState(initialId)
  const [quantity, setQuantity] = useState('1')
  const [expectedReturnDate, setExpectedReturnDate] = useState(
    defaultReturnDate,
  )
  const [purpose, setPurpose] = useState('')
  const [error, setError] = useState('')

  const selected = components.find((c) => c.id === componentId)

  function handleSubmit(event) {
    event.preventDefault()
    const result = onSubmitRequest({
      borrowerName: studentUser?.name ?? 'Student',
      borrowerId: studentUser?.id ?? '0901CS231001',
      componentId,
      quantity: Number(quantity),
      expectedReturnDate,
      purpose,
    })

    if (!result.ok) {
      setError(result.error)
      return
    }

    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-surface-muted p-3 text-xs sm:grid-cols-2">
        <div>
          <span className="text-muted">Student Name</span>
          <p className="font-semibold text-text">
            {studentUser?.name ?? 'Student'}
          </p>
        </div>
        <div>
          <span className="text-muted">Enrollment Number</span>
          <p className="font-mono font-semibold text-text">
            {studentUser?.id ?? '0901CS231001'}
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="borrow-component"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          IoT Component *
        </label>
        <select
          id="borrow-component"
          value={componentId}
          onChange={(e) => {
            setComponentId(e.target.value)
            setQuantity('1')
            if (error) setError('')
          }}
          className="w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        >
          {availableComponents.map((cmp) => (
            <option key={cmp.id} value={cmp.id}>
              {cmp.name} ({cmp.category} · {cmp.availableQty} avail.)
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="borrow-qty"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Quantity *
          </label>
          <input
            id="borrow-qty"
            type="number"
            min="1"
            max={selected?.availableQty ?? 1}
            step="1"
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value)
              if (error) setError('')
            }}
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
          {selected && (
            <p className="mt-1 text-xs text-muted">
              Currently available: {selected.availableQty} units
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="borrow-return-date"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Expected Return Date *
          </label>
          <input
            id="borrow-return-date"
            type="date"
            value={expectedReturnDate}
            onChange={(e) => {
              setExpectedReturnDate(e.target.value)
              if (error) setError('')
            }}
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="borrow-purpose"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Experiment / Project Purpose
        </label>
        <textarea
          id="borrow-purpose"
          rows={2}
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="e.g. Smart environment telemetry mini-project"
          className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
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
          Submit Request
        </button>
      </div>
    </form>
  )
}

/**
 * Modal allowing Students to submit a component borrowing request.
 */
function BorrowRequestModal({
  isOpen,
  studentUser,
  components,
  initialComponent,
  onClose,
  onSubmitRequest,
}) {
  return (
    <ModalDialog
      isOpen={isOpen}
      title="Submit IoT Borrowing Request"
      subtitle="Request IoT Department components for lab coursework or projects"
      onClose={onClose}
    >
      {isOpen && (
        <BorrowRequestForm
          key={initialComponent?.id ?? 'borrow-any'}
          studentUser={studentUser}
          components={components}
          initialComponent={initialComponent}
          onClose={onClose}
          onSubmitRequest={onSubmitRequest}
        />
      )}
    </ModalDialog>
  )
}

export default BorrowRequestModal

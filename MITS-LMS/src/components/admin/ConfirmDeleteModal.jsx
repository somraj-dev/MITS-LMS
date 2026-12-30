import { AlertTriangle } from 'lucide-react'
import ModalDialog from './ModalDialog'

/**
 * Reusable delete confirmation modal for departments and laboratories.
 */
function ConfirmDeleteModal({
  isOpen,
  title,
  itemName,
  warningText,
  onCancel,
  onConfirm,
}) {
  return (
    <ModalDialog isOpen={isOpen} title={title} onClose={onCancel}>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="text-sm text-text">
          <p>
            Are you sure you want to delete{' '}
            <span className="font-semibold text-text">{itemName}</span>?
          </p>
          {warningText && (
            <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
              {warningText}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-border pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="cursor-pointer rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
        >
          Delete
        </button>
      </div>
    </ModalDialog>
  )
}

export default ConfirmDeleteModal

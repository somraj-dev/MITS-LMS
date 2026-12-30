import { ArrowRight, Box, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getEquipment3DConfig } from '../../data/equipment3dRegistry'
import ComponentImage from './ComponentImage'
import StatusBadge from './StatusBadge'

/**
 * Restrained institutional hardware catalogue card with 3D model indicator.
 */
function ComponentCard({
  component,
  detailPath,
  canEdit = false,
  canDelete = false,
  canRequest = false,
  onEdit,
  onDelete,
  onRequest,
}) {
  const modelConfig = getEquipment3DConfig(component)

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-secondary/60">
      <Link
        to={detailPath}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted"
      >
        <ComponentImage
          component={component}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
        {modelConfig.hasDedicatedModel && (
          <span
            title="Interactive 3D view available"
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded border border-border bg-surface/95 px-2 py-0.5 text-xs font-semibold text-primary"
          >
            <Box className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>3D</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-muted">
              {component.sku}
            </span>
            <StatusBadge status={component.status} />
          </div>

          <Link
            to={detailPath}
            className="mt-1.5 block text-sm font-semibold text-text hover:text-secondary hover:underline"
          >
            {component.name}
          </Link>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
            {component.description}
          </p>
        </div>

        <div className="mt-4 space-y-3 border-t border-border pt-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted">Available</span>
            <span className="font-semibold text-text tabular-nums">
              <span
                className={
                  component.availableQty > 0 ? 'text-success' : 'text-danger'
                }
              >
                {component.availableQty}
              </span>{' '}
              / {component.totalQty} units
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Link
              to={detailPath}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-secondary hover:underline"
            >
              <span>Inspect</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-1.5">
              {canEdit && (
                <button
                  type="button"
                  onClick={() => onEdit?.(component)}
                  aria-label={`Edit ${component.name}`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-text hover:bg-border"
                >
                  <Pencil className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                  <span>Edit</span>
                </button>
              )}

              {canDelete && (
                <button
                  type="button"
                  onClick={() => onDelete?.(component)}
                  aria-label={`Delete ${component.name}`}
                  className="inline-flex cursor-pointer items-center rounded border border-danger-border bg-danger-bg px-2 py-1 text-xs font-medium text-danger hover:opacity-85"
                >
                  <Trash2 className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}

              {canRequest && (
                <button
                  type="button"
                  disabled={component.availableQty <= 0}
                  onClick={() => onRequest?.(component)}
                  className="inline-flex cursor-pointer items-center rounded bg-primary px-2.5 py-1 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-border disabled:text-muted"
                >
                  Request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ComponentCard

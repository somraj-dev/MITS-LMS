/**
 * Standardized institutional page header used across portals and subpages.
 */
function PageHeader({ title, subtitle, meta, action }) {
  return (
    <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {meta && (
          <p className="mb-1 text-xs font-medium text-secondary">{meta}</p>
        )}
        <h2 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export default PageHeader

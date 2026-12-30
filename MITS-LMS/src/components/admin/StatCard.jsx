/**
 * Restrained institutional ERP KPI summary card.
 * Avoids decorative colored icon backgrounds in favor of crisp hierarchy.
 */
function StatCard({ label, value, caption, icon: Icon }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted">{label}</p>
          <p className="mt-1.5 text-[length:var(--font-size-4xl)] leading-tight font-semibold tracking-tight text-text tabular-nums">
            {value}
          </p>
        </div>
        {Icon && (
          <Icon
            className="h-4 w-4 shrink-0 text-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </div>
      {caption && (
        <p className="mt-2 text-xs text-muted">{caption}</p>
      )}
    </div>
  )
}

export default StatCard

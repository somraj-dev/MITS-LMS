/**
 * Theme-aware institutional container for analytics charts.
 */
export default function ChartCard({ title, subtitle, action, children, className = '' }) {
  return (
    <section className={`rounded-lg border border-border bg-surface ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-3.5">
        <div className="min-w-0">
          <h3 className="text-base font-semibold tracking-tight text-text">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}

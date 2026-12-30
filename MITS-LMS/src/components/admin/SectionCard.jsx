/**
 * Reusable white ERP section container with institutional header bar.
 */
function SectionCard({ title, subtitle, action, children, className = '' }) {
  return (
    <section
      className={`rounded-lg border border-border bg-surface ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <div className="min-w-0">
          <h2 className="text-[17px] font-semibold tracking-tight text-text">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-muted">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}

export default SectionCard

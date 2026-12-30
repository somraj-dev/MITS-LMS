/**
 * Restrained institutional capability card for the MITS-LMS home page.
 */
function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="flex items-start gap-3.5 rounded-lg border border-border bg-surface p-5">
      <div className="mt-0.5 shrink-0 text-secondary">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-text">{title}</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
          {description}
        </p>
      </div>
    </article>
  )
}

export default FeatureCard

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Clean institutional category cards for the four IoT hardware categories.
 */
function CategoryCardsGrid({ categorySummaries, basePath }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {categorySummaries.map((cat) => {
        const Icon = cat.icon
        const target = `${basePath}?category=${encodeURIComponent(cat.id)}`
        return (
          <Link
            key={cat.id}
            to={target}
            className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-4 transition-colors hover:border-secondary/60 hover:bg-surface-muted"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-text">
                    {cat.label}
                  </h3>
                </div>
                <span className="text-xs font-medium text-muted tabular-nums">
                  {cat.itemCount} items
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                {cat.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-2.5 text-xs">
              <span className="text-muted tabular-nums">
                <strong className="font-semibold text-success">
                  {cat.availableUnits}
                </strong>{' '}
                / {cat.totalUnits} avail.
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-primary group-hover:underline">
                <span>Browse</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export default CategoryCardsGrid

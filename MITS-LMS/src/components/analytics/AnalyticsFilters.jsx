import { RotateCcw } from 'lucide-react'
import { DATE_RANGE_OPTIONS } from '../../services/analyticsService'

/**
 * Unified filter bar controlling date range, equipment category, and request status.
 */
export default function AnalyticsFilters({
  dateRange,
  onDateRangeChange,
  category,
  onCategoryChange,
  categories = [],
  status,
  onStatusChange,
  showCategory = true,
  showStatus = true,
  onReset,
}) {
  const hasActiveFilter =
    dateRange !== 'ALL' || category !== 'ALL' || status !== 'ALL'

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Filter analytics by date range"
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
          className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-text focus:border-primary focus:outline-none"
        >
          {DATE_RANGE_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              Range: {opt.label}
            </option>
          ))}
        </select>

        {showCategory && (
          <select
            aria-label="Filter analytics by equipment category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-text focus:border-primary focus:outline-none"
          >
            <option value="ALL">Category: All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        )}

        {showStatus && (
          <select
            aria-label="Filter analytics by request status"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-text focus:border-primary focus:outline-none"
          >
            <option value="ALL">Status: All</option>
            <option value="Pending">Pending</option>
            <option value="Issued">Issued</option>
            <option value="Returned">Returned</option>
            <option value="Overdue">Overdue</option>
            <option value="Rejected">Rejected</option>
          </select>
        )}
      </div>

      {hasActiveFilter && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-strong bg-surface-muted px-3 py-1.5 text-xs font-medium text-text hover:border-primary"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Reset Filters</span>
        </button>
      )}
    </div>
  )
}

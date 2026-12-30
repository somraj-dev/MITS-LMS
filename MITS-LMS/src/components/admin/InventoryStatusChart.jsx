/**
 * Institutional IoT inventory distribution chart (SVG ring + category bars).
 */
function InventoryStatusChart({ summaryStats, categorySummaries }) {
  const total = Math.max(1, summaryStats.totalComponents)
  const segments = [
    {
      label: 'Available Stock',
      value: summaryStats.availableComponents,
      color: '#23845B',
      dotClass: 'bg-success',
    },
    {
      label: 'Currently Borrowed',
      value: summaryStats.currentlyBorrowed,
      color: '#244B73',
      dotClass: 'bg-secondary',
    },
    {
      label: 'Damaged / Unusable',
      value: summaryStats.damagedComponents,
      color: '#B7791F',
      dotClass: 'bg-warning',
    },
  ]

  const radius = 52
  const circumference = 2 * Math.PI * radius
  const segmentArcs = segments.reduce((acc, seg) => {
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].nextOffset : 0
    const length = (seg.value / total) * circumference
    acc.push({
      ...seg,
      pct: Math.round((seg.value / total) * 100),
      length,
      offset: prevOffset,
      nextOffset: prevOffset + length,
    })
    return acc
  }, [])

  const maxCatStock = Math.max(
    1,
    ...categorySummaries.map((c) => c.totalUnits),
  )

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
      <div className="flex flex-col items-center gap-4 sm:flex-row lg:col-span-5">
        <div className="relative h-36 w-36 shrink-0">
          <svg
            viewBox="0 0 140 140"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label="IoT inventory stock status distribution"
          >
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="#E3E7ED"
              strokeWidth="16"
            />
            {segmentArcs.map((seg) => (
              <circle
                key={seg.label}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="16"
                strokeDasharray={`${seg.length} ${circumference}`}
                strokeDashoffset={-seg.offset}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-semibold text-text tabular-nums">
              {summaryStats.totalComponents}
            </span>
            <span className="text-xs font-medium text-muted">
              Total Units
            </span>
          </div>
        </div>

        <ul className="w-full space-y-2.5">
          {segmentArcs.map((seg) => (
            <li
              key={seg.label}
              className="flex items-center justify-between gap-3 text-xs"
            >
              <span className="flex items-center gap-2 text-text">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${seg.dotClass}`}
                  aria-hidden="true"
                />
                {seg.label}
              </span>
              <span className="font-semibold text-text tabular-nums">
                {seg.value} ({seg.pct}%)
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
        <p className="mb-3 text-xs font-semibold text-muted">
          Category Stock & Borrowing Distribution
        </p>
        <div className="space-y-3">
          {categorySummaries.map((cat) => {
            const widthPct = Math.round((cat.totalUnits / maxCatStock) * 100)
            return (
              <div key={cat.id}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-text">
                    {cat.label} ({cat.itemCount} types)
                  </span>
                  <span className="text-muted tabular-nums">
                    {cat.availableUnits} avail · {cat.borrowedUnits} loaned ·{' '}
                    {cat.totalUnits} total
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default InventoryStatusChart

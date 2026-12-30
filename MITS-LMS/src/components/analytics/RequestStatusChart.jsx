import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useTheme } from '../../context/useTheme'
import EmptyState from '../common/EmptyState'
import ChartCard from './ChartCard'

/**
 * Interactive doughnut chart showing borrowing lifecycle / request status distribution.
 * Clicking any segment filters the dashboard by that status.
 */
export default function RequestStatusChart({
  data = [],
  total = 0,
  onSelectStatus,
  title = 'Borrowing Request Distribution',
  subtitle = 'Current lifecycle status of filtered borrowing records',
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const tooltipStyle = {
    backgroundColor: isDark ? '#171B22' : '#FFFFFF',
    border: `1px solid ${isDark ? '#2C323E' : '#EAEAEA'}`,
    borderRadius: '6px',
    fontSize: '12px',
    color: isDark ? '#F3F4F6' : '#171717',
  }

  return (
    <ChartCard title={title} subtitle={subtitle}>
      {data.length === 0 ? (
        <EmptyState
          title="No requests to summarize"
          description="No borrowing records match the active filters."
        />
      ) : (
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
          <div className="relative h-[220px] sm:col-span-6" aria-label={title}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={56}
                  outerRadius={84}
                  paddingAngle={2}
                  onClick={(entry) => onSelectStatus?.(entry.name)}
                  className={onSelectStatus ? 'cursor-pointer' : ''}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold text-text tabular-nums">
                {total}
              </span>
              <span className="text-xs text-muted">Total</span>
            </div>
          </div>

          <ul className="space-y-2 sm:col-span-6">
            {data.map((entry) => (
              <li key={entry.name}>
                <button
                  type="button"
                  onClick={() => onSelectStatus?.(entry.name)}
                  className={`flex w-full items-center justify-between gap-3 rounded-md border border-transparent px-2.5 py-1.5 text-left text-xs transition-colors ${
                    onSelectStatus
                      ? 'cursor-pointer hover:border-border hover:bg-surface-muted'
                      : 'cursor-default'
                  }`}
                >
                  <span className="flex items-center gap-2 text-text">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: entry.color }}
                      aria-hidden="true"
                    />
                    <span className="font-medium">{entry.name}</span>
                  </span>
                  <span className="font-semibold text-text tabular-nums">
                    {entry.value}{' '}
                    <span className="font-normal text-muted">
                      ({entry.percentage}%)
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ChartCard>
  )
}

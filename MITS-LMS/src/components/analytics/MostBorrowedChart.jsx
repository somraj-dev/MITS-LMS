import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useTheme } from '../../context/useTheme'
import { SEMANTIC_COLORS } from '../../services/analyticsService'
import EmptyState from '../common/EmptyState'
import ChartCard from './ChartCard'

/**
 * Horizontal bar chart of most borrowed/requested equipment.
 * Clicking a bar navigates to that component's details page.
 */
export default function MostBorrowedChart({
  data = [],
  limit = '5',
  onLimitChange,
  onSelectComponent,
  title = 'Most Borrowed Equipment',
  subtitle = 'Units requested across recorded borrowing transactions',
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const gridColor = isDark ? '#2C323E' : '#EAEAEA'
  const axisColor = isDark ? '#9CA3AF' : '#666666'
  const tooltipStyle = {
    backgroundColor: isDark ? '#171B22' : '#FFFFFF',
    border: `1px solid ${gridColor}`,
    borderRadius: '6px',
    fontSize: '12px',
    color: isDark ? '#F3F4F6' : '#171717',
  }

  return (
    <ChartCard
      title={title}
      subtitle={subtitle}
      action={
        onLimitChange && (
          <select
            aria-label="Select number of equipment items to display"
            value={limit}
            onChange={(e) => onLimitChange(e.target.value)}
            className="rounded-md border border-border-strong bg-surface px-2.5 py-1 text-xs font-medium text-text focus:outline-none"
          >
            <option value="5">Top 5</option>
            <option value="10">Top 10</option>
            <option value="ALL">All</option>
          </select>
        )
      }
    >
      {data.length === 0 ? (
        <EmptyState
          title="No borrowing transactions"
          description="No equipment requests match the active filters."
        />
      ) : (
        <div
          className="w-full"
          style={{ height: `${Math.max(220, data.length * 42)}px` }}
          aria-label={title}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 4, right: 24, left: 8, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fontSize: 11, fill: axisColor }}
                stroke={gridColor}
              />
              <YAxis
                type="category"
                dataKey="shortName"
                width={150}
                tick={{ fontSize: 11, fill: axisColor }}
                stroke={gridColor}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar
                dataKey="unitsRequested"
                name="Units Requested"
                fill={SEMANTIC_COLORS.activity}
                radius={[0, 4, 4, 0]}
                className={onSelectComponent ? 'cursor-pointer' : ''}
                onClick={(entry) => {
                  if (entry?.componentId && onSelectComponent) {
                    onSelectComponent(entry.componentId)
                  }
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  )
}

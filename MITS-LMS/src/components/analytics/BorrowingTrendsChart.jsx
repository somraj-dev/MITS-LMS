import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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
 * Interactive borrowing activity line chart using actual request dates.
 */
export default function BorrowingTrendsChart({
  data = [],
  title = 'Equipment Borrowing Trends',
  subtitle = 'Daily requests, approved borrowings, and completed returns based on recorded transactions',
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
    <ChartCard title={title} subtitle={subtitle}>
      {data.length === 0 ? (
        <EmptyState
          title="No borrowing records for this filter"
          description="Try expanding the selected date range or resetting category/status filters."
        />
      ) : (
        <div className="h-[280px] w-full" aria-label={title}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 16, left: -12, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: axisColor }}
                stroke={gridColor}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: axisColor }}
                stroke={gridColor}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line
                type="monotone"
                dataKey="requests"
                name="Requests Submitted"
                stroke={SEMANTIC_COLORS.activity}
                strokeWidth={2}
                dot={{ r: 3.5 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="approved"
                name="Approved"
                stroke={SEMANTIC_COLORS.pending}
                strokeWidth={2}
                dot={{ r: 3.5 }}
              />
              <Line
                type="monotone"
                dataKey="returned"
                name="Returned"
                stroke={SEMANTIC_COLORS.available}
                strokeWidth={2}
                dot={{ r: 3.5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  )
}

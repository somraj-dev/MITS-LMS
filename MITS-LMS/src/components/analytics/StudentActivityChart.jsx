import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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
 * Student borrowing activity bar chart derived strictly from actual borrowing records.
 */
export default function StudentActivityChart({
  data = [],
  title = 'Student Borrowing Activity',
  subtitle = 'Requests submitted vs. approved and returned (not a measure of academic performance)',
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
          title="No student activity recorded"
          description="No borrowing transactions match the active filters."
        />
      ) : (
        <div className="h-[280px] w-full" aria-label={title}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 16, left: -12, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="name"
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
              <Bar
                dataKey="requestsSubmitted"
                name="Requests Submitted"
                fill={SEMANTIC_COLORS.activity}
              />
              <Bar
                dataKey="approvedRequests"
                name="Approved"
                fill={SEMANTIC_COLORS.available}
              />
              <Bar
                dataKey="overdueCount"
                name="Overdue"
                fill={SEMANTIC_COLORS.danger}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  )
}

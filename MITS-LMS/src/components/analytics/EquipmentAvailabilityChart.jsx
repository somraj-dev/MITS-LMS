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
 * Stacked bar chart comparing Available, Borrowed, and Damaged unit quantities per category.
 */
export default function EquipmentAvailabilityChart({
  data = [],
  onSelectCategory,
  title = 'Equipment Availability by Category',
  subtitle = 'Physical inventory unit counts (available, currently borrowed, and damaged)',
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
          title="No category inventory available"
          description="No equipment matches the active filter."
        />
      ) : (
        <div className="h-[280px] w-full" aria-label={title}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 16, left: -12, bottom: 4 }}
              onClick={(state) => {
                if (state?.activeLabel && onSelectCategory) {
                  onSelectCategory(state.activeLabel)
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="category"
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
                dataKey="availableQty"
                name="Available Units"
                stackId="stock"
                fill={SEMANTIC_COLORS.available}
                className={onSelectCategory ? 'cursor-pointer' : ''}
              />
              <Bar
                dataKey="borrowedQty"
                name="Borrowed Units"
                stackId="stock"
                fill={SEMANTIC_COLORS.activity}
                className={onSelectCategory ? 'cursor-pointer' : ''}
              />
              <Bar
                dataKey="damagedQty"
                name="Damaged Units"
                stackId="stock"
                fill={SEMANTIC_COLORS.danger}
                className={onSelectCategory ? 'cursor-pointer' : ''}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  )
}

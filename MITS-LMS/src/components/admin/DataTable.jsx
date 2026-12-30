import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

/**
 * Reusable institutional ERP table with live keyword search and dropdown filters.
 */
function DataTable({
  columns,
  rows,
  rowKey = 'id',
  searchKeys = [],
  searchPlaceholder = 'Search records...',
  filters = [],
  initialFilters = {},
  emptyMessage = 'No matching records found.',
}) {
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState(initialFilters)

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase()

    return rows.filter((row) => {
      const matchesFilters = filters.every((filter) => {
        const selected = filterValues[filter.key]
        if (!selected || selected === 'ALL') return true
        return String(row[filter.key]) === selected
      })

      if (!matchesFilters) return false
      if (!q || searchKeys.length === 0) return true

      return searchKeys.some((key) =>
        String(row[key] ?? '')
          .toLowerCase()
          .includes(q),
      )
    })
  }, [filterValues, filters, query, rows, searchKeys])

  return (
    <div>
      {(searchKeys.length > 0 || filters.length > 0) && (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {searchKeys.length > 0 && (
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full rounded-md border border-border-strong bg-surface py-2 pr-3 pl-9 text-xs text-text placeholder-muted focus:border-secondary focus:outline-none sm:text-sm"
              />
            </div>
          )}

          {filters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((filter) => (
                <select
                  key={filter.key}
                  aria-label={filter.label}
                  value={filterValues[filter.key] ?? 'ALL'}
                  onChange={(e) =>
                    setFilterValues((prev) => ({
                      ...prev,
                      [filter.key]: e.target.value,
                    }))
                  }
                  className="rounded-md border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-text focus:border-secondary focus:outline-none"
                >
                  <option value="ALL">{filter.label}: All</option>
                  {filter.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="erp-table-scroll overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full divide-y divide-border text-left text-sm">
          <thead className="bg-surface-muted">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-4 py-2.5 text-xs font-semibold text-muted whitespace-nowrap ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface">
            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-sm text-muted"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr key={row[rowKey]} className="hover:bg-surface-muted/70">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-xs text-text sm:text-sm ${
                        col.align === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-2.5 text-xs text-muted">
        Showing <span className="font-medium text-text">{filteredRows.length}</span> of{' '}
        <span className="font-medium text-text">{rows.length}</span> records
      </p>
    </div>
  )
}

export default DataTable

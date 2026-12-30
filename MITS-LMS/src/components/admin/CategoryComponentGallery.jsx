import { Box, LayoutGrid, List, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { IOT_CATEGORIES } from '../../data/adminNavigation'
import { getEquipment3DConfig } from '../../data/equipment3dRegistry'
import EmptyState from '../common/EmptyState'
import ComponentCard from './ComponentCard'
import StatusBadge from './StatusBadge'

/**
 * Hardware catalogue gallery supporting category grouping, search, availability
 * filtering, sorting, and Grid/List view toggle.
 */
function CategoryComponentGallery({
  components,
  activeCategory = 'ALL',
  detailBasePath,
  canEdit = false,
  canDelete = false,
  canRequest = false,
  onEdit,
  onDelete,
  onRequest,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = components.filter((cmp) => {
      if (activeCategory !== 'ALL' && cmp.category !== activeCategory) {
        return false
      }
      if (statusFilter !== 'ALL' && cmp.status !== statusFilter) {
        return false
      }
      if (!q) return true
      return (
        cmp.name.toLowerCase().includes(q) ||
        cmp.sku.toLowerCase().includes(q) ||
        cmp.category.toLowerCase().includes(q) ||
        (cmp.description || '').toLowerCase().includes(q)
      )
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'available_desc') return b.availableQty - a.availableQty
      if (sortBy === 'available_asc') return a.availableQty - b.availableQty
      if (sortBy === 'sku') return a.sku.localeCompare(b.sku)
      return a.name.localeCompare(b.name)
    })
  }, [activeCategory, components, searchQuery, sortBy, statusFilter])

  const visibleCategories = useMemo(() => {
    const categoriesToShow =
      activeCategory === 'ALL'
        ? IOT_CATEGORIES
        : IOT_CATEGORIES.filter((c) => c.id === activeCategory)

    return categoriesToShow
      .map((cat) => ({
        category: cat,
        items: filteredComponents.filter((c) => c.category === cat.id),
      }))
      .filter((group) => group.items.length > 0)
  }, [activeCategory, filteredComponents])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, SKU, or specification..."
            aria-label="Search components"
            className="w-full rounded-md border border-border-strong bg-surface py-2 pr-3 pl-9 text-xs text-text placeholder-muted focus:border-secondary focus:outline-none sm:text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter components by availability"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-text focus:border-secondary focus:outline-none"
          >
            <option value="ALL">Availability: All</option>
            <option value="Available">Available</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

          <select
            aria-label="Sort components"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-md border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-text focus:border-secondary focus:outline-none"
          >
            <option value="name">Sort: Name (A–Z)</option>
            <option value="sku">Sort: SKU</option>
            <option value="available_desc">Sort: Most Available</option>
            <option value="available_asc">Sort: Least Available</option>
          </select>

          <div
            className="inline-flex rounded-md border border-border-strong bg-surface p-0.5"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Grid view"
              className={`cursor-pointer rounded p-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-primary text-on-primary'
                  : 'text-muted hover:text-text'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              aria-label="List view"
              className={`cursor-pointer rounded p-1.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary text-on-primary'
                  : 'text-muted hover:text-text'
              }`}
            >
              <List className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {visibleCategories.length === 0 ? (
        <EmptyState
          title="No matching equipment"
          description="Try adjusting your search term, category tab, or availability filter."
        />
      ) : viewMode === 'list' ? (
        <div className="erp-table-scroll overflow-x-auto rounded-lg border border-border">
          <table className="min-w-full divide-y divide-border text-left text-sm">
            <thead className="bg-surface-muted">
              <tr>
                <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                  Equipment
                </th>
                <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                  SKU
                </th>
                <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                  Category
                </th>
                <th className="px-4 py-2.5 text-center text-xs font-semibold text-muted">
                  3D
                </th>
                <th className="px-4 py-2.5 text-right text-xs font-semibold text-muted">
                  Available / Total
                </th>
                <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                  Status
                </th>
                <th className="px-4 py-2.5 text-right text-xs font-semibold text-muted">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {filteredComponents.map((cmp) => {
                const cfg = getEquipment3DConfig(cmp)
                return (
                  <tr key={cmp.id} className="hover:bg-surface-muted/70">
                    <td className="px-4 py-3">
                      <Link
                        to={`${detailBasePath}/${cmp.id}`}
                        className="font-medium text-text hover:text-secondary hover:underline"
                      >
                        {cmp.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted">
                      {cmp.sku}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">
                      {cmp.category}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {cfg.hasDedicatedModel ? (
                        <Box
                          className="mx-auto h-3.5 w-3.5 text-secondary"
                          strokeWidth={1.75}
                          aria-label="3D model available"
                        />
                      ) : (
                        <span className="text-xs text-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right text-xs font-semibold text-text tabular-nums">
                      <span
                        className={
                          cmp.availableQty > 0 ? 'text-success' : 'text-danger'
                        }
                      >
                        {cmp.availableQty}
                      </span>{' '}
                      / {cmp.totalQty}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={cmp.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`${detailBasePath}/${cmp.id}`}
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleCategories.map(({ category, items }) => {
            const Icon = category.icon
            return (
              <div key={category.id} className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 text-secondary"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-text">
                      {category.label}
                    </h3>
                  </div>
                  <span className="text-xs text-muted tabular-nums">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((component) => (
                    <ComponentCard
                      key={component.id}
                      component={component}
                      detailPath={`${detailBasePath}/${component.id}`}
                      canEdit={canEdit}
                      canDelete={canDelete}
                      canRequest={canRequest}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onRequest={onRequest}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CategoryComponentGallery

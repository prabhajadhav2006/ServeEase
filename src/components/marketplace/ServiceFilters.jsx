import { MapPin, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { SERVICE_CITY } from '../../data/dhuleLocalities.js'
import LocalityDropdown from './LocalityDropdown.jsx'

export default function ServiceFilters({
  categories,
  selectedCategory,
  selectedLocality,
  hasActiveFilters,
  onCategoryChange,
  onLocalityChange,
  onReset,
}) {
  return (
    <aside
      className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] p-5"
      aria-label="Filter services"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 text-navy">
          <SlidersHorizontal className="h-4 w-4 text-action" />
          <h2 className="text-sm font-bold">Filters</h2>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-action hover:text-action-hover transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Fixed City Scope */}
      <div className="mt-5 rounded-xl bg-canvas border border-slate-200/70 px-3 py-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
          <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
          <span>{SERVICE_CITY.displayName}</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Fixed
        </span>
      </div>

      {/* Category Filter */}
      <div className="mt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">
          Category
        </p>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onCategoryChange('')}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
              !selectedCategory
                ? 'bg-navy text-white shadow-xs'
                : 'text-slate-700 hover:bg-canvas hover:text-navy'
            }`}
          >
            <span>All Categories</span>
          </button>

          {categories.map((category) => {
            const isActive = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-navy text-white shadow-xs'
                    : 'text-slate-700 hover:bg-canvas hover:text-navy'
                }`}
              >
                <span className="truncate">{category.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dhule Locality Filter */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between gap-2 mb-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
            Dhule Locality
          </p>
          {selectedLocality && (
            <button
              type="button"
              onClick={() => onLocalityChange('')}
              className="text-[11px] font-semibold text-action hover:text-action-hover cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <LocalityDropdown
          id="filter-locality"
          value={selectedLocality}
          onChange={onLocalityChange}
          placeholder="All Dhule localities"
          variant="bordered"
        />
      </div>

      <p className="mt-6 pt-4 border-t border-slate-100 text-[11px] leading-relaxed text-slate-500">
        ServeEase currently operates only in {SERVICE_CITY.displayName}. Demo
        listings appear only in their configured localities.
      </p>
    </aside>
  )
}

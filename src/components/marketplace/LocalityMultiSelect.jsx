import { useMemo, useState } from 'react'
import { Check, MapPin, Search, X } from 'lucide-react'
import {
  DHULE_LOCALITIES,
  SERVICE_CITY,
  getLocalityLabel,
  searchLocalities,
} from '../../data/dhuleLocalities.js'

export default function LocalityMultiSelect({
  selectedIds = [],
  onChange,
  error = '',
}) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLocalities = useMemo(
    () => searchLocalities(searchTerm),
    [searchTerm]
  )

  const toggleLocality = (localityId) => {
    if (selectedIds.includes(localityId)) {
      onChange?.(selectedIds.filter((id) => id !== localityId))
    } else {
      onChange?.([...selectedIds, localityId])
    }
  }

  const handleSelectAll = () => {
    onChange?.(DHULE_LOCALITIES.map((item) => item.id))
  }

  const handleClearAll = () => {
    onChange?.([])
  }

  return (
    <div className="space-y-3">
      {/* Fixed City Read-only Indicator */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-accent shrink-0" />
          <span className="font-semibold text-navy">
            {SERVICE_CITY.displayName}, {SERVICE_CITY.country}
          </span>
        </div>
        <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shrink-0">
          Fixed city
        </span>
      </div>

      {/* Selected Pills */}
      {selectedIds.length > 0 && (
        <div className="flex flex-wrap gap-1.5" aria-label="Selected localities">
          {selectedIds.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => toggleLocality(id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-1 text-xs font-semibold text-navy hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <span>{getLocalityLabel(id)}</span>
              <X className="h-3 w-3 text-action" />
            </button>
          ))}
        </div>
      )}

      {/* Search + Checkboxes Panel */}
      <div
        className={`rounded-2xl border bg-white overflow-hidden ${
          error ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-2.5 bg-canvas/60">
          <label className="flex flex-1 min-w-[180px] items-center gap-2 rounded-xl bg-white border border-slate-200 px-2.5 py-2 focus-within:ring-2 focus-within:ring-action">
            <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="sr-only">Filter Dhule localities</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Dhule localities..."
              className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="text-slate-400 hover:text-navy cursor-pointer"
                aria-label="Clear locality search"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </label>

          <div className="flex items-center gap-2 text-xs font-semibold px-1">
            <button
              type="button"
              onClick={handleSelectAll}
              className="text-action hover:text-action-hover cursor-pointer"
            >
              Select all
            </button>
            <span className="text-slate-300">|</span>
            <button
              type="button"
              onClick={handleClearAll}
              className="text-slate-500 hover:text-navy cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="max-h-56 overflow-y-auto p-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {filteredLocalities.length === 0 ? (
            <p className="col-span-full py-6 text-center text-xs text-slate-500">
              No matching localities inside {SERVICE_CITY.displayName}.
            </p>
          ) : (
            filteredLocalities.map((locality) => {
              const checked = selectedIds.includes(locality.id)
              return (
                <button
                  key={locality.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleLocality(locality.id)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    checked
                      ? 'bg-blue-50/70 border-action/50 text-navy font-semibold'
                      : 'bg-white border-slate-200/80 text-slate-700 hover:bg-canvas font-medium'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'bg-action border-action text-white'
                        : 'bg-white border-slate-300'
                    }`}
                    aria-hidden="true"
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <span className="truncate">{locality.label}</span>
                </button>
              )
            })
          )}
        </div>

        <div className="border-t border-slate-100 bg-canvas/60 px-3 py-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>
            {selectedIds.length} of {DHULE_LOCALITIES.length} Dhule{' '}
            {selectedIds.length === 1 ? 'locality' : 'localities'} selected
          </span>
          <span>Dhule city only</span>
        </div>
      </div>

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

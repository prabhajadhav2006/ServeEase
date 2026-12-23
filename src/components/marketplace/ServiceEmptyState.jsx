import { RotateCcw, SearchX } from 'lucide-react'
import { SERVICE_CITY } from '../../data/dhuleLocalities.js'

export default function ServiceEmptyState({
  query,
  localityLabel,
  onReset,
}) {
  const details = [
    query ? `"${query}"` : null,
    localityLabel ? `in ${localityLabel}, ${SERVICE_CITY.name}` : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] px-6 py-16 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas border border-slate-200/80 text-navy">
        <SearchX className="h-6 w-6" />
      </span>

      <h3 className="mt-5 text-xl font-bold text-navy">
        No matching demo services found
      </h3>

      <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
        {details
          ? `We couldn't find any demonstration listings matching ${details} with the selected filters.`
          : `No demonstration listings match your current filters inside ${SERVICE_CITY.displayName}.`}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl bg-action px-5 py-2.5 text-sm font-semibold text-white hover:bg-action-hover transition-colors shadow-sm cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Clear filters</span>
        </button>
      </div>
    </div>
  )
}

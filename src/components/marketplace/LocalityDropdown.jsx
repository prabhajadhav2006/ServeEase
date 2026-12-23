import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown, MapPin, Search, X } from 'lucide-react'
import {
  SERVICE_CITY,
  getLocalityById,
  searchLocalities,
} from '../../data/dhuleLocalities.js'

export default function LocalityDropdown({
  value = '',
  onChange,
  placeholder = 'All Dhule localities',
  variant = 'inline',
  showCityBadge = false,
  id,
}) {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  const selectedLocality = useMemo(() => getLocalityById(value), [value])
  const filteredLocalities = useMemo(
    () => searchLocalities(searchTerm),
    [searchTerm]
  )

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false)
        setSearchTerm('')
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setSearchTerm('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleOpen = () => {
    setOpen(true)
    setTimeout(() => {
      inputRef.current?.focus()
    }, 0)
  }

  const handleSelect = (localityId) => {
    onChange?.(localityId)
    setOpen(false)
    setSearchTerm('')
  }

  const handleClear = (event) => {
    event.stopPropagation()
    onChange?.('')
    setSearchTerm('')
  }

  const isInline = variant === 'inline'

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={id ? `${id}-listbox` : undefined}
        onClick={() => (open ? setOpen(false) : handleOpen())}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            if (open) setOpen(false)
            else handleOpen()
          }
        }}
        tabIndex={0}
        className={`flex items-center justify-between gap-2 w-full cursor-pointer transition-colors focus:outline-none ${
          isInline
            ? 'px-4 py-3 sm:py-2.5 rounded-xl hover:bg-slate-50/70 focus-visible:ring-2 focus-visible:ring-action'
            : 'px-3 py-2.5 rounded-xl border border-slate-200 bg-canvas hover:border-slate-300 focus-visible:ring-2 focus-visible:ring-action'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <MapPin className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-accent shrink-0" />
          <div className="min-w-0 text-left">
            {showCityBadge && (
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none mb-0.5">
                {SERVICE_CITY.shortLabel}
              </span>
            )}
            <span
              className={`block truncate text-sm ${
                selectedLocality
                  ? 'font-semibold text-navy'
                  : 'text-slate-500 font-normal'
              }`}
            >
              {selectedLocality ? selectedLocality.label : placeholder}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear locality filter"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200/80 hover:text-navy transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
              open ? 'rotate-180 text-navy' : ''
            }`}
          />
        </div>
      </div>

      {open && (
        <div
          className={`absolute z-50 mt-2 w-full min-w-[260px] rounded-2xl bg-white border border-slate-200/90 shadow-[var(--shadow-elevated)] overflow-hidden ${
            isInline ? 'sm:left-0' : 'left-0'
          }`}
        >
          <div className="p-2.5 border-b border-slate-100 bg-canvas/70">
            <div className="flex items-center justify-between gap-2 mb-2 px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                City: {SERVICE_CITY.displayName}
              </span>
              <span className="text-[10px] font-semibold text-slate-400">
                Fixed
              </span>
            </div>
            <label className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-2.5 py-2 focus-within:ring-2 focus-within:ring-action">
              <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="sr-only">Search Dhule localities</span>
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search locality (e.g. Deopur)..."
                className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="text-slate-400 hover:text-navy cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </label>
          </div>

          <ul
            id={id ? `${id}-listbox` : undefined}
            role="listbox"
            className="max-h-60 overflow-y-auto p-1.5"
          >
            <li>
              <button
                type="button"
                role="option"
                aria-selected={!value}
                onClick={() => handleSelect('')}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  !value
                    ? 'bg-blue-50 text-action font-semibold'
                    : 'text-slate-700 hover:bg-canvas'
                }`}
              >
                <span>All Dhule localities</span>
                {!value && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            </li>

            {filteredLocalities.length === 0 ? (
              <li className="px-3 py-5 text-center text-xs text-slate-500">
                No matching Dhule locality found. ServeEase currently covers
                selected localities within {SERVICE_CITY.displayName} only.
              </li>
            ) : (
              filteredLocalities.map((locality) => {
                const isSelected = value === locality.id
                return (
                  <li key={locality.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(locality.id)}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 text-action font-semibold'
                          : 'text-slate-700 hover:bg-canvas font-medium'
                      }`}
                    >
                      <span className="truncate">{locality.label}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}

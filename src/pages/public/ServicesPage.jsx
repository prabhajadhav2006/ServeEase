import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowUpDown,
  ChevronRight,
  Info,
  MapPin,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import HeroSearch from '../../components/marketplace/HeroSearch.jsx'
import ServiceCard from '../../components/marketplace/ServiceCard.jsx'
import ServiceFilters from '../../components/marketplace/ServiceFilters.jsx'
import ServiceEmptyState from '../../components/marketplace/ServiceEmptyState.jsx'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import { DEMO_NOTICE } from '../../data/demoMarketplaceData.js'
import {
  SERVICE_CITY,
  getLocalityLabel,
  resolveLocalityId,
} from '../../data/dhuleLocalities.js'
import { getCategories, getServices } from '../../services/marketplaceService.js'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default order' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
]

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [services, setServices] = useState([])
  const [totalDemoCount, setTotalDemoCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const query = searchParams.get('q') || ''
  const rawLocalityParam =
    searchParams.get('locality') ||
    searchParams.get('location') ||
    searchParams.get('area') ||
    ''
  const resolvedLocality = rawLocalityParam
    ? resolveLocalityId(rawLocalityParam)
    : ''
  const category = searchParams.get('category') || ''
  const sort = searchParams.get('sort') || 'default'

  useEffect(() => {
    let active = true
    Promise.all([getCategories(), getServices()]).then(
      ([categoryData, allServices]) => {
        if (!active) return
        setCategories(categoryData)
        setTotalDemoCount(allServices.length)
      }
    )
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true
    getServices({
      query,
      locality: rawLocalityParam,
      category,
      sort,
    }).then((data) => {
      if (!active) return
      setServices(data)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [query, rawLocalityParam, category, sort])

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams)
    // Normalize legacy location/area params to centralized locality ID
    if ('locality' in updates) {
      next.delete('location')
      next.delete('area')
    }
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || (key === 'sort' && value === 'default')) {
        next.delete(key)
      } else {
        next.set(key, value)
      }
    })
    setSearchParams(next, { replace: false })
  }

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: false })
    setMobileFiltersOpen(false)
  }

  const handleSearchSubmit = ({ query: nextQuery, locality: nextLocality }) => {
    updateParams({ q: nextQuery, locality: nextLocality })
  }

  const selectedCategoryName =
    categories.find((item) => item.id === category)?.name || category

  const selectedLocalityLabel = rawLocalityParam
    ? resolvedLocality
      ? getLocalityLabel(resolvedLocality)
      : rawLocalityParam
    : ''

  const activeChips = [
    query ? { key: 'q', label: `Search: "${query}"` } : null,
    category ? { key: 'category', label: `Category: ${selectedCategoryName}` } : null,
    rawLocalityParam
      ? { key: 'locality', label: `Locality: ${selectedLocalityLabel}` }
      : null,
  ].filter(Boolean)

  const hasActiveFilters = activeChips.length > 0

  return (
    <div className="w-full">
      {/* Header & Search Band */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <nav
            className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-5"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-navy font-semibold">Services</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
                  Service Catalog
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-canvas border border-slate-200/90 px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                  <MapPin className="h-3 w-3 text-accent" />
                  <span>{SERVICE_CITY.displayName}</span>
                </span>
                <DemoBadge label="Demonstration data" />
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Browse local services in {SERVICE_CITY.name}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                Search by task, select a locality in {SERVICE_CITY.displayName},
                narrow results by category, and inspect listing details before
                live booking launches.
              </p>
            </div>
          </div>

          <div className="mt-7">
            <HeroSearch
              key={`${query}|${resolvedLocality}`}
              initialQuery={query}
              initialLocality={resolvedLocality}
              onSearch={handleSearchSubmit}
              fullWidth
            />
          </div>

          <p className="mt-4 inline-flex items-start sm:items-center gap-2 text-xs text-slate-500">
            <Info className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>{DEMO_NOTICE}</span>
          </p>
        </div>
      </section>

      {/* Filter & Results Workspace */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* Mobile/Tablet Quick Category Pills */}
        <div className="lg:hidden mb-5">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => updateParams({ category: '' })}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                !category
                  ? 'bg-navy border-navy text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-navy'
              }`}
            >
              All
            </button>
            {categories.map((item) => {
              const isActive = category === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateParams({ category: item.id })}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-navy border-navy text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-navy'
                  }`}
                >
                  {item.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Desktop Left Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24">
            <ServiceFilters
              categories={categories}
              selectedCategory={category}
              selectedLocality={resolvedLocality}
              hasActiveFilters={hasActiveFilters}
              onCategoryChange={(nextCategory) =>
                updateParams({ category: nextCategory })
              }
              onLocalityChange={(nextLocality) =>
                updateParams({ locality: nextLocality })
              }
              onReset={handleResetFilters}
            />
          </div>

          {/* Results Column */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] px-4 py-3.5 mb-6">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <p className="text-sm text-slate-600">
                  Showing{' '}
                  <span className="font-bold text-navy">{services.length}</span>
                  {totalDemoCount > 0 ? ` of ${totalDemoCount}` : ''} demo{' '}
                  {services.length === 1 ? 'listing' : 'listings'}
                </p>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                  className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-canvas px-3 py-1.5 text-xs font-semibold text-navy hover:border-navy transition-colors cursor-pointer"
                  aria-expanded={mobileFiltersOpen}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-action" />
                  <span>{mobileFiltersOpen ? 'Hide filters' : 'Filters'}</span>
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 shrink-0">
                <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                <span>Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => updateParams({ sort: e.target.value })}
                  className="rounded-xl border border-slate-200 bg-canvas px-3 py-1.5 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-action cursor-pointer"
                  aria-label="Sort services"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Collapsible Mobile Filters */}
            {mobileFiltersOpen && (
              <div className="lg:hidden mb-6">
                <ServiceFilters
                  categories={categories}
                  selectedCategory={category}
                  selectedLocality={resolvedLocality}
                  hasActiveFilters={hasActiveFilters}
                  onCategoryChange={(nextCategory) => {
                    updateParams({ category: nextCategory })
                    setMobileFiltersOpen(false)
                  }}
                  onLocalityChange={(nextLocality) =>
                    updateParams({ locality: nextLocality })
                  }
                  onReset={handleResetFilters}
                />
              </div>
            )}

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => updateParams({ [chip.key]: '' })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200/90 px-3 py-1 text-xs font-medium text-navy hover:border-action/60 hover:text-action transition-colors cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3.5 w-3.5 text-slate-400" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-2 py-1 text-xs font-semibold text-action hover:text-action-hover transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Results Grid / Empty State */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="h-96 rounded-2xl bg-white border border-slate-200/70 animate-pulse"
                    aria-hidden="true"
                  />
                ))}
              </div>
            ) : services.length === 0 ? (
              <ServiceEmptyState
                query={query}
                localityLabel={selectedLocalityLabel}
                onReset={handleResetFilters}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

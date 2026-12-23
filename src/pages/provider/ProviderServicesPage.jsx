import { useEffect, useState } from 'react'
import { Info, MapPin, Plus } from 'lucide-react'
import LocalityMultiSelect from '../../components/marketplace/LocalityMultiSelect.jsx'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import {
  SERVICE_CITY,
  getLocalityLabels,
} from '../../data/dhuleLocalities.js'
import { getCategories, getServices } from '../../services/marketplaceService.js'

export default function ProviderServicesPage() {
  const [categories, setCategories] = useState([])
  const [draftServices, setDraftServices] = useState([])
  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [startingPrice, setStartingPrice] = useState('')
  const [localityIds, setLocalityIds] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([getCategories(), getServices()]).then(
      ([categoryData, serviceData]) => {
        if (!active) return
        setCategories(categoryData)
        setDraftServices(serviceData.slice(0, 3))
      }
    )
    return () => {
      active = false
    }
  }, [])

  const handleAddDraft = (event) => {
    event.preventDefault()
    if (!title.trim() || !categoryId || localityIds.length === 0) {
      setError(
        `Enter a service title, category, and at least one locality in ${SERVICE_CITY.displayName}.`
      )
      return
    }

    const numericPrice = Number(startingPrice)
    const newEntry = {
      id: `draft-${Date.now()}`,
      title: title.trim(),
      categoryId,
      categoryName:
        categories.find((c) => c.id === categoryId)?.name || categoryId,
      cityId: SERVICE_CITY.id,
      localityIds,
      startingPrice:
        Number.isFinite(numericPrice) && numericPrice > 0 ? numericPrice : 0,
      isDemo: true,
      isDraftPreview: true,
    }

    setDraftServices((prev) => [newEntry, ...prev])
    setTitle('')
    setCategoryId('')
    setStartingPrice('')
    setLocalityIds([])
    setError('')
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-navy">
              Provider Service Management
            </h1>
            <DemoBadge label="Preview UI" />
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            Configure service coverage strictly within{' '}
            <span className="font-semibold text-navy">
              {SERVICE_CITY.displayName}
            </span>
            . Listings only appear for the localities selected below.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy shadow-xs">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          <span>Fixed City: {SERVICE_CITY.displayName}</span>
        </span>
      </div>

      <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
        <Info className="h-4 w-4 text-action shrink-0 mt-0.5" />
        <span>
          Changes made here stay in browser memory for preview only and do not
          persist to a database until the backend API is connected.
        </span>
      </div>

      {/* Add Session-Only Draft Service */}
      <form
        onSubmit={handleAddDraft}
        className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] p-6 space-y-5"
      >
        <h2 className="text-base font-bold text-navy">
          Add sample service listing (session preview)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label
              htmlFor="service-title"
              className="block text-xs font-semibold text-navy mb-1.5"
            >
              Service title
            </label>
            <input
              id="service-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Ceiling Fan Setup"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-action"
            />
          </div>

          <div>
            <label
              htmlFor="service-category"
              className="block text-xs font-semibold text-navy mb-1.5"
            >
              Category
            </label>
            <select
              id="service-category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-action cursor-pointer"
            >
              <option value="">Choose category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="service-price"
              className="block text-xs font-semibold text-navy mb-1.5"
            >
              Sample base price (₹)
            </label>
            <input
              id="service-price"
              type="number"
              min="0"
              value={startingPrice}
              onChange={(e) => setStartingPrice(e.target.value)}
              placeholder="e.g. 499"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-action"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-navy mb-2">
            Covered Dhule localities (select all that apply)
          </p>
          <LocalityMultiSelect
            selectedIds={localityIds}
            onChange={setLocalityIds}
            error={error}
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-action px-5 py-2.5 text-sm font-semibold text-white hover:bg-action-hover transition-colors shadow-sm cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Preview Listing</span>
        </button>
      </form>

      {/* Current Preview Listings */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-navy">
          Configured demo listings ({draftServices.length})
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {draftServices.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-navy">{item.title}</h3>
                  <DemoBadge
                    label={item.isDraftPreview ? 'Session draft' : 'Demo listing'}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {item.categoryName} &middot; {SERVICE_CITY.displayName}
                  {item.startingPrice > 0
                    ? ` · Example base: ₹${item.startingPrice.toLocaleString('en-IN')} (demo)`
                    : ''}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {getLocalityLabels(item.localityIds).map((label) => (
                    <span
                      key={label}
                      className="rounded-lg bg-canvas border border-slate-200/70 px-2.5 py-1 text-xs font-medium text-navy"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

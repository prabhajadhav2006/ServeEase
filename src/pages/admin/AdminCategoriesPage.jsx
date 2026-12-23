
import { useState } from 'react'
import {
  Search,
  Info,
  MapPin,
  Sparkles,
  Droplets,
  Zap,
  Wind,
  Hammer,
  Paintbrush,
  Tags,
} from 'lucide-react'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import { SERVICE_CITY } from '../../data/dhuleLocalities.js'

const categories = [
  {
    name: 'Home Cleaning',
    description: 'Cleaning and maintenance services for homes.',
    icon: Sparkles,
  },
  {
    name: 'Plumbing',
    description: 'Water supply, pipe repairs and plumbing work.',
    icon: Droplets,
  },
  {
    name: 'Electrical',
    description: 'Electrical repairs, fittings and installations.',
    icon: Zap,
  },
  {
    name: 'AC & Appliances',
    description: 'Air conditioner and home appliance services.',
    icon: Wind,
  },
  {
    name: 'Carpentry',
    description: 'Furniture repairs and carpentry work.',
    icon: Hammer,
  },
  {
    name: 'Home Painting',
    description: 'Interior and exterior home painting services.',
    icon: Paintbrush,
  },
]

export default function AdminCategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section className="max-w-7xl space-y-6">
      {/* Heading */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-navy">
              Manage Categories
            </h1>
            <DemoBadge label="Preview UI" />
          </div>
          <p className="mt-1 text-sm text-slate-500">
            View and organize the service categories available on ServeEase.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600">
          <MapPin className="h-4 w-4 text-action" />
          {SERVICE_CITY.displayName}, {SERVICE_CITY.country}
        </div>
      </div>

      {/* Preview notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-action" />
        <div>
          <p className="text-sm font-semibold text-navy">
            Frontend preview only
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Category management is currently displayed as a frontend
            preview. Adding, editing and removing categories will be
            available after backend integration.
          </p>
        </div>
      </div>

      {/* Category directory */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-navy">
              Service Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Browse the categories currently defined for the marketplace.
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
            {categories.length} categories
          </span>
        </div>

        {/* Search */}
        <div className="relative mt-5 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-action focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Cards */}
        {filteredCategories.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCategories.map((category) => {
              const Icon = category.icon

              return (
                <article
                  key={category.name}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-action transition group-hover:bg-action group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>

                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                      Available
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-navy">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {category.description}
                  </p>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              <Tags className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-semibold text-navy">
              No categories found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try searching with a different category name.
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500">
        Category availability shown for {SERVICE_CITY.displayName} only.
        Management actions require backend integration.
      </p>
    </section>
  )
}

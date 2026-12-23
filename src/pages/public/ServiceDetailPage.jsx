import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  Hammer,
  Info,
  MapPin,
  PaintRoller,
  SearchX,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import { DEMO_NOTICE } from '../../data/demoMarketplaceData.js'
import {
  SERVICE_CITY,
  formatLocalityCoverage,
  getLocalityLabels,
} from '../../data/dhuleLocalities.js'
import { getServiceById } from '../../services/marketplaceService.js'

const iconMap = {
  Sparkles,
  Droplets,
  Zap,
  Wind,
  Hammer,
  PaintRoller,
}

export default function ServiceDetailPage() {
  const { serviceId } = useParams()
  const [state, setState] = useState({
    loadedId: null,
    service: null,
  })

  useEffect(() => {
    let active = true
    getServiceById(serviceId).then((data) => {
      if (!active) return
      setState({ loadedId: serviceId, service: data })
    })
    return () => {
      active = false
    }
  }, [serviceId])

  const loading = state.loadedId !== serviceId
  const service = state.service

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="h-8 w-48 rounded-lg bg-slate-200/70 animate-pulse mb-6"
          aria-hidden="true"
        />
        <div
          className="h-96 rounded-2xl bg-white border border-slate-200/80 animate-pulse"
          aria-hidden="true"
        />
      </div>
    )
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] px-6 py-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas border border-slate-200/80 text-navy">
            <SearchX className="h-6 w-6" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-navy">
            Service listing not found
          </h1>
          <p className="mt-2.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            The requested demonstration service does not exist or may have been
            moved. Return to the catalog to browse available sample listings.
          </p>
          <div className="mt-7">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-action px-5 py-2.5 text-sm font-semibold text-white hover:bg-action-hover transition-colors shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Browse all services</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const Icon = iconMap[service.iconName] || Sparkles

  return (
    <div className="w-full">
      {/* Top Breadcrumb Bar */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <nav
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link to="/services" className="hover:text-navy transition-colors">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link
              to={`/services?category=${service.categoryId}`}
              className="hover:text-navy transition-colors"
            >
              {service.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-navy font-semibold">{service.title}</span>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-action transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to services</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Hero Visual Card */}
            <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                {service.image ? (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-navy via-navy-soft to-[#1c3d68] p-8 sm:p-12 flex items-end justify-end relative overflow-hidden">
                    <div
                      className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
                      aria-hidden="true"
                    />
                    <div className="flex items-end gap-4" aria-hidden="true">
                      <div className="w-16 h-32 rounded-t-2xl bg-white/95 shadow-lg flex flex-col justify-end p-2">
                        <span className="h-2 w-8 rounded-full bg-slate-200" />
                      </div>
                      <div className="w-16 h-44 rounded-t-2xl bg-[#F4A340] shadow-lg flex flex-col justify-end p-2">
                        <span className="h-2 w-8 rounded-full bg-navy/25" />
                      </div>
                      <div className="w-16 h-38 rounded-t-2xl bg-[#DBEAFE] shadow-lg flex flex-col justify-end p-2">
                        <span className="h-2 w-8 rounded-full bg-action/30" />
                      </div>
                      <div className="w-16 h-28 rounded-t-2xl bg-slate-200 shadow-lg flex flex-col justify-end p-2">
                        <span className="h-2 w-8 rounded-full bg-slate-400/40" />
                      </div>
                    </div>
                  </div>
                )}

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur-sm">
                  <Icon className="h-4 w-4 text-action" />
                  <span>{service.categoryName}</span>
                </span>

                <div className="absolute right-4 top-4">
                  <DemoBadge label="Demo listing" tone="dark" />
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-navy">
                  {service.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-accent shrink-0" />
                    <span>
                      {formatLocalityCoverage(service.localityIds)} &middot;{' '}
                      {SERVICE_CITY.displayName}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{service.durationLabel}</span>
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            </div>

            {/* Included Tasks */}
            <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy">
                What&apos;s typically included (demo scope)
              </h2>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.includedTasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-start gap-2.5 rounded-xl bg-canvas border border-slate-200/60 p-3.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-action shrink-0 mt-0.5" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>

              {service.scopeNotes?.length > 0 && (
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">
                    Scope notes
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {service.scopeNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sample Provider Card */}
            <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-lg font-bold text-navy">
                  Sample provider listing
                </h2>
                <DemoBadge label="Demo provider" />
              </div>

              <div className="flex items-start gap-4">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${service.providerAccentBg}`}
                  aria-hidden="true"
                >
                  {service.providerInitials}
                </span>
                <div>
                  <h3 className="text-base font-bold text-navy">
                    {service.providerName}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {SERVICE_CITY.displayName} &middot;{' '}
                    {getLocalityLabels(service.localityIds).join(', ')}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Placeholder provider profile used to preview how service
                    offerings connect to provider records once the backend API
                    is active.
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {service.localityIds.map((localityId) => (
                      <Link
                        key={localityId}
                        to={`/services?locality=${localityId}`}
                        className="rounded-lg bg-canvas border border-slate-200/80 px-2.5 py-1 text-xs font-medium text-navy hover:border-action/50 hover:text-action transition-colors"
                      >
                        {getLocalityLabels([localityId])[0]}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                  Listing Summary
                </p>
                <DemoBadge label="Demo UI" />
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-slate-500">
                  Example base price
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-navy">
                  ₹{service.startingPrice.toLocaleString('en-IN')}{' '}
                  <span className="text-sm font-semibold text-slate-500">
                    (demo)
                  </span>
                </p>
                <p className="mt-1.5 text-xs text-slate-500">
                  Placeholder estimate only. Final pricing will be supplied by
                  connected providers.
                </p>
              </div>

              <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-semibold text-navy">
                    {service.categoryName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">City</dt>
                  <dd className="font-semibold text-navy text-right">
                    {SERVICE_CITY.displayName}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">Covered localities</dt>
                  <dd className="font-semibold text-navy text-right">
                    {getLocalityLabels(service.localityIds).join(', ')}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="font-semibold text-navy text-right">
                    {service.durationLabel.replace('Typical visit: ', '')}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl bg-canvas border border-slate-200/80 p-3.5 flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
                <Info className="h-4 w-4 text-action shrink-0 mt-0.5" />
                <span>
                  Online booking requests are not connected yet. Use the links
                  below to preview the rest of the frontend routes.
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  to="/customer/bookings"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-navy-soft transition-colors"
                >
                  <span>Preview Customer Bookings</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/services?category=${service.categoryId}`}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-canvas transition-colors"
                >
                  More in {service.categoryName}
                </Link>
              </div>
            </div>

            <p className="px-2 text-[11px] leading-relaxed text-slate-500">
              {DEMO_NOTICE}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import DemoBadge from '../ui/DemoBadge.jsx'
import {
  SERVICE_CITY,
  formatLocalityCoverage,
} from '../../data/dhuleLocalities.js'

export default function ProviderCard({ provider }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-40 overflow-hidden bg-slate-100">
        <img
          src={provider.image}
          alt={`${provider.categoryName} demonstration preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute right-3 top-3">
          <DemoBadge label="Demo listing" tone="dark" />
        </div>
        <span className="absolute bottom-3 left-3 inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy backdrop-blur-sm">
          {provider.categoryName}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${provider.accentBg}`}
            aria-hidden="true"
          >
            {provider.initials}
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-navy leading-snug truncate">
              {provider.name}
            </h3>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 max-w-full">
              <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
              <span className="truncate">
                {formatLocalityCoverage(provider.localityIds)} &middot;{' '}
                {SERVICE_CITY.name}
              </span>
            </p>
          </div>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 flex-1">
          {provider.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {provider.servicesOffered.map((service) => (
            <span
              key={service}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-navy">
            {provider.exampleRateLabel}
          </span>
          <Link
            to={`/services?category=${provider.categoryId}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-action hover:text-action-hover transition-colors"
          >
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  Droplets,
  Hammer,
  MapPin,
  PaintRoller,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react'
import DemoBadge from '../ui/DemoBadge.jsx'
import {
  SERVICE_CITY,
  formatLocalityCoverage,
} from '../../data/dhuleLocalities.js'

const iconMap = {
  Sparkles,
  Droplets,
  Zap,
  Wind,
  Hammer,
  PaintRoller,
}

export default function ServiceCard({ service }) {
  const Icon = iconMap[service.iconName] || Sparkles

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 transition-all duration-300">
      <Link
        to={`/services/${service.id}`}
        className="relative aspect-[4/3] overflow-hidden bg-slate-100 block focus:outline-none focus-visible:ring-2 focus-visible:ring-action"
        aria-label={`View details for ${service.title}`}
      >
        {service.image ? (
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-navy via-navy-soft to-[#1c3d68] p-6 flex items-end justify-end relative overflow-hidden">
            <div
              className="absolute -left-6 -top-8 h-40 w-40 rounded-full bg-accent/20 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="flex items-end gap-2.5 transition-transform duration-500 ease-out group-hover:scale-105"
              aria-hidden="true"
            >
              <div className="w-11 h-22 rounded-t-xl bg-white/95 shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-5 rounded-full bg-slate-200" />
              </div>
              <div className="w-11 h-28 rounded-t-xl bg-[#F4A340] shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-5 rounded-full bg-navy/25" />
              </div>
              <div className="w-11 h-24 rounded-t-xl bg-[#DBEAFE] shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-5 rounded-full bg-action/30" />
              </div>
              <div className="w-11 h-18 rounded-t-xl bg-slate-200 shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-5 rounded-full bg-slate-400/40" />
              </div>
            </div>
          </div>
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
          aria-hidden="true"
        />

        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur-sm">
          <Icon className="h-3.5 w-3.5 text-action" />
          <span>{service.categoryName}</span>
        </span>

        <div className="absolute right-3.5 top-3.5">
          <DemoBadge label="Demo listing" tone="dark" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link
          to={`/services/${service.id}`}
          className="focus:outline-none focus-visible:underline"
        >
          <h3 className="text-lg font-bold text-navy group-hover:text-action transition-colors leading-snug">
            {service.title}
          </h3>
        </Link>

        <div className="mt-2.5 flex items-center gap-2.5 text-xs text-slate-500">
          <span
            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold ${service.providerAccentBg}`}
            aria-hidden="true"
          >
            {service.providerInitials}
          </span>
          <span className="font-semibold text-slate-700 truncate">
            {service.providerName}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">
          {service.shortDescription}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {service.includedTasks.slice(0, 2).map((task) => (
            <span
              key={task}
              className="rounded-lg bg-canvas px-2.5 py-1 text-[11px] font-medium text-slate-600"
            >
              {task}
            </span>
          ))}
        </div>

        <div className="mt-4 space-y-1.5 text-xs text-slate-500">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
            <span className="truncate">
              {formatLocalityCoverage(service.localityIds)} &middot;{' '}
              {SERVICE_CITY.name}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span>{service.durationLabel}</span>
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-slate-500">
              Sample base price
            </p>
            <p className="font-display text-base font-extrabold text-navy leading-tight">
              ₹{service.startingPrice.toLocaleString('en-IN')}{' '}
              <span className="text-[11px] font-semibold text-slate-500">
                (demo)
              </span>
            </p>
          </div>

          <Link
            to={`/services/${service.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-action px-3.5 py-2 text-xs font-semibold text-white hover:bg-action-hover transition-colors shrink-0 shadow-xs"
          >
            <span>View details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}

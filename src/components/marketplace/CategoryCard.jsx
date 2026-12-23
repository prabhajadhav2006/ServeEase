import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Droplets,
  Hammer,
  PaintRoller,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react'

const iconMap = {
  Sparkles,
  Droplets,
  Zap,
  Wind,
  Hammer,
  PaintRoller,
}

export default function CategoryCard({ category }) {
  const Icon = iconMap[category.iconName] || Sparkles

  return (
    <Link
      to={`/services?category=${category.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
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
              <div className="w-12 h-24 rounded-t-xl bg-white/95 shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-6 rounded-full bg-slate-200" />
              </div>
              <div className="w-12 h-32 rounded-t-xl bg-[#F4A340] shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-6 rounded-full bg-navy/25" />
              </div>
              <div className="w-12 h-28 rounded-t-xl bg-[#DBEAFE] shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-6 rounded-full bg-action/30" />
              </div>
              <div className="w-12 h-20 rounded-t-xl bg-slate-200 shadow-md flex flex-col justify-end p-1.5">
                <span className="h-1.5 w-6 rounded-full bg-slate-400/40" />
              </div>
            </div>
          </div>
        )}
        <span className="absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-navy shadow-sm backdrop-blur-sm">
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-navy group-hover:text-action transition-colors">
            {category.name}
          </h3>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-action" />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
          {category.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
          {category.typicalTasks.slice(0, 2).map((task) => (
            <span
              key={task}
              className="rounded-lg bg-canvas px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {task}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}

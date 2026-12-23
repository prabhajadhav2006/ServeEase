
import { useState } from 'react'
import {
  Users,
  Search,
  Filter,
  UserRound,
  MapPin,
  Info,
  ClipboardList,
} from 'lucide-react'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import { SERVICE_CITY } from '../../data/dhuleLocalities.js'

export default function AdminProvidersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [status, setStatus] = useState('all')

  return (
    <section className="max-w-7xl space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-navy">
              Manage Providers
            </h1>
            <DemoBadge label="Preview UI" />
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Review and manage service provider registrations on ServeEase.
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
            Provider records, registration approvals and account management
            will become available after backend integration.
          </p>
        </div>
      </div>

      {/* Provider directory */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-card)]">
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-navy">
                Provider Directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search and review provider account records.
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Records unavailable
            </span>
          </div>

          {/* Search and filter */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search providers..."
                disabled
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
              />
            </div>

            <div className="relative sm:w-52">
              <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                disabled
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-500 outline-none disabled:cursor-not-allowed"
              >
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-100">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Provider
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Service Category
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Service Area
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="px-5 py-16">
                  <div className="mx-auto flex max-w-md flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-action">
                      <Users className="h-7 w-7" />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-navy">
                      No provider records available
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      Provider registrations will appear here once the
                      registration system and backend database are connected.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
                      <ClipboardList className="h-4 w-4" />
                      Provider management is not connected yet
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3">
          <p className="text-xs text-slate-500">
            Provider directory · {SERVICE_CITY.displayName} only
          </p>
          <p className="text-xs font-medium text-slate-500">
            Frontend Preview
          </p>
        </div>
      </div>
    </section>
  )
}

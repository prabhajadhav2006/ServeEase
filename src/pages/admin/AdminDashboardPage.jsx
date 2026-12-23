
import { Link } from 'react-router-dom'
import {
  Users,
  BriefcaseBusiness,
  Tags,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Settings2,
  ClipboardList,
} from 'lucide-react'
import { SERVICE_CITY } from '../../data/dhuleLocalities.js'
import DemoBadge from '../../components/ui/DemoBadge.jsx'

const managementItems = [
  {
    title: 'Manage Providers',
    description:
      'View and manage service provider information and their registration details.',
    icon: Users,
    path: '/admin/providers',
    action: 'Manage Providers',
    iconStyle: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Manage Services',
    description:
      'Review service listings and manage the services available on ServeEase.',
    icon: BriefcaseBusiness,
    path: '/admin/services',
    action: 'Manage Services',
    iconStyle: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Manage Categories',
    description:
      'Organise and maintain the service categories offered on the platform.',
    icon: Tags,
    path: '/admin/categories',
    action: 'Manage Categories',
    iconStyle: 'bg-purple-50 text-purple-600',
  },
]

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Page heading */}
      <section>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#142B4A]">
            Admin Dashboard
          </h1>
          <DemoBadge label="Preview UI" />
        </div>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Manage the ServeEase marketplace and its service operations from
          one place.
        </p>
      </section>

      {/* Welcome panel */}
      <section className="rounded-2xl bg-[#142B4A] p-6 text-white shadow-[var(--shadow-card)] sm:p-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
            <ShieldCheck size={14} />
            Administration Workspace
          </span>

          <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome to ServeEase Administration
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
            Manage providers, service listings and categories while keeping
            the marketplace organised within its supported service area.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm">
            <MapPin size={16} className="text-orange-300" />
            <span>
              Operating in {SERVICE_CITY.displayName}, {SERVICE_CITY.country}
            </span>
          </div>
        </div>
      </section>

      {/* Management section */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#142B4A]">
            Marketplace Management
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose an area to manage.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {managementItems.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.path}
                to={item.path}
                className="group flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${item.iconStyle}`}>
                    <Icon size={22} />
                  </div>

                  <ArrowRight
                    size={19}
                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-5 text-base font-bold text-[#142B4A]">
                  {item.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                  {item.action}
                  <ArrowRight size={15} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Platform configuration */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Settings2 size={21} />
            </div>
            <div>
              <h3 className="font-bold text-[#142B4A]">
                Platform Configuration
              </h3>
              <p className="text-xs text-gray-500">
                Current marketplace settings
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <span className="text-sm text-gray-500">Service City</span>
              <span className="text-sm font-semibold text-[#142B4A]">
                {SERVICE_CITY.displayName}, Maharashtra
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <span className="text-sm text-gray-500">Marketplace Scope</span>
              <span className="text-sm font-semibold text-[#142B4A]">
                Local Services
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray-500">Backend Connection</span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                Not Connected
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <ClipboardList size={21} />
            </div>
            <div>
              <h3 className="font-bold text-[#142B4A]">
                Administration Notice
              </h3>
              <p className="text-xs text-gray-500">
                Current development status
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-6 text-gray-600">
            This administration interface is currently a frontend preview.
            Provider records, service updates and category changes are not
            connected to a live database.
          </p>

          <div className="mt-5 rounded-xl bg-[#F5F7FA] p-4">
            <p className="text-sm font-semibold text-[#142B4A]">
              Backend integration pending
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Administrative data and management actions will become
              functional after the backend APIs are connected.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

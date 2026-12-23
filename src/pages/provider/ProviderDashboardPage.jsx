
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  UserRound,
  Clock3,
} from 'lucide-react'

import { SERVICE_CITY } from '../../data/dhuleLocalities.js'
import DemoBadge from '../../components/ui/DemoBadge.jsx'

export default function ProviderDashboardPage() {
  const quickActions = [
    {
      title: 'Manage My Services',
      description: 'Create and manage your service listings.',
      icon: BriefcaseBusiness,
      link: '/provider/services',
      iconStyle: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Booking Requests',
      description: 'View and manage customer booking requests.',
      icon: CalendarDays,
      link: '/provider/bookings',
      iconStyle: 'bg-orange-50 text-orange-600',
    },
  ]

  const setupSteps = [
    {
      title: 'Complete provider registration',
      description: 'Provide your business and contact information.',
      icon: UserRound,
      link: '/auth/provider-register',
      action: 'Open registration',
    },
    {
      title: 'Set up your services',
      description: 'Choose service categories and covered localities.',
      icon: BriefcaseBusiness,
      link: '/provider/services',
      action: 'Manage services',
    },
    {
      title: 'Manage booking requests',
      description: 'Review customer requests when booking data is connected.',
      icon: ClipboardList,
      link: '/provider/bookings',
      action: 'View bookings',
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">

      {/* Welcome section */}
      <section className="rounded-2xl bg-[#142B4A] p-6 text-white shadow-[var(--shadow-card)] sm:p-8">
        <div className="max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
              Service Provider Workspace
            </span>
            <DemoBadge label="Preview UI" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome to your workspace
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
            Manage your home service offerings, define your service coverage
            and keep track of customer booking requests in one place.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/provider/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Manage Services
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/provider/bookings"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              View Bookings
            </Link>
          </div>
        </div>
      </section>

      {/* Operating location */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <MapPin size={21} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#142B4A]">
              Your Service Location
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {SERVICE_CITY.displayName}, {SERVICE_CITY.country}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Service coverage is restricted to Dhule localities.
            </p>
          </div>
        </div>

        <Link
          to="/provider/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
        >
          Manage coverage
          <ArrowRight size={16} />
        </Link>
      </section>

      {/* Quick access */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#142B4A]">
            Quick Access
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Access your main provider activities.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon

            return (
              <Link
                key={action.title}
                to={action.link}
                className="group flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.iconStyle}`}>
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#142B4A]">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {action.description}
                  </p>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </Link>
            )
          })}
        </div>
      </section>

      {/* Getting started */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#142B4A]">
            Getting Started
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Explore the steps involved in setting up your provider workspace.
          </p>
        </div>

        <div className="space-y-5">
          {setupSteps.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                key={step.title}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#2563EB]">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-xs font-semibold text-gray-400">
                    STEP 0{index + 1}
                  </span>

                  <h3 className="mt-1 text-sm font-semibold text-[#142B4A]">
                    {step.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {step.description}
                  </p>
                </div>

                <Link
                  to={step.link}
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  {step.action}
                  <ArrowRight size={15} />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* Booking activity */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              Recent Booking Activity
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Keep track of customer service requests.
            </p>
          </div>

          <Link
            to="/provider/bookings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            View all bookings
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-5 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-gray-400 shadow-sm">
            <Clock3 size={23} />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-[#142B4A]">
            No booking activity available
          </h3>

          <p className="mt-2 max-w-md text-xs leading-5 text-gray-500">
            Customer booking requests will appear here when the booking
            system and backend are connected.
          </p>
        </div>
      </section>

      {/* Preview notice */}
      <div className="rounded-xl bg-[#F1F5F9] px-4 py-3">
        <p className="text-xs leading-5 text-gray-500">
          This is a frontend preview. Provider accounts, service listings
          and booking activity are not connected to a backend yet.
        </p>
      </div>

    </div>
  )
}

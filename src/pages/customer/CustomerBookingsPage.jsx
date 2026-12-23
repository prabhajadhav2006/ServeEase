
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ClipboardList,
  Search,
  ArrowRight,
  Clock3,
  CheckCircle2,
  XCircle,
  ListFilter,
} from 'lucide-react'

const bookingFilters = [
  { label: 'All Bookings', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
]

export default function CustomerBookingsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const activeLabel =
    bookingFilters.find((filter) => filter.value === activeFilter)?.label ??
    'All Bookings'

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">

      {/* Page heading */}
      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Link
                to="/customer/dashboard"
                className="transition hover:text-blue-600"
              >
                Overview
              </Link>
              <span>/</span>
              <span className="text-[#142B4A]">My Bookings</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#142B4A]">
              My Bookings
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              View and manage your home service booking activity.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <Search size={17} />
            Explore Services
          </Link>
        </div>
      </section>

      {/* Booking overview */}
      <section className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Booking Activity
            </p>
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <ClipboardList size={19} />
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#142B4A]">
            No booking records yet
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Upcoming Services
            </p>
            <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
              <Clock3 size={19} />
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#142B4A]">
            No upcoming services
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Completed Services
            </p>
            <div className="rounded-lg bg-green-50 p-2 text-green-600">
              <CheckCircle2 size={19} />
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#142B4A]">
            No completed services
          </p>
        </div>

      </section>

      {/* Booking filters */}
      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">

        <div className="border-b border-[#E2E8F0] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#142B4A]">
                Booking History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Track the status of your service bookings.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ListFilter size={16} />
              Filter bookings
            </div>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {bookingFilters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  activeFilter === filter.value
                    ? 'bg-[#142B4A] text-white'
                    : 'border border-[#E2E8F0] bg-white text-gray-600 hover:border-blue-200 hover:text-blue-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty state */}
        <div className="px-5 py-14 text-center sm:px-8 sm:py-16">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
            {activeFilter === 'cancelled' ? (
              <XCircle size={30} />
            ) : activeFilter === 'completed' ? (
              <CheckCircle2 size={30} />
            ) : activeFilter === 'pending' || activeFilter === 'confirmed' ? (
              <Clock3 size={30} />
            ) : (
              <CalendarDays size={30} />
            )}
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#142B4A]">
            No {activeFilter === 'all' ? '' : activeLabel.toLowerCase() + ' '}
            bookings yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            {activeFilter === 'all'
              ? 'You have not made any service bookings yet. Explore available services in Dhule and find the right help for your home.'
              : `There are currently no ${activeLabel.toLowerCase()} bookings to display. Your booking activity will appear here when available.`}
          </p>

          <Link
            to="/services"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Browse Home Services
            <ArrowRight size={16} />
          </Link>

        </div>
      </section>

      {/* Preview information */}
      <div className="flex flex-col gap-2 rounded-xl bg-[#F1F5F9] p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-gray-600">
          Booking history and status updates will be available after backend integration.
        </p>

        <span className="w-fit shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600">
          Frontend Preview
        </span>
      </div>

    </div>
  )
}


import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  Filter,
  ArrowRight,
  BriefcaseBusiness,
  Inbox,
} from 'lucide-react'

const bookingFilters = [
  { label: 'All Requests', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
]

export default function ProviderBookingsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const emptyMessages = {
    all: {
      title: 'No booking requests yet',
      description:
        'Customer service requests will appear here when customers start booking your listed services.',
    },
    pending: {
      title: 'No pending requests',
      description:
        'New customer booking requests awaiting your response will appear here.',
    },
    confirmed: {
      title: 'No confirmed bookings',
      description:
        'Bookings you accept and confirm will be listed here.',
    },
    completed: {
      title: 'No completed bookings',
      description:
        'Once a service is completed, its booking record will appear here.',
    },
    cancelled: {
      title: 'No cancelled bookings',
      description:
        'Cancelled booking records will appear here when available.',
    },
  }

  const currentEmptyMessage = emptyMessages[activeFilter]

  const EmptyIcon =
    activeFilter === 'confirmed'
      ? CalendarDays
      : activeFilter === 'completed'
        ? CheckCircle2
        : activeFilter === 'cancelled'
          ? XCircle
          : activeFilter === 'pending'
            ? Clock3
            : Inbox

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">

      {/* Page heading */}
      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Link
                to="/provider/dashboard"
                className="transition hover:text-blue-600"
              >
                Overview
              </Link>
              <span>/</span>
              <span className="text-[#142B4A]">Booking Requests</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-[#142B4A]">
                Booking Requests
              </h1>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700">
                Frontend Preview
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Review and manage customer requests for your home services.
            </p>
          </div>

          <Link
            to="/provider/services"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#142B4A] transition hover:border-blue-200 hover:text-blue-600"
          >
            <BriefcaseBusiness size={17} />
            Manage Services
          </Link>
        </div>
      </section>

      {/* Booking information cards */}
      <section className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Booking Requests
            </p>
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <ClipboardList size={19} />
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#142B4A]">
            No request records yet
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Awaiting Response
            </p>
            <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
              <Clock3 size={19} />
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#142B4A]">
            No pending requests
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
            No completed records
          </p>
        </div>

      </section>

      {/* Booking request list */}
      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">

        <div className="border-b border-[#E2E8F0] p-5 sm:p-6">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#142B4A]">
                All Booking Requests
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View customer requests according to their booking status.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Filter size={16} />
              Filter requests
            </div>
          </div>

          {/* Status filters */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {bookingFilters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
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
            <EmptyIcon size={30} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#142B4A]">
            {currentEmptyMessage.title}
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            {currentEmptyMessage.description}
          </p>

          <Link
            to="/provider/services"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Manage Your Services
            <ArrowRight size={16} />
          </Link>

        </div>
      </section>

      {/* Preview notice */}
      <div className="flex flex-col gap-2 rounded-xl bg-[#F1F5F9] p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-gray-600">
          Booking requests, customer details and status updates will become
          available after backend integration.
        </p>

        <span className="w-fit shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600">
          Preview Only
        </span>
      </div>

    </div>
  )
}

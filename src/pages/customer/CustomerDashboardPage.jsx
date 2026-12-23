
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Home,
  Wrench,
  Zap,
  Snowflake,
  Paintbrush,
  Hammer,
  MapPin,
  Clock3,
} from 'lucide-react'

const categories = [
  { name: 'Home Cleaning', icon: Home },
  { name: 'Plumbing', icon: Wrench },
  { name: 'Electrical', icon: Zap },
  { name: 'AC & Appliances', icon: Snowflake },
  { name: 'Carpentry', icon: Hammer },
  { name: 'Home Painting', icon: Paintbrush },
]

export default function CustomerDashboardPage() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()

    const query = search.trim()
    if (query) {
      navigate(`/services?search=${encodeURIComponent(query)}`)
    } else {
      navigate('/services')
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">

      {/* Welcome section */}
      <section className="overflow-hidden rounded-2xl bg-[#142B4A] px-6 py-8 text-white sm:px-9 sm:py-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
            Customer Dashboard
          </span>

          <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome to ServeEase!
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
            Find reliable home service options in Dhule.
            Explore services and manage your bookings from one place.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-6 flex max-w-xl flex-col gap-2 rounded-xl bg-white p-2 sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-2 px-2">
              <Search size={19} className="shrink-0 text-gray-400" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="What service do you need?"
                className="w-full border-0 bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                aria-label="Search home services"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Search Services
            </button>
          </form>

          <div className="mt-4 flex items-center gap-2 text-xs text-blue-100">
            <MapPin size={14} />
            Serving Dhule, Maharashtra
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#142B4A]">
            Quick Access
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Get where you need to go.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/services"
            className="group flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-[#2563EB]">
                <Search size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-[#142B4A]">
                  Explore Services
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Browse available home services
                </p>
              </div>
            </div>

            <ArrowRight
              size={19}
              className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
            />
          </Link>

          <Link
            to="/customer/bookings"
            className="group flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-orange-50 p-3 text-[#D97706]">
                <CalendarDays size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-[#142B4A]">
                  My Bookings
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  View your booking activity
                </p>
              </div>
            </div>

            <ArrowRight
              size={19}
              className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
            />
          </Link>
        </div>
      </section>

      {/* Service categories */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              Browse Categories
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Find the right service for your home.
            </p>
          </div>

          <Link
            to="/services"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex"
          >
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <Link
                key={category.name}
                to="/services"
                className="group rounded-xl border border-[#E2E8F0] bg-white p-4 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
                  <Icon size={21} />
                </div>

                <h3 className="text-sm font-semibold text-[#142B4A]">
                  {category.name}
                </h3>

                <span className="mt-2 inline-flex items-center gap-1 text-xs text-gray-400 group-hover:text-blue-600">
                  Explore <ArrowRight size={12} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent bookings */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              Recent Bookings
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Keep track of your home service bookings.
            </p>
          </div>

          <Link
            to="/customer/bookings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View All Bookings <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-gray-200 bg-[#F8FAFC] px-5 py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <ClipboardList size={26} />
          </div>

          <h3 className="mt-4 font-semibold text-[#142B4A]">
            No bookings to display yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            Once you book a home service, your booking details and status
            will appear here.
          </p>

          <Link
            to="/services"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Explore Services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Location and preview note */}
      <div className="flex flex-col gap-3 rounded-xl bg-[#F1F5F9] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Clock3 size={18} className="mt-0.5 shrink-0 text-gray-500" />
          <p className="text-xs leading-5 text-gray-600">
            This is a frontend preview. Booking information will appear
            here after backend integration.
          </p>
        </div>

        <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600">
          Preview
        </span>
      </div>
    </div>
  )
}

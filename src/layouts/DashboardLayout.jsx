
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Wrench,
  LayoutDashboard,
  CalendarDays,
  BriefcaseBusiness,
  ClipboardList,
  Users,
  Tags,
  Settings,
  MapPin,
  LogOut,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth.js'

const navigationIcons = {
  overview: LayoutDashboard,
  dashboard: LayoutDashboard,
  'my bookings': CalendarDays,
  'booking requests': CalendarDays,
  bookings: CalendarDays,
  services: BriefcaseBusiness,
  'service management': BriefcaseBusiness,
  'manage services': BriefcaseBusiness,
  providers: Users,
  customers: Users,
  categories: Tags,
  settings: Settings,
}

export default function DashboardLayout({ title, links = [] }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/auth/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FA] md:flex-row">
      {/* Sidebar */}
      <aside className="flex w-full shrink-0 flex-col border-b border-[#E2E8F0] bg-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">

        {/* Brand */}
        <div className="border-b border-[#E2E8F0] px-5 py-5">
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B4A] text-white transition group-hover:bg-[#1E3B63]">
              <Wrench size={21} />
            </div>

            <div>
              <span className="text-lg font-bold tracking-tight text-[#142B4A]">
                ServeEase
              </span>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-400">
                Home Services
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-4 md:py-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
            {title || 'Dashboard'}
          </p>

          <nav
            className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible"
            aria-label="Dashboard navigation"
          >
            {links.map((link) => {
              const Icon =
                navigationIcons[link.label.toLowerCase()] || ClipboardList

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `group flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-[#2563EB]'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-[#142B4A]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={19}
                        className={
                          isActive
                            ? 'text-[#2563EB]'
                            : 'text-gray-400 group-hover:text-[#142B4A]'
                        }
                      />

                      <span>{link.label}</span>

                      {isActive && (
                        <span className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-[#2563EB] md:block" />
                      )}
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>

        {/* Location information */}
        <div className="hidden border-t border-[#E2E8F0] p-4 md:block">
          <div className="flex items-center gap-3 rounded-xl bg-[#F5F7FA] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#2563EB]">
              <MapPin size={18} />
            </div>

            <div>
              <p className="text-xs font-semibold text-[#142B4A]">
                Service Location
              </p>
              <p className="mt-0.5 text-[11px] text-gray-500">
                Dhule, Maharashtra
              </p>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="border-t border-[#E2E8F0] p-4">
          {user && (
            <p className="mb-2 truncate px-2 text-xs text-gray-500">
              Logged in as {user.name}
            </p>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-gray-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}

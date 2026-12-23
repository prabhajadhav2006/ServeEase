
import { Link, Outlet } from 'react-router-dom'
import { Wrench, ArrowLeft } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FA]">

      {/* Branded Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#142B4A] shadow-sm">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">

          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition group-hover:bg-white/20">
              <Wrench size={21} />
            </div>

            <div>
              <span className="text-xl font-bold tracking-tight text-white">
                ServeEase
              </span>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-blue-200">
                Home Services
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>

        </div>
      </header>

      {/* Authentication Content */}
      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
        <div className="w-full">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white px-5 py-4">
        <p className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} ServeEase. Home services made easier.
        </p>
      </footer>

    </div>
  )
}

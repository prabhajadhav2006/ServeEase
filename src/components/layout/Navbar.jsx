
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ServeEaseLogo from '../ui/ServeEaseLogo.jsx'

export default function Navbar() {
  const { pathname } = useLocation()

  const [menuState, setMenuState] = useState({
    path: '',
    open: false,
  })

  const [scrolled, setScrolled] = useState(false)

  // Show the menu only for the current route.
  const mobileOpen =
    menuState.path === pathname && menuState.open

  const toggleMobile = () => {
    setMenuState((prev) => ({
      path: pathname,
      open: prev.path === pathname ? !prev.open : true,
    }))
  }

  const closeMenu = () => {
    setMenuState({
      path: pathname,
      open: false,
    })
  }

  // Add a subtle shadow when the page is scrolled.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8)
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Close the menu when Escape is pressed.
  useEffect(() => {
  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setMenuState({
        path: pathname,
        open: false,
      })
    }
  }

  document.addEventListener('keydown', handleKeyDown)

  return () => {
    document.removeEventListener('keydown', handleKeyDown)
  }
}, [pathname])

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'text-action'
        : 'text-slate-600 hover:text-navy'
    }`

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-slate-200/70 bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-4">

          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="ServeEase home"
          >
            <ServeEaseLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>

            <Link
              to="/#how-it-works"
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-navy"
            >
              How it works
            </Link>

            <NavLink
              to="/auth/provider-register"
              className={navLinkClass}
            >
              Become a Provider
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/auth/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-navy transition-colors hover:text-action"
            >
              Sign in
            </Link>

            <Link
              to="/auth/register"
              className="inline-flex items-center justify-center rounded-xl bg-action px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-action-hover active:scale-[0.99]"
            >
              Get started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMobile}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-navy transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action lg:hidden"
            aria-label={
              mobileOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden sm:px-6"
        >
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1"
            aria-label="Mobile navigation"
          >
            <NavLink
              to="/services"
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-action'
                    : 'text-navy hover:bg-canvas'
                }`
              }
            >
              Browse Services
            </NavLink>

            <Link
              to="/#how-it-works"
              onClick={closeMenu}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-navy transition-colors hover:bg-canvas"
            >
              How it works
            </Link>

            <Link
              to="/auth/provider-register"
              onClick={closeMenu}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-navy transition-colors hover:bg-canvas"
            >
              Become a Provider
            </Link>

            <div className="my-3 border-t border-slate-100" />

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/auth/login"
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-canvas"
              >
                Sign in
              </Link>

              <Link
                to="/auth/register"
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-action px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-action-hover"
              >
                Get started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

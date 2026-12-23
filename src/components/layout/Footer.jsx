import { Link } from 'react-router-dom'
import ServeEaseLogo from '../ui/ServeEaseLogo.jsx'
import { DEMO_NOTICE } from '../../data/demoMarketplaceData.js'

const exploreLinks = [
  { label: 'All Services', to: '/services' },
  { label: 'Home Cleaning', to: '/services?category=cleaning' },
  { label: 'Plumbing', to: '/services?category=plumbing' },
  { label: 'Electrical', to: '/services?category=electrical' },
  { label: 'AC & Appliances', to: '/services?category=appliances' },
  { label: 'Carpentry', to: '/services?category=carpentry' },
]

const accountLinks = [
  { label: 'Sign in', to: '/auth/login' },
  { label: 'Customer Registration', to: '/auth/register' },
  { label: 'Become a Provider', to: '/auth/provider-register' },
]

const portalLinks = [
  { label: 'Customer Portal', to: '/customer' },
  { label: 'My Bookings', to: '/customer/bookings' },
  { label: 'Provider Portal', to: '/provider' },
  { label: 'Service Management', to: '/provider/services' },
  { label: 'Admin Portal', to: '/admin' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <ServeEaseLogo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              A local service booking marketplace designed to connect households
              with independent service providers through clear categories and
              organized scheduling workflows.
            </p>
            <p className="text-xs leading-relaxed text-slate-400 border-l-2 border-accent/70 pl-3 max-w-sm">
              {DEMO_NOTICE}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Explore Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-300/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Get Started
            </h3>
            <ul className="space-y-2.5 text-sm">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-300/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Portals
            </h3>
            <ul className="space-y-2.5 text-sm">
              {portalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-300/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} ServeEase. All rights reserved.</p>
          <p>Frontend preview &mdash; backend API not yet connected.</p>
        </div>
      </div>
    </footer>
  )
}

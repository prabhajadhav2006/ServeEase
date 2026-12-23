import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  CalendarCheck2,
  ClipboardList,
  FileText,
  Info,
  Layers,
  LayoutDashboard,
  Search,
} from 'lucide-react'
import HeroSearch from '../../components/marketplace/HeroSearch.jsx'
import CategoryCard from '../../components/marketplace/CategoryCard.jsx'
import ProviderCard from '../../components/marketplace/ProviderCard.jsx'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import {
  DEMO_NOTICE,
  POPULAR_SEARCH_TAGS,
} from '../../data/demoMarketplaceData.js'
import {
  getCategories,
  getFeaturedProviders,
  getHowItWorksSteps,
  getPlatformPillars,
} from '../../services/marketplaceService.js'

const stepIconMap = {
  Search,
  ClipboardList,
  CalendarCheck2,
}

const pillarIconMap = {
  Layers,
  FileText,
  LayoutDashboard,
  Briefcase,
}

export default function HomePage() {
  const [categories, setCategories] = useState([])
  const [featuredProviders, setFeaturedProviders] = useState([])
  const steps = getHowItWorksSteps()
  const pillars = getPlatformPillars()

  useEffect(() => {
    let active = true
    Promise.all([getCategories(), getFeaturedProviders()]).then(
      ([categoryData, providerData]) => {
        if (!active) return
        setCategories(categoryData)
        setFeaturedProviders(providerData)
      }
    )
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[56%]"
          aria-hidden="true"
        >
          <img
            src="/images/hero-home-service.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-canvas border border-slate-200/90 px-3.5 py-1.5 text-xs font-semibold text-navy">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>Local service booking marketplace</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-navy">
              Find and book local home services with ease.
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
              Explore organized categories for cleaning, plumbing, electrical,
              appliances, and home repairs. Review listing details clearly and
              manage requests in one place.
            </p>

            <div className="mt-8">
              <HeroSearch />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-slate-500 mr-1">Popular:</span>
              {POPULAR_SEARCH_TAGS.map((tag) => (
                <Link
                  key={tag}
                  to={`/services?q=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-canvas border border-slate-200/80 px-3 py-1 font-medium text-slate-700 hover:border-action/40 hover:text-action hover:bg-blue-50/50 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <p className="mt-6 inline-flex items-center gap-2 text-xs text-slate-500">
              <Info className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span>{DEMO_NOTICE}</span>
            </p>
          </div>

          {/* Mobile / Tablet hero photography */}
          <div className="mt-10 lg:hidden overflow-hidden rounded-2xl border border-slate-200/80 shadow-[var(--shadow-card)] aspect-[16/10] bg-slate-100">
            <img
              src="/images/hero-home-service.jpg"
              alt="Service technician inspecting a modern kitchen faucet"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Popular Service Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
              Browse Categories
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-[-0.025em] text-navy">
              Popular service categories
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-xl">
              Select a category to preview typical household tasks and navigate
              directly to the service catalog.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-action transition-colors shrink-0"
          >
            <span>Explore all services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* How ServeEase Works */}
      <section
        id="how-it-works"
        className="scroll-mt-20 bg-white border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
              Simple Workflow
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-[-0.025em] text-navy">
              How ServeEase works
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Three straightforward steps designed to keep discovery, scoping,
              and booking management clear from start to finish.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {steps.map((item) => {
              const Icon = stepIconMap[item.iconName] || Search
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-canvas border border-slate-200/70 p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-accent/90 tracking-tight">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Service Providers (Demonstration Data) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
                Featured Directory
              </p>
              <DemoBadge label="Demonstration data" />
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-[-0.025em] text-navy">
              Sample service provider listings
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              Placeholder provider cards illustrating how listings appear on
              ServeEase. Live provider profiles, availability, and bookings will
              connect once the backend API is integrated.
            </p>
          </div>

          <Link
            to="/auth/provider-register"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:border-navy hover:bg-navy hover:text-white transition-all duration-150 shrink-0 self-start lg:self-auto"
          >
            <span>List your services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProviders.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      </section>

      {/* Why Choose ServeEase */}
      <section className="bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
                Platform Design
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-[-0.025em] text-navy">
                Why choose ServeEase
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Built to keep everyday home-service discovery transparent and
                manageable for households, independent providers, and
                marketplace administrators.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/customer"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft transition-colors"
                >
                  <span>Customer Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-canvas transition-colors"
                >
                  Browse Catalog
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((pillar) => {
                const Icon = pillarIconMap[pillar.iconName] || Layers
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-canvas border border-slate-200/70 p-6 hover:border-slate-300 transition-colors"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200/80 text-action shadow-xs">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Provider Call to Action */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="overflow-hidden rounded-3xl bg-navy text-white shadow-[var(--shadow-elevated)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                For Service Providers
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-[-0.025em] leading-tight">
                Offer your services through a dedicated provider workspace.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
                Preview the onboarding flow and service management portal
                designed to help independent local professionals organize
                categories, listings, and booking requests.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/auth/provider-register"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-navy hover:bg-accent-hover transition-colors shadow-sm"
                >
                  <span>Become a Provider</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/provider/services"
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/18 transition-colors"
                >
                  Preview Service Management
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative p-6 sm:p-8 lg:p-10 bg-navy-deep/70 border-t lg:border-t-0 lg:border-l border-white/10 flex items-center justify-center">
              <div className="w-full max-w-md rounded-2xl bg-white text-slate-900 p-5 shadow-2xl border border-white/10">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Provider Portal
                    </p>
                    <h3 className="text-sm font-bold text-navy mt-0.5">
                      Service Management Preview
                    </h3>
                  </div>
                  <DemoBadge label="Demo UI" />
                </div>

                <ul className="mt-4 space-y-2.5">
                  {[
                    {
                      title: 'Standard Home Cleaning',
                      meta: 'Home Cleaning',
                      rate: 'Sample ₹799',
                      state: 'Draft',
                    },
                    {
                      title: 'Kitchen Faucet Fitting',
                      meta: 'Plumbing',
                      rate: 'Sample ₹349',
                      state: 'Sample',
                    },
                    {
                      title: 'Wall Switch Replacement',
                      meta: 'Electrical',
                      rate: 'Sample ₹399',
                      state: 'Sample',
                    },
                  ].map((row) => (
                    <li
                      key={row.title}
                      className="flex items-center justify-between gap-3 rounded-xl bg-canvas px-3.5 py-3 border border-slate-200/70"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy truncate">
                          {row.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {row.meta} &middot; {row.rate}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        {row.state}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Organize offerings before launch</span>
                  <span className="font-semibold text-action">
                    Provider flow &rarr;
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

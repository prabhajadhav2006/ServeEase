import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import LocalityDropdown from './LocalityDropdown.jsx'

export default function HeroSearch({
  initialQuery = '',
  initialLocality = '',
  onSearch,
  fullWidth = false,
}) {
  const [query, setQuery] = useState(initialQuery)
  const [locality, setLocality] = useState(initialLocality)
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (onSearch) {
      onSearch({ query: trimmedQuery, locality })
      return
    }

    const params = new URLSearchParams()
    if (trimmedQuery) params.set('q', trimmedQuery)
    if (locality) params.set('locality', locality)
    const searchString = params.toString()
    navigate(searchString ? `/services?${searchString}` : '/services')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full ${
        fullWidth
          ? 'max-w-none shadow-[var(--shadow-card)]'
          : 'max-w-2xl shadow-[var(--shadow-elevated)]'
      } rounded-2xl bg-white p-2 border border-slate-200/80`}
      role="search"
      aria-label="Search local services in Dhule"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
        <label className="flex-1 flex items-center gap-3 px-4 py-3 sm:py-2.5 cursor-text">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <span className="sr-only">Service needed</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What service do you need?"
            className="w-full bg-transparent text-sm sm:text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </label>

        <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />
        <div className="sm:hidden h-px w-full bg-slate-100" aria-hidden="true" />

        <div className="sm:w-56 shrink-0">
          <LocalityDropdown
            id="hero-locality"
            value={locality}
            onChange={setLocality}
            placeholder="Dhule locality"
            variant="inline"
            showCityBadge
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-action px-6 py-3.5 sm:py-3 text-sm font-semibold text-white hover:bg-action-hover transition-all duration-150 shadow-sm cursor-pointer shrink-0 active:scale-[0.99]"
        >
          <Search className="h-4 w-4 sm:hidden" />
          <span>Search</span>
        </button>
      </div>
    </form>
  )
}

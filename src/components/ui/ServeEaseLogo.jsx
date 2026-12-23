import { Link } from 'react-router-dom'

export default function ServeEaseLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light'
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
  const textSize = size === 'sm' ? 'text-lg' : 'text-[1.35rem]'

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-action rounded-lg"
      aria-label="ServeEase home"
    >
      <span
        className={`${iconSize} relative flex items-center justify-center rounded-xl transition-transform duration-200 group-hover:-translate-y-0.5 ${
          isLight
            ? 'bg-white text-navy shadow-sm'
            : 'bg-navy text-white shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M4 11.25L12 4.5L20 11.25V18.75C20 19.44 19.44 20 18.75 20H5.25C4.56 20 4 19.44 4 18.75V11.25Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 13.75L11.1 16.1L15.6 11.6"
            stroke="#F4A340"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`font-display ${textSize} font-bold tracking-[-0.03em] leading-none ${
          isLight ? 'text-white' : 'text-navy'
        }`}
      >
        Serve<span className={isLight ? 'text-accent' : 'text-action'}>Ease</span>
      </span>
    </Link>
  )
}

export default function DemoBadge({ label = 'Demo data', tone = 'light' }) {
  const styles =
    tone === 'dark'
      ? 'bg-white/12 text-amber-200 border-white/20'
      : 'bg-amber-50 text-amber-900 border-amber-200/90'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${styles}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'dark' ? 'bg-accent' : 'bg-amber-500'
        }`}
        aria-hidden="true"
      />
      {label}
    </span>
  )
}

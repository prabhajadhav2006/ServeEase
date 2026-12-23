import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="p-6">
      <h1 className="text-xl font-semibold">Page Not Found</h1>
      <p className="mt-2 text-sm text-neutral-600">
        The requested route does not exist.
      </p>
      <Link to="/" className="mt-4 inline-block text-sm underline">
        Return to Home
      </Link>
    </section>
  )
}

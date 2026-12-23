
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'
const roleHome = {
  customer: '/customer',
  provider: '/provider',
  admin: '/admin',
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { user, login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')

  // Redirect users who already have a demo session.
  if (user) {
    return <Navigate to={roleHome[user.role] || '/'} replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.'
    }

    setErrors(nextErrors)
    setAuthError('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const result = login(email, password)

    if (!result.success) {
      setAuthError(result.message)
      return
    }

    navigate(roleHome[result.user.role] || '/', { replace: true })
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col justify-center py-6 sm:py-10">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="mb-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-action">
            <LockKeyhole className="h-6 w-6" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
            Welcome Back
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Login to ServeEase
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sign in to explore services and manage your ServeEase activities.
          </p>
        </div>

        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-canvas p-3.5 text-xs leading-relaxed text-slate-600">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-action" />
          <span>
            Frontend demo login only. Use one of the demo accounts below.
            No real authentication or database connection is active.
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setErrors((prev) => ({ ...prev, email: '' }))
                  setAuthError('')
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`w-full rounded-xl border bg-white py-3 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-action ${
                  errors.email ? 'border-red-300' : 'border-slate-200'
                }`}
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setErrors((prev) => ({ ...prev, password: '' }))
                  setAuthError('')
                }}
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                className={`w-full rounded-xl border bg-white py-3 pl-10 pr-11 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-action ${
                  errors.password ? 'border-red-300' : 'border-slate-200'
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-navy"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-action px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-action-hover"
          >
            Login
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {authError && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed text-red-700"
          >
            {authError}
          </div>
        )}

        <div className="mt-6 border-t border-slate-100 pt-5 text-center">
          <p className="text-sm text-slate-600">New to ServeEase?</p>

          <Link
            to="/auth/register"
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-action hover:text-action-hover"
          >
            Create Customer Account
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <p className="mt-4 text-xs text-slate-500">
            Want to offer services?
          </p>

          <Link
            to="/auth/provider-register"
            className="mt-1 inline-block text-sm font-semibold text-navy hover:text-action"
          >
            Register as a Service Provider
          </Link>
        </div>
      </div>

      <Link
        to="/"
        className="mt-5 text-center text-xs font-medium text-slate-500 transition hover:text-action"
      >
        ← Back to ServeEase Home
      </Link>
    </div>
  )
}

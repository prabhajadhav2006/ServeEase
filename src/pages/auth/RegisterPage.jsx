
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Eye,
  EyeOff,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  MapPin,
  Info,
} from 'lucide-react'

import LocalityDropdown from '../../components/marketplace/LocalityDropdown.jsx'
import { SERVICE_CITY } from '../../data/dhuleLocalities.js'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    locality: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [previewMessage, setPreviewMessage] = useState('')

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setPreviewMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }

    if (formData.password.length < 8) {
      nextErrors.password = 'Password must contain at least 8 characters.'
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    if (!formData.locality) {
      nextErrors.locality = `Select your locality in ${SERVICE_CITY.displayName}.`
    }

    setErrors(nextErrors)
    setPreviewMessage('')

    if (Object.keys(nextErrors).length === 0) {
      setPreviewMessage(
        'Your registration form is valid. No account has been created because backend registration is not connected yet.'
      )
    }
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white py-3 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-action ${
      errors[field] ? 'border-red-300' : 'border-slate-200'
    }`

  const renderPasswordField = (field, label, visible, setVisible, autoComplete) => (
    <div>
      <label
        htmlFor={field}
        className="mb-1.5 block text-sm font-semibold text-navy"
      >
        {label}
      </label>

      <div className="relative">
        <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

        <input
          id={field}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={formData[field]}
          onChange={(event) => updateField(field, event.target.value)}
          placeholder={field === 'password' ? 'Minimum 8 characters' : 'Re-enter your password'}
          aria-invalid={Boolean(errors[field])}
          className={`w-full rounded-xl border bg-white py-3 pl-10 pr-11 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-action ${
            errors[field] ? 'border-red-300' : 'border-slate-200'
          }`}
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-navy"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>

      {errors[field] && (
        <p className="mt-1 text-xs font-medium text-red-600">
          {errors[field]}
        </p>
      )}
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-2xl py-4 sm:py-8">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
            Customer Onboarding
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Join ServeEase to discover and book home services in Dhule.
          </p>
        </div>

        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-canvas p-3.5 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-action" />
          <span>
            Frontend preview only. Submitting this form will not create a live
            account or save your information to a database.
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-navy">
              Full Name
            </label>

            <div className="relative">
              <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={formData.fullName}
                onChange={(event) => updateField('fullName', event.target.value)}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                className={inputClass('fullName')}
              />
            </div>

            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass('email')}
                />
              </div>

              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy">
                Mobile Number
              </label>

              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(event) =>
                    updateField('phone', event.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.phone)}
                  className={inputClass('phone')}
                />
              </div>

              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {renderPasswordField(
              'password',
              'Password',
              showPassword,
              setShowPassword,
              'new-password'
            )}

            {renderPasswordField(
              'confirmPassword',
              'Confirm Password',
              showConfirmPassword,
              setShowConfirmPassword,
              'new-password'
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy">
              Your Locality
            </label>

            <p className="mb-2 text-xs text-slate-500">
              Select your locality within {SERVICE_CITY.displayName}.
            </p>

            <LocalityDropdown
              id="customer-locality"
              value={formData.locality}
              onChange={(value) => updateField('locality', value)}
              placeholder="Select your Dhule locality"
              variant="block"
            />

            {errors.locality && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.locality}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-action px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-action-hover"
          >
            Create Customer Account
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {previewMessage && (
          <div
            role="status"
            className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs leading-relaxed text-blue-900"
          >
            {previewMessage}
          </div>
        )}

        <div className="mt-6 border-t border-slate-100 pt-5 text-center">
          <p className="text-sm text-slate-600">
            Already have an account?
          </p>

          <Link
            to="/auth/login"
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-action hover:text-action-hover"
          >
            Login to ServeEase
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <p className="mt-4 text-xs text-slate-500">
            Want to offer services on ServeEase?
          </p>

          <Link
            to="/auth/provider-register"
            className="mt-1 inline-block text-sm font-semibold text-navy hover:text-action"
          >
            Register as a Service Provider
          </Link>
        </div>
      </div>
    </div>
  )
}

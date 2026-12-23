
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Info,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
} from 'lucide-react'

import LocalityMultiSelect from '../../components/marketplace/LocalityMultiSelect.jsx'
import DemoBadge from '../../components/ui/DemoBadge.jsx'
import {
  SERVICE_CITY,
  getLocalityLabels,
} from '../../data/dhuleLocalities.js'
import { getCategories } from '../../services/marketplaceService.js'

export default function ProviderRegisterPage() {
  const [categories, setCategories] = useState([])

  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    primaryCategory: '',
  })

  const [selectedLocalities, setSelectedLocalities] = useState([])
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [previewSubmission, setPreviewSubmission] = useState(null)

  useEffect(() => {
    let active = true

    getCategories()
      .then((data) => {
        if (active) setCategories(data)
      })
      .catch((error) => {
        console.error('Unable to load service categories:', error)
      })

    return () => {
      active = false
    }
  }, [])

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setPreviewSubmission(null)
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white py-3 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-action ${
      errors[field] ? 'border-red-300' : 'border-slate-200'
    }`

  const renderPasswordField = (
    field,
    label,
    visible,
    setVisible,
    autoComplete
  ) => (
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
          placeholder={
            field === 'password'
              ? 'Minimum 8 characters'
              : 'Re-enter your password'
          }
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

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!formData.businessName.trim()) {
      nextErrors.businessName = 'Enter your business or service name.'
    }

    if (!formData.contactName.trim()) {
      nextErrors.contactName = "Enter the contact person's name."
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address.'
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

    if (!formData.primaryCategory) {
      nextErrors.primaryCategory = 'Select a primary service category.'
    }

    if (selectedLocalities.length === 0) {
      nextErrors.localities = `Select at least one locality in ${SERVICE_CITY.displayName}.`
    }

    setErrors(nextErrors)
    setPreviewSubmission(null)

    if (Object.keys(nextErrors).length > 0) return

    setPreviewSubmission({
      businessName: formData.businessName.trim(),
      contactName: formData.contactName.trim(),
      email: formData.email.trim(),
      phone: formData.phone,
      categoryName:
        categories.find((category) => category.id === formData.primaryCategory)
          ?.name || formData.primaryCategory,
      localityIds: selectedLocalities,
      city: SERVICE_CITY.displayName,
    })
  }

  return (
    <div className="mx-auto w-full max-w-2xl py-4 sm:py-8">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-action">
            Provider Onboarding
          </p>
          <DemoBadge label="Preview UI" />
        </div>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Register as a service provider
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Create your provider profile and select the areas where you offer
          services in{' '}
          <span className="font-semibold text-navy">
            {SERVICE_CITY.displayName}
          </span>.
        </p>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-canvas p-3.5 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-action" />
          <span>
            Frontend preview only. Your information will not be saved and no
            provider account will be created until backend registration is
            connected.
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="provider-business-name"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Business or Provider Name
            </label>

            <div className="relative">
              <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="provider-business-name"
                type="text"
                autoComplete="organization"
                value={formData.businessName}
                onChange={(event) =>
                  updateField('businessName', event.target.value)
                }
                placeholder="Enter your business or service name"
                aria-invalid={Boolean(errors.businessName)}
                className={inputClass('businessName')}
              />
            </div>

            {errors.businessName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.businessName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contactName"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Contact Person Name
            </label>

            <div className="relative">
              <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="contactName"
                type="text"
                autoComplete="name"
                value={formData.contactName}
                onChange={(event) =>
                  updateField('contactName', event.target.value)
                }
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.contactName)}
                className={inputClass('contactName')}
              />
            </div>

            {errors.contactName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.contactName}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="provider-email"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="provider-email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass('email')}
                />
              </div>

              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="provider-phone"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                Mobile Number
              </label>

              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="provider-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(event) =>
                    updateField(
                      'phone',
                      event.target.value.replace(/\D/g, '').slice(0, 10)
                    )
                  }
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.phone)}
                  className={inputClass('phone')}
                />
              </div>

              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
              )}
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
            <label
              htmlFor="provider-category"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Primary Service Category
            </label>

            <select
              id="provider-category"
              value={formData.primaryCategory}
              onChange={(event) =>
                updateField('primaryCategory', event.target.value)
              }
              aria-invalid={Boolean(errors.primaryCategory)}
              className={`w-full cursor-pointer rounded-xl border bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-action ${
                errors.primaryCategory
                  ? 'border-red-300'
                  : 'border-slate-200'
              }`}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            {errors.primaryCategory && (
              <p className="mt-1 text-xs text-red-600">
                {errors.primaryCategory}
              </p>
            )}

            {categories.length === 0 && (
              <p className="mt-1 text-xs text-slate-500">
                Categories are loading or currently unavailable.
              </p>
            )}
          </div>

          <div>
            <p className="mb-1.5 block text-sm font-semibold text-navy">
              Service City &amp; Covered Localities
            </p>

            <p className="mb-2.5 text-xs leading-relaxed text-slate-500">
              ServeEase currently operates only in {SERVICE_CITY.displayName}.
              Select every locality where you can accept service bookings.
            </p>

            <LocalityMultiSelect
              selectedIds={selectedLocalities}
              onChange={(nextIds) => {
                setSelectedLocalities(nextIds)
                setErrors((prev) => ({
                  ...prev,
                  localities: nextIds.length > 0 ? '' : prev.localities,
                }))
                setPreviewSubmission(null)
              }}
              error={errors.localities}
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-action px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-action-hover"
          >
            Preview Provider Registration
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {previewSubmission && (
          <div
            role="status"
            className="mt-6 space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Provider details validated (preview only)
            </div>

            <div className="space-y-1 text-xs leading-relaxed text-emerald-900">
              <p>
                <strong>Business:</strong> {previewSubmission.businessName}
              </p>
              <p>
                <strong>Contact person:</strong> {previewSubmission.contactName}
              </p>
              <p>
                <strong>Email:</strong> {previewSubmission.email}
              </p>
              <p>
                <strong>Mobile:</strong> {previewSubmission.phone}
              </p>
              <p>
                <strong>Category:</strong> {previewSubmission.categoryName}
              </p>
              <p>
                <strong>City:</strong> {previewSubmission.city}
              </p>
              <p>
                <strong>Covered localities:</strong>{' '}
                {getLocalityLabels(previewSubmission.localityIds).join(', ')}
              </p>
            </div>

            <p className="text-[11px] leading-relaxed text-emerald-800">
              No account was created and no information was saved. Backend
              registration and provider verification are not connected yet.
            </p>
          </div>
        )}

        <div className="mt-6 border-t border-slate-100 pt-5 text-center">
          <p className="text-sm text-slate-600">Already have an account?</p>

          <Link
            to="/auth/login"
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-action hover:text-action-hover"
          >
            Login to ServeEase
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <p className="mt-4 text-xs text-slate-500">
            Looking for home services instead?
          </p>

          <Link
            to="/auth/register"
            className="mt-1 inline-block text-sm font-semibold text-navy hover:text-action"
          >
            Register as a Customer
          </Link>
        </div>
      </div>
    </div>
  )
}

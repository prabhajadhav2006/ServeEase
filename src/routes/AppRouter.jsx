
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'

import ProtectedRoute from '../components/auth/ProtectedRoute.jsx'

import HomePage from '../pages/public/HomePage.jsx'
import ServicesPage from '../pages/public/ServicesPage.jsx'
import ServiceDetailPage from '../pages/public/ServiceDetailPage.jsx'

import LoginPage from '../pages/auth/LoginPage.jsx'
import RegisterPage from '../pages/auth/RegisterPage.jsx'
import ProviderRegisterPage from '../pages/auth/ProviderRegisterPage.jsx'

import CustomerDashboardPage from '../pages/customer/CustomerDashboardPage.jsx'
import CustomerBookingsPage from '../pages/customer/CustomerBookingsPage.jsx'

import ProviderDashboardPage from '../pages/provider/ProviderDashboardPage.jsx'
import ProviderServicesPage from '../pages/provider/ProviderServicesPage.jsx'
import ProviderBookingsPage from '../pages/provider/ProviderBookingsPage.jsx'

import AdminDashboardPage from '../pages/admin/AdminDashboardPage.jsx'
import AdminProvidersPage from '../pages/admin/AdminProvidersPage.jsx'
import AdminServicesPage from '../pages/admin/AdminServicesPage.jsx'
import AdminCategoriesPage from '../pages/admin/AdminCategoriesPage.jsx'

import NotFoundPage from '../pages/NotFoundPage.jsx'

const customerLinks = [
  { to: '/customer', label: 'Overview', end: true },
  { to: '/customer/bookings', label: 'My Bookings' },
]

const providerLinks = [
  { to: '/provider', label: 'Overview', end: true },
  { to: '/provider/services', label: 'Service Management' },
  { to: '/provider/bookings', label: 'Booking Requests' },
]

const adminLinks = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/providers', label: 'Providers' },
  { to: '/admin/services', label: 'Services' },
  { to: '/admin/categories', label: 'Categories' },
]

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:serviceId', element: <ServiceDetailPage /> },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'provider-register', element: <ProviderRegisterPage /> },
    ],
  },
  {
    path: '/customer',
    element: (
      <ProtectedRoute allowedRole="customer">
        <DashboardLayout title="Customer Portal" links={customerLinks} />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <CustomerDashboardPage /> },
      { path: 'bookings', element: <CustomerBookingsPage /> },
    ],
  },
  {
    path: '/provider',
    element: (
      <ProtectedRoute allowedRole="provider">
        <DashboardLayout title="Provider Portal" links={providerLinks} />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <ProviderDashboardPage /> },
      { path: 'services', element: <ProviderServicesPage /> },
      { path: 'bookings', element: <ProviderBookingsPage /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRole="admin">
        <DashboardLayout title="Admin Portal" links={adminLinks} />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: 'providers', element: <AdminProvidersPage /> },
      { path: 'services', element: <AdminServicesPage /> },
      { path: 'categories', element: <AdminCategoriesPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}

/**
 * Placeholder API client boundary for future PERN backend integration.
 * Do not call backend endpoints until the Express/PostgreSQL/Prisma API exists.
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export async function apiRequest() {
  throw new Error(
    'Backend API is not connected yet. Use the services layer with clearly labeled demo data during frontend development.'
  )
}

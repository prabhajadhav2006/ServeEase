import {
  SERVICE_CITY,
  DHULE_LOCALITIES,
  getLocalityById,
  resolveLocalityId,
  searchLocalities,
} from '../data/dhuleLocalities.js'
import {
  DEMO_CATEGORIES,
  DEMO_FEATURED_PROVIDERS,
  DEMO_SERVICES,
  HOW_IT_WORKS_STEPS,
  PLATFORM_PILLARS,
} from '../data/demoMarketplaceData.js'

/**
 * Marketplace service boundary.
 * Currently resolves clearly marked demonstration data from src/data/.
 * All location filtering is strictly scoped to centralized Dhule locality IDs.
 * When the PERN backend is ready, replace these implementations with apiRequest().
 */

export function getServiceCity() {
  return SERVICE_CITY
}

export async function getCategories() {
  return Promise.resolve(DEMO_CATEGORIES)
}

export async function getLocalities(query = '') {
  return Promise.resolve(query ? searchLocalities(query) : DHULE_LOCALITIES)
}

export async function getFeaturedProviders() {
  return Promise.resolve(DEMO_FEATURED_PROVIDERS)
}

export function getHowItWorksSteps() {
  return HOW_IT_WORKS_STEPS
}

export function getPlatformPillars() {
  return PLATFORM_PILLARS
}

export async function getServices({
  query = '',
  locality = '',
  category = '',
  sort = 'default',
} = {}) {
  const normalizedQuery = query.trim().toLowerCase()
  const rawLocality = locality.trim()
  const resolvedLocalityId = rawLocality ? resolveLocalityId(rawLocality) : ''

  let results = DEMO_SERVICES.filter((service) => {
    // Enforce fixed city boundary
    if (service.cityId !== SERVICE_CITY.id) {
      return false
    }

    if (category && category !== 'all' && service.categoryId !== category) {
      return false
    }

    if (normalizedQuery) {
      const searchable = [
        service.title,
        service.categoryName,
        service.providerName,
        service.shortDescription,
        ...service.includedTasks,
      ]
        .join(' ')
        .toLowerCase()

      if (!searchable.includes(normalizedQuery)) {
        return false
      }
    }

    if (rawLocality) {
      // Strictly filter by centralized locality ID coverage
      if (resolvedLocalityId) {
        if (!service.localityIds.includes(resolvedLocalityId)) {
          return false
        }
      } else {
        // Unknown or outside-Dhule locality must not leak unrelated listings
        return false
      }
    }

    return true
  })

  if (sort === 'price-asc') {
    results = [...results].sort((a, b) => a.startingPrice - b.startingPrice)
  } else if (sort === 'price-desc') {
    results = [...results].sort((a, b) => b.startingPrice - a.startingPrice)
  } else if (sort === 'name-asc') {
    results = [...results].sort((a, b) => a.title.localeCompare(b.title))
  }

  return Promise.resolve(results)
}

export async function getServiceById(serviceId) {
  const match = DEMO_SERVICES.find((service) => service.id === serviceId) || null
  return Promise.resolve(match)
}

export function getLocalityDetails(localityId) {
  return getLocalityById(localityId)
}

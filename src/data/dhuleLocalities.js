/**
 * Centralized location dataset for ServeEase.
 * ServeEase currently operates only in Dhule city, Maharashtra, India.
 * Do not add other cities or unconfirmed locality names here.
 */

export const SERVICE_CITY = {
  id: 'dhule',
  name: 'Dhule',
  state: 'Maharashtra',
  country: 'India',
  displayName: 'Dhule, Maharashtra',
  shortLabel: 'Dhule, MH',
}

/**
 * Initial Dhule city locality candidates.
 * Stable IDs must be used across search, filters, demo listings, and provider forms.
 * Entries flagged with `needsConfirmation: true` require boundary or spelling sign-off.
 */
export const DHULE_LOCALITIES = [
  {
    id: 'deopur',
    label: 'Deopur',
    aliases: ['devpur', 'deopur dhule'],
    needsConfirmation: false,
  },
  {
    id: 'old-dhule',
    label: 'Old Dhule',
    aliases: ['juni dhule', 'old city', 'junya dhule'],
    needsConfirmation: false,
  },
  {
    id: 'agra-road',
    label: 'Agra Road',
    aliases: ['agra rd', 'mumbai agra road', 'nh3'],
    needsConfirmation: true,
    confirmationNote: 'Broad road corridor; confirm exact stretch or adjoining wards.',
  },
  {
    id: 'sakri-road',
    label: 'Sakri Road',
    aliases: ['sakri rd'],
    needsConfirmation: true,
    confirmationNote: 'Broad road corridor; confirm exact service stretch.',
  },
  {
    id: 'station-road',
    label: 'Station Road',
    aliases: ['station rd', 'railway station road'],
    needsConfirmation: false,
  },
  {
    id: 'agrawal-nagar',
    label: 'Agrawal Nagar',
    aliases: ['agarwal nagar', 'agrawal ngr', 'agarwal ngr'],
    needsConfirmation: false,
  },
  {
    id: 'mohadi-upnagar',
    label: 'Mohadi Upnagar',
    aliases: ['mohadi', 'mohadi upanagar', 'mohadi up nagar'],
    needsConfirmation: false,
  },
  {
    id: 'walwadi',
    label: 'Walwadi',
    aliases: ['walvadi'],
    needsConfirmation: false,
  },
  {
    id: 'nakane',
    label: 'Nakane',
    aliases: ['nakne', 'nakane road'],
    needsConfirmation: true,
    confirmationNote: 'Confirm municipal boundary vs surrounding Nakane area.',
  },
  {
    id: 'nagaon-nagavbari',
    label: 'Nagaon (Nagavbari)',
    aliases: ['nagaon', 'nagavbari', 'nagav', 'nagaon bari'],
    needsConfirmation: true,
    confirmationNote: 'Confirm preferred spelling and whether full Nagaon area is in scope.',
  },
  {
    id: 'avdhan',
    label: 'Avdhan',
    aliases: ['awdhan', 'avdhan midc'],
    needsConfirmation: true,
    confirmationNote: 'Confirm city boundary vs adjoining Avdhan industrial/peri-urban area.',
  },
  {
    id: 'mahindale',
    label: 'Mahindale',
    aliases: ['mahindala'],
    needsConfirmation: true,
    confirmationNote: 'Confirm spelling and exact coverage boundary.',
  },
  {
    id: 'morane',
    label: 'Morane',
    aliases: ['morne', 'morane laling'],
    needsConfirmation: true,
    confirmationNote: 'Confirm municipal boundary vs surrounding Morane area.',
  },
  {
    id: 'chittod',
    label: 'Chittod',
    aliases: ['chitod', 'chittod road', 'chittor'],
    needsConfirmation: true,
    confirmationNote: 'Confirm preferred spelling (Chittod vs Chitod) and boundary.',
  },
]

const localityById = new Map(DHULE_LOCALITIES.map((item) => [item.id, item]))

export function getLocalityById(localityId) {
  if (!localityId) return null
  return localityById.get(localityId) || null
}

export function getLocalityLabel(localityId) {
  return getLocalityById(localityId)?.label || localityId
}

export function getLocalityLabels(localityIds = []) {
  return localityIds.map((id) => getLocalityLabel(id))
}

export function formatLocalityCoverage(localityIds = [], maxVisible = 2) {
  const labels = getLocalityLabels(localityIds).filter(Boolean)
  if (labels.length === 0) return SERVICE_CITY.displayName
  if (labels.length <= maxVisible) {
    return labels.join(', ')
  }
  const visible = labels.slice(0, maxVisible).join(', ')
  const remaining = labels.length - maxVisible
  return `${visible} +${remaining} more`
}

export function searchLocalities(rawQuery = '') {
  const q = rawQuery.trim().toLowerCase()
  if (!q) return DHULE_LOCALITIES

  return DHULE_LOCALITIES.filter((item) => {
    if (item.label.toLowerCase().includes(q)) return true
    if (item.id.toLowerCase().includes(q)) return true
    return item.aliases.some((alias) => alias.toLowerCase().includes(q))
  })
}

export function resolveLocalityId(rawValue = '') {
  const normalized = rawValue.trim().toLowerCase()
  if (!normalized) return ''

  const exactId = localityById.get(normalized)
  if (exactId) return exactId.id

  const exactLabelOrAlias = DHULE_LOCALITIES.find(
    (item) =>
      item.label.toLowerCase() === normalized ||
      item.aliases.some((alias) => alias.toLowerCase() === normalized)
  )
  if (exactLabelOrAlias) return exactLabelOrAlias.id

  return ''
}

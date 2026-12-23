import {
  SERVICE_CITY,
  formatLocalityCoverage,
} from './dhuleLocalities.js'

/**
 * Demonstration data only.
 * These records are placeholders for frontend UI display while the PERN backend
 * is not connected. They contain no real ratings, reviews, statistics,
 * experience claims, or verification statuses.
 */

export const DEMO_NOTICE = `Sample categories and provider listings in ${SERVICE_CITY.displayName} shown on this page are demonstration data for preview purposes only.`

export const DEMO_CATEGORIES = [
  {
    id: 'cleaning',
    slug: 'home-cleaning',
    name: 'Home Cleaning',
    description: 'Deep room cleaning, kitchen detailing, and sofa or floor care.',
    image: '/images/cat-cleaning.jpg',
    iconName: 'Sparkles',
    typicalTasks: ['Full home tidy', 'Kitchen degreasing', 'Bathroom sanitation'],
    isDemo: true,
  },
  {
    id: 'plumbing',
    slug: 'plumbing',
    name: 'Plumbing',
    description: 'Faucet installations, minor leak checks, drains, and pipe fittings.',
    image: '/images/cat-plumbing.jpg',
    iconName: 'Droplets',
    typicalTasks: ['Tap & mixer repair', 'Sink fittings', 'Drain clearing'],
    isDemo: true,
  },
  {
    id: 'electrical',
    slug: 'electrical',
    name: 'Electrical',
    description: 'Switchboards, lighting fixtures, ceiling fans, and socket checks.',
    image: '/images/cat-electrical.jpg',
    iconName: 'Zap',
    typicalTasks: ['Fixture mounting', 'Switch replacement', 'Wiring inspection'],
    isDemo: true,
  },
  {
    id: 'appliances',
    slug: 'ac-appliance-repair',
    name: 'AC & Appliances',
    description: 'Routine AC servicing, washing machine checks, and appliance setup.',
    image: '/images/cat-appliances.jpg',
    iconName: 'Wind',
    typicalTasks: ['AC filter service', 'Cooling diagnostics', 'Appliance install'],
    isDemo: true,
  },
  {
    id: 'carpentry',
    slug: 'carpentry',
    name: 'Carpentry',
    description: 'Furniture assembly, floating shelves, door hinges, and wood repairs.',
    image: '/images/cat-carpentry.jpg',
    iconName: 'Hammer',
    typicalTasks: ['Shelf mounting', 'Furniture assembly', 'Hinge alignment'],
    isDemo: true,
  },
  {
    id: 'painting',
    slug: 'painting',
    name: 'Home Painting',
    description: 'Interior touch-ups, single-room coats, trim finishing, and prep work.',
    image: null,
    iconName: 'PaintRoller',
    typicalTasks: ['Wall touch-ups', 'Accent walls', 'Surface prep'],
    isDemo: true,
  },
]

export const DEMO_FEATURED_PROVIDERS = [
  {
    id: 'demo-prov-1',
    name: 'Northgate Home Care',
    initials: 'NH',
    categoryId: 'cleaning',
    categoryName: 'Home Cleaning',
    localityIds: ['deopur', 'agrawal-nagar', 'walwadi'],
    areaLabel: formatLocalityCoverage(['deopur', 'agrawal-nagar', 'walwadi']),
    summary:
      'Placeholder listing covering routine apartment cleaning, kitchen surfaces, and move-in preparation.',
    servicesOffered: ['Deep cleaning', 'Kitchen care', 'Move-in tidy'],
    exampleRateLabel: 'Example base: ₹799 (demo)',
    accentBg: 'bg-sky-50 text-sky-900 border-sky-200/80',
    image: '/images/cat-cleaning.jpg',
    isDemo: true,
  },
  {
    id: 'demo-prov-2',
    name: 'ClearFlow Plumbing',
    initials: 'CF',
    categoryId: 'plumbing',
    categoryName: 'Plumbing',
    localityIds: ['old-dhule', 'station-road', 'agra-road'],
    areaLabel: formatLocalityCoverage(['old-dhule', 'station-road', 'agra-road']),
    summary:
      'Placeholder listing focused on kitchen faucets, bathroom fittings, drain checks, and leak diagnostics.',
    servicesOffered: ['Tap repairs', 'Sink installation', 'Drain checks'],
    exampleRateLabel: 'Example base: ₹349 (demo)',
    accentBg: 'bg-indigo-50 text-indigo-900 border-indigo-200/80',
    image: '/images/cat-plumbing.jpg',
    isDemo: true,
  },
  {
    id: 'demo-prov-3',
    name: 'BrightLine Electrical',
    initials: 'BL',
    categoryId: 'electrical',
    categoryName: 'Electrical',
    localityIds: ['sakri-road', 'deopur', 'mohadi-upnagar'],
    areaLabel: formatLocalityCoverage(['sakri-road', 'deopur', 'mohadi-upnagar']),
    summary:
      'Placeholder listing covering wall switches, pendant lighting, ceiling fan mounting, and socket updates.',
    servicesOffered: ['Switchboards', 'Light fittings', 'Fan setup'],
    exampleRateLabel: 'Example base: ₹399 (demo)',
    accentBg: 'bg-amber-50 text-amber-900 border-amber-200/80',
    image: '/images/cat-electrical.jpg',
    isDemo: true,
  },
  {
    id: 'demo-prov-4',
    name: 'OakCraft Joinery',
    initials: 'OC',
    categoryId: 'carpentry',
    categoryName: 'Carpentry',
    localityIds: ['deopur', 'nakane', 'mahindale'],
    areaLabel: formatLocalityCoverage(['deopur', 'nakane', 'mahindale']),
    summary:
      'Placeholder listing for flat-pack furniture assembly, custom shelf mounting, and door alignment.',
    servicesOffered: ['Shelf install', 'Door hinges', 'Assembly'],
    exampleRateLabel: 'Example base: ₹499 (demo)',
    accentBg: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    image: '/images/cat-carpentry.jpg',
    isDemo: true,
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore local services',
    description:
      'Search by service type or browse structured categories to see what tasks providers offer in your area.',
    iconName: 'Search',
  },
  {
    step: '02',
    title: 'Review listing details',
    description:
      'Compare service scope, task inclusions, and provider-listed pricing in one clear layout before sending a request.',
    iconName: 'ClipboardList',
  },
  {
    step: '03',
    title: 'Request & track bookings',
    description:
      'Choose a preferred date window and manage upcoming requests from your dedicated Customer or Provider portal.',
    iconName: 'CalendarCheck2',
  },
]

export const PLATFORM_PILLARS = [
  {
    title: 'Structured service catalog',
    description:
      'Every service is organized into focused categories with plain-language task lists so you know what to expect upfront.',
    iconName: 'Layers',
  },
  {
    title: 'Clear listing information',
    description:
      'Designed to highlight service scope, area coverage, and provider-set base pricing without hidden clutter.',
    iconName: 'FileText',
  },
  {
    title: 'Separate role portals',
    description:
      'Dedicated workspaces for customers, service providers, and admins keep booking, listing, and category workflows clean.',
    iconName: 'LayoutDashboard',
  },
  {
    title: 'Built for independent providers',
    description:
      'Service providers get a straightforward onboarding path and dedicated service management views to organize offerings.',
    iconName: 'Briefcase',
  },
]

export const POPULAR_SEARCH_TAGS = [
  'Home Cleaning',
  'Plumbing',
  'Electrical',
  'AC & Appliances',
  'Carpentry',
]

export const DEMO_SERVICES = [
  {
    id: 'full-home-deep-cleaning',
    title: 'Full Home Deep Cleaning',
    categoryId: 'cleaning',
    categoryName: 'Home Cleaning',
    providerName: 'Northgate Home Care',
    providerInitials: 'NH',
    providerAccentBg: 'bg-sky-50 text-sky-900 border-sky-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['deopur', 'agrawal-nagar', 'walwadi'],
    areaLabel: formatLocalityCoverage(['deopur', 'agrawal-nagar', 'walwadi']),
    shortDescription:
      'Room-by-room dusting, floor scrubbing, and bathroom and kitchen surface detailing for standard apartments.',
    description:
      'Demonstration listing outlining a full-apartment cleaning checklist. Intended to show how scope, included tasks, and sample provider-set pricing appear before live booking is connected.',
    startingPrice: 1499,
    durationLabel: 'Typical visit: 3–4 hrs (demo)',
    image: '/images/cat-cleaning.jpg',
    iconName: 'Sparkles',
    includedTasks: [
      'Living and bedroom dry dusting & mopping',
      'Bathroom tiles, fixtures, and mirror cleaning',
      'Kitchen countertop and cabinet exterior wipe-down',
      'Switchboard, fan blade, and window track dusting',
    ],
    scopeNotes: [
      'Exact duration and final quote depend on home size and condition (placeholder note).',
      'Specialized stain removal or high-ceiling work is scoped separately.',
    ],
    isDemo: true,
  },
  {
    id: 'kitchen-surface-detailing',
    title: 'Kitchen Surface & Degreasing',
    categoryId: 'cleaning',
    categoryName: 'Home Cleaning',
    providerName: 'Northgate Home Care',
    providerInitials: 'NH',
    providerAccentBg: 'bg-sky-50 text-sky-900 border-sky-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['deopur', 'old-dhule', 'agrawal-nagar'],
    areaLabel: formatLocalityCoverage(['deopur', 'old-dhule', 'agrawal-nagar']),
    shortDescription:
      'Focused grease removal across stove surrounds, backsplash tiles, sink basins, and cabinet exteriors.',
    description:
      'Demonstration listing for targeted kitchen maintenance. Covers exterior cabinetry, counters, tiled backsplashes, and sink fixtures with plain-language inclusions.',
    startingPrice: 799,
    durationLabel: 'Typical visit: 1.5–2 hrs (demo)',
    image: '/images/cat-cleaning.jpg',
    iconName: 'Sparkles',
    includedTasks: [
      'Stove area and tile backsplash degreasing',
      'Countertop and sink basin scrubbing',
      'Cabinet front and handle wipe-down',
      'Floor sweep and wet mop finish',
    ],
    scopeNotes: [
      'Interior oven or chimney dismantling is not part of this base sample scope.',
    ],
    isDemo: true,
  },
  {
    id: 'faucet-mixer-repair',
    title: 'Faucet & Mixer Repair',
    categoryId: 'plumbing',
    categoryName: 'Plumbing',
    providerName: 'ClearFlow Plumbing',
    providerInitials: 'CF',
    providerAccentBg: 'bg-indigo-50 text-indigo-900 border-indigo-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['old-dhule', 'station-road', 'agra-road'],
    areaLabel: formatLocalityCoverage(['old-dhule', 'station-road', 'agra-road']),
    shortDescription:
      'Troubleshooting dripping taps, tightening loose fixtures, and replacing standard kitchen or bath washers.',
    description:
      'Demonstration listing for routine faucet and mixer issues. Designed to preview how small repair services communicate base visit fees versus replacement parts.',
    startingPrice: 349,
    durationLabel: 'Typical visit: 45–60 min (demo)',
    image: '/images/cat-plumbing.jpg',
    iconName: 'Droplets',
    includedTasks: [
      'Inspection of faucet spout, handle, and valve seat',
      'Washer or aerator adjustment and re-sealing',
      'Pressure and drip check after tightening',
    ],
    scopeNotes: [
      'Replacement cartridges, hoses, or new mixer units are quoted separately if needed.',
    ],
    isDemo: true,
  },
  {
    id: 'sink-drain-fitting',
    title: 'Sink & Drain Line Check',
    categoryId: 'plumbing',
    categoryName: 'Plumbing',
    providerName: 'ClearFlow Plumbing',
    providerInitials: 'CF',
    providerAccentBg: 'bg-indigo-50 text-indigo-900 border-indigo-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['old-dhule', 'station-road', 'mohadi-upnagar'],
    areaLabel: formatLocalityCoverage(['old-dhule', 'station-road', 'mohadi-upnagar']),
    shortDescription:
      'Clearing slow kitchen or bathroom drains, reseating traps, and checking under-sink pipe joints for drips.',
    description:
      'Demonstration listing covering minor drain blockages and under-sink trap adjustments to keep water lines clean and leak-free.',
    startingPrice: 449,
    durationLabel: 'Typical visit: 60 min (demo)',
    image: '/images/cat-plumbing.jpg',
    iconName: 'Droplets',
    includedTasks: [
      'Basic trap disassembly and debris clearing',
      'Joint and silicone seal inspection under sink',
      'Flow test across connected drain outlet',
    ],
    scopeNotes: [
      'Main stack or concealed wall-line blockages require a separate assessment.',
    ],
    isDemo: true,
  },
  {
    id: 'switch-socket-replacement',
    title: 'Switch & Socket Replacement',
    categoryId: 'electrical',
    categoryName: 'Electrical',
    providerName: 'BrightLine Electrical',
    providerInitials: 'BL',
    providerAccentBg: 'bg-amber-50 text-amber-900 border-amber-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['sakri-road', 'deopur', 'mohadi-upnagar'],
    areaLabel: formatLocalityCoverage(['sakri-road', 'deopur', 'mohadi-upnagar']),
    shortDescription:
      'Swapping worn wall switches, replacing loose plug sockets, and tidying modular switchboard faceplates.',
    description:
      'Demonstration listing showing how small electrical fixture jobs are structured with transparent task descriptions and sample starting rates.',
    startingPrice: 399,
    durationLabel: 'Typical visit: 45–60 min (demo)',
    image: '/images/cat-electrical.jpg',
    iconName: 'Zap',
    includedTasks: [
      'Testing existing switch/socket point before work',
      'Replacing up to two standard modular switches',
      'Securing wall plate alignment and continuity check',
    ],
    scopeNotes: [
      'Hardware parts (switches, sockets, plates) are billed separately from labor.',
    ],
    isDemo: true,
  },
  {
    id: 'lighting-fan-installation',
    title: 'Light Fixture & Fan Mounting',
    categoryId: 'electrical',
    categoryName: 'Electrical',
    providerName: 'BrightLine Electrical',
    providerInitials: 'BL',
    providerAccentBg: 'bg-amber-50 text-amber-900 border-amber-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['sakri-road', 'walwadi', 'nakane'],
    areaLabel: formatLocalityCoverage(['sakri-road', 'walwadi', 'nakane']),
    shortDescription:
      'Mounting pendant lights, LED wall sconces, or standard ceiling fans on pre-wired indoor points.',
    description:
      'Demonstration listing covering indoor lighting and fan setup on existing ceiling or wall wiring points.',
    startingPrice: 549,
    durationLabel: 'Typical visit: 60–90 min (demo)',
    image: '/images/cat-electrical.jpg',
    iconName: 'Zap',
    includedTasks: [
      'Checking existing mounting bracket and wiring point',
      'Installing one ceiling fan or light fixture',
      'Balance, switch control, and operation check',
    ],
    scopeNotes: [
      'New concealed wiring runs or false-ceiling cutting are not included in this sample base.',
    ],
    isDemo: true,
  },
  {
    id: 'split-ac-routine-service',
    title: 'Split AC Filter & Routine Service',
    categoryId: 'appliances',
    categoryName: 'AC & Appliances',
    providerName: 'AirWise Servicing',
    providerInitials: 'AW',
    providerAccentBg: 'bg-cyan-50 text-cyan-900 border-cyan-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['deopur', 'agra-road', 'nagaon-nagavbari'],
    areaLabel: formatLocalityCoverage(['deopur', 'agra-road', 'nagaon-nagavbari']),
    shortDescription:
      'Indoor filter wash, louver wipe-down, drain pipe check, and basic airflow diagnostics for split units.',
    description:
      'Demonstration listing illustrating seasonal AC maintenance tasks, scope notes, and sample base pricing.',
    startingPrice: 599,
    durationLabel: 'Typical visit: 45–60 min (demo)',
    image: '/images/cat-appliances.jpg',
    iconName: 'Wind',
    includedTasks: [
      'Indoor mesh filter removal, wash, and dry refit',
      'Vent louver and front panel cleaning',
      'Drain tray check and cooling airflow check',
    ],
    scopeNotes: [
      'Gas refilling, PCB repairs, or spare components are scoped separately after inspection.',
    ],
    isDemo: true,
  },
  {
    id: 'appliance-setup-check',
    title: 'Home Appliance Setup & Check',
    categoryId: 'appliances',
    categoryName: 'AC & Appliances',
    providerName: 'AirWise Servicing',
    providerInitials: 'AW',
    providerAccentBg: 'bg-cyan-50 text-cyan-900 border-cyan-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['avdhan', 'station-road', 'agra-road'],
    areaLabel: formatLocalityCoverage(['avdhan', 'station-road', 'agra-road']),
    shortDescription:
      'Leveling, inlet/outlet hose setup, and basic test cycle for washing machines and countertop appliances.',
    description:
      'Demonstration listing outlining installation support and basic operational checks for common household appliances.',
    startingPrice: 499,
    durationLabel: 'Typical visit: 45–60 min (demo)',
    image: '/images/cat-appliances.jpg',
    iconName: 'Wind',
    includedTasks: [
      'Positioning and base leveling adjustment',
      'Connecting supplied water inlet and drain hoses',
      'Running a short operational test check',
    ],
    scopeNotes: [
      'Assumes compatible plumbing and power points are already present near the unit.',
    ],
    isDemo: true,
  },
  {
    id: 'floating-shelf-mounting',
    title: 'Floating Shelf & Wall Mounting',
    categoryId: 'carpentry',
    categoryName: 'Carpentry',
    providerName: 'OakCraft Joinery',
    providerInitials: 'OC',
    providerAccentBg: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['deopur', 'nakane', 'mahindale'],
    areaLabel: formatLocalityCoverage(['deopur', 'nakane', 'mahindale']),
    shortDescription:
      'Accurate wall measuring, level alignment, and secure bracket mounting for wooden shelves and decor.',
    description:
      'Demonstration listing covering indoor wall-mounting work with emphasis on clean measurement and level finishing.',
    startingPrice: 499,
    durationLabel: 'Typical visit: 60 min (demo)',
    image: '/images/cat-carpentry.jpg',
    iconName: 'Hammer',
    includedTasks: [
      'Stud/anchor marking and height measurement',
      'Leveling with spirit level and bracket fastening',
      'Dust cleanup directly around drilling points',
    ],
    scopeNotes: [
      'Price covers up to two standard shelves; heavy custom wall units require review.',
    ],
    isDemo: true,
  },
  {
    id: 'door-hinge-furniture-assembly',
    title: 'Furniture Assembly & Door Alignment',
    categoryId: 'carpentry',
    categoryName: 'Carpentry',
    providerName: 'OakCraft Joinery',
    providerInitials: 'OC',
    providerAccentBg: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    cityId: SERVICE_CITY.id,
    localityIds: ['mahindale', 'morane', 'agrawal-nagar'],
    areaLabel: formatLocalityCoverage(['mahindale', 'morane', 'agrawal-nagar']),
    shortDescription:
      'Flat-pack desk or wardrobe assembly, cabinet hinge tightening, and minor latch or door alignment.',
    description:
      'Demonstration listing for everyday interior carpentry tasks such as assembling boxed furniture and adjusting sticking cabinet doors.',
    startingPrice: 649,
    durationLabel: 'Typical visit: 1.5–2 hrs (demo)',
    image: '/images/cat-carpentry.jpg',
    iconName: 'Hammer',
    includedTasks: [
      'Hardware check and structured flat-pack assembly',
      'Hinge tensioning and door gap alignment',
      'Stability check across drawers and handles',
    ],
    scopeNotes: [
      'Complex modular wardrobes may require additional time based on manufacturer panels.',
    ],
    isDemo: true,
  },
  {
    id: 'interior-wall-touchup',
    title: 'Interior Wall Touch-Up',
    categoryId: 'painting',
    categoryName: 'Home Painting',
    providerName: 'CleanCoat Finishes',
    providerInitials: 'CC',
    providerAccentBg: 'bg-slate-100 text-navy border-slate-200/90',
    cityId: SERVICE_CITY.id,
    localityIds: ['agrawal-nagar', 'old-dhule', 'chittod'],
    areaLabel: formatLocalityCoverage(['agrawal-nagar', 'old-dhule', 'chittod']),
    shortDescription:
      'Scuff patching, nail-hole filling, sanding, and localized coat blending on interior painted walls.',
    description:
      'Demonstration listing outlining quick wall refresh work prior to hosting, moving out, or maintaining bright living spaces.',
    startingPrice: 899,
    durationLabel: 'Typical visit: 2–3 hrs (demo)',
    image: null,
    iconName: 'PaintRoller',
    includedTasks: [
      'Surface cleaning and minor hole filling',
      'Light sanding for smooth blending',
      'Edge masking and localized coat application',
    ],
    scopeNotes: [
      'Color-matched paint is supplied by the customer or quoted separately.',
    ],
    isDemo: true,
  },
  {
    id: 'single-accent-wall-painting',
    title: 'Single Accent Wall Coat',
    categoryId: 'painting',
    categoryName: 'Home Painting',
    providerName: 'CleanCoat Finishes',
    providerInitials: 'CC',
    providerAccentBg: 'bg-slate-100 text-navy border-slate-200/90',
    cityId: SERVICE_CITY.id,
    localityIds: ['deopur', 'morane', 'walwadi'],
    areaLabel: formatLocalityCoverage(['deopur', 'morane', 'walwadi']),
    shortDescription:
      'Clean taping, drop-cloth protection, primer prep where needed, and two smooth roller coats on one feature wall.',
    description:
      'Demonstration listing designed for single-wall interior refresh projects using a clear, fixed-scope preview layout.',
    startingPrice: 1299,
    durationLabel: 'Typical visit: 3–4 hrs (demo)',
    image: null,
    iconName: 'PaintRoller',
    includedTasks: [
      'Trim, baseboard, and switchboard masking',
      'Floor drop-cloth protection setup',
      'Two roller coats with clean tape removal',
    ],
    scopeNotes: [
      'Sample estimate assumes one standard interior wall with light prep needed.',
    ],
    isDemo: true,
  },
]

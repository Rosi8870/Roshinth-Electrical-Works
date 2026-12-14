export interface ServiceAreaInfo {
  slug: string;
  name: string;
  region: string;
  highlight: string;
}

export const SERVICE_AREAS: ServiceAreaInfo[] = [
  {
    slug: 'nagercoil',
    name: 'Nagercoil',
    region: 'Kanyakumari District',
    highlight: 'Fast doorstep wiring, home automation, panel upgrades, and emergency fault support across all Nagercoil neighborhoods.',
  },
  {
    slug: 'kanyakumari',
    name: 'Kanyakumari',
    region: 'Kanyakumari District',
    highlight: 'Reliable residential, hotel, resort, church, and commercial electrical installations in Kanyakumari town and nearby coastal areas.',
  },
  {
    slug: 'marthandam',
    name: 'Marthandam',
    region: 'Kanyakumari District',
    highlight: 'Complete house wiring, 3-phase commercial shop wiring, automation, and DB panel dressing in Marthandam.',
  },
  {
    slug: 'thuckalay',
    name: 'Thuckalay',
    region: 'Kanyakumari District',
    highlight: 'Trusted local electrical contractor for homes, auditoriums, churches, and commercial buildings in Thuckalay.',
  },
  {
    slug: 'colachel',
    name: 'Colachel',
    region: 'Kanyakumari District',
    highlight: 'Coastal-grade concealed wiring, chemical earthing, inverter/UPS setups, and maintenance services in Colachel.',
  },
  {
    slug: 'kuzhithurai',
    name: 'Kuzhithurai',
    region: 'Kanyakumari District',
    highlight: 'Residential rewiring, smart switchboard automation, and commercial electrical works in Kuzhithurai.',
  },
  {
    slug: 'karungal',
    name: 'Karungal',
    region: 'Kanyakumari District',
    highlight: 'Full home electrical setups, motor controllers, and church lighting installations in Karungal.',
  },
  {
    slug: 'pallavilai',
    name: 'Pallavilai',
    region: 'Kanyakumari District',
    highlight: 'Home of our flagship IPC Church Pallavilai project—delivering large-scale church, residential, and commercial wiring.',
  },
  {
    slug: 'pulluvilai',
    name: 'Pulluvilai',
    region: 'Kanyakumari District',
    highlight: 'Experienced in C.S.I Church Pulluvilai and local residential wiring, earthing, and architectural lighting.',
  },
  {
    slug: 'midalakadu',
    name: 'Midalakadu',
    region: 'Kanyakumari District',
    highlight: 'Proven track record including A.G. Church Midalakadu, residential homes, and custom outdoor lighting.',
  },
  {
    slug: 'neyyattinkara',
    name: 'Neyyattinkara',
    region: 'South Kerala',
    highlight: 'On-site electrical contracting for villas, commercial spaces, and institutional projects in Neyyattinkara.',
  },
  {
    slug: 'parassala',
    name: 'Parassala',
    region: 'South Kerala',
    highlight: 'Doorstep electrical installations, control panels, and home automation across Parassala and border towns.',
  },
  {
    slug: 'balaramapuram',
    name: 'Balaramapuram',
    region: 'South Kerala',
    highlight: 'Residential and commercial wiring, inverter backup, and safety-first electrical upgrades in Balaramapuram.',
  },
  {
    slug: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    region: 'South Kerala',
    highlight: 'Turnkey villa wiring, smart home automation, and commercial lighting projects across Thiruvananthapuram.',
  },
  {
    slug: 'kollam',
    name: 'Kollam',
    region: 'South Kerala',
    highlight: 'Scheduled residential, church, and commercial electrical contracting projects in Kollam.',
  },
];

export function getAreaBySlug(slug: string): ServiceAreaInfo | undefined {
  return SERVICE_AREAS.find((a) => a.slug === slug);
}


export interface ServicePageInfo {
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  highlights: string[];
  idealFor: string[];
}

export const SERVICE_PAGES: ServicePageInfo[] = [
  {
    slug: 'residential-house-wiring',
    shortTitle: 'Residential & Luxury Homes',
    title: 'Residential House Wiring & Renovations in Nagercoil & Kanyakumari',
    tagline: 'Safe, concealed, and future-ready wiring with clean architectural lighting.',
    description:
      'Complete concealed and surface electrical wiring for new homes, 2–4 BHK villas, and full house rewiring across Nagercoil and Kanyakumari district.',
    icon: 'fas fa-home',
    highlights: [
      'Full House Concealed & Surface Wiring with FRLS Cables',
      'Profile, Cove, False Ceiling & Outdoor Architectural Lighting',
      'Precision DB Dressing with MCB, RCCB & Surge Protection (SPD)',
      'Short-Circuit Fault Finding, Rewiring & Load Upgrades',
    ],
    idealFor: ['New Independent Houses', '2 BHK – 4 BHK Villas', 'Home Renovations', 'Apartment Interiors'],
  },
  {
    slug: 'home-automation',
    shortTitle: 'Home & Building Automation',
    title: 'Home & Building Automation in Nagercoil & Kanyakumari',
    tagline: 'Smart touch switchboards, water motor automation, and sensor lighting.',
    description:
      'Upgrade your home or commercial space with Wi-Fi smart switchboards, automatic water tank controllers, motion sensors, and smart gate/CCTV power integration.',
    icon: 'fas fa-microchip',
    highlights: [
      'Wi-Fi & Capacitive Touch Smart Switchboard Installation',
      'Automatic Water Tank Level & Borewell Motor Controllers',
      'Motion Sensor Corridor, Staircase & Dusk-to-Dawn Timers',
      'Smart Gate, CCTV DVR/NVR & Video Doorbell Power Setup',
    ],
    idealFor: ['Smart Homes & Villas', 'Apartments & Hostels', 'Showrooms', 'Offices & Clinics'],
  },
  {
    slug: 'commercial-electrical',
    shortTitle: 'Commercial & Retail Power',
    title: 'Commercial & Retail 3-Phase Wiring in Nagercoil & Kanyakumari',
    tagline: 'Reliable 3-phase power distribution for shops, showrooms, and offices.',
    description:
      'End-to-end commercial electrical contracting for retail stores, restaurants, beauty parlours, offices, and LED signboards across Nagercoil and Kanyakumari.',
    icon: 'fas fa-building',
    highlights: [
      'Showrooms, Restaurants, Parlours & LED Signboard Wiring',
      '3-Phase Load Balancing, Sub-Metering & Phase Selectors',
      'High-Speed Structured Data, LAN & Workstation Cabling',
      'Scheduled Preventive Maintenance & AMC Support',
    ],
    idealFor: ['Retail Showrooms', 'Restaurants & Messes', 'Corporate Offices', 'Clinics & Labs'],
  },
  {
    slug: 'control-panels-industrial',
    shortTitle: 'Control Panels & Industrial',
    title: 'LT Control Panels & Industrial Wiring in Nagercoil & Kanyakumari',
    tagline: 'Engineered distribution panels, starters, and generator changeovers.',
    description:
      'Custom LT control panel dressing, busbar setups, Star-Delta and VFD motor starter panels, ATS generator changeovers, and safety audits.',
    icon: 'fas fa-cogs',
    highlights: [
      'LT Control Panel, Sub-DB & Copper Busbar Fabrication',
      'Star-Delta, DOL, VFD & Heavy Motor Starter Panels',
      'Automatic Transfer Switch (ATS) & DG Generator Changeover',
      'APFC Capacitor Panels & Thermal/Load Safety Audits',
    ],
    idealFor: ['Workshops & Factories', 'Commercial Complexes', 'Water Treatment Plants', 'Cold Storage Units'],
  },
  {
    slug: 'church-auditorium-lighting',
    shortTitle: 'Churches, Halls & Events',
    title: 'Church, Auditorium & Event Lighting in Nagercoil & Kanyakumari',
    tagline: 'High-ceiling sanctuary illumination and clean-earth audio power.',
    description:
      'Trusted electrical contractor for churches, auditoriums, and marriage halls—delivering high-bay lighting, altar accents, and noise-free sound system power.',
    icon: 'fas fa-church',
    highlights: [
      'High-Ceiling Sanctuary, Nave, Altar & Chandelier Wiring',
      'Dedicated Clean-Earth Audio, Mixer & Stage Power Circuits',
      'Exterior Facade, Cross & Festival Illumination Setups',
      'High-Bay Fixture Servicing & 3-Phase Load Expansion',
    ],
    idealFor: ['Churches & Chapels', 'Auditoriums', 'Marriage Halls', 'Schools & Institutions'],
  },
  {
    slug: 'inverter-solar-earthing',
    shortTitle: 'Backup, Solar & Earthing',
    title: 'Inverter, UPS, Solar Wiring & Chemical Earthing in Nagercoil',
    tagline: 'Uninterrupted power backup and certified grounding protection.',
    description:
      'Professional inverter and online UPS wiring, solar inverter ACDB/DCDB preparation, chemical/copper earth rod installation, and lightning surge protection.',
    icon: 'fas fa-solar-panel',
    highlights: [
      'Single/Double Battery Inverter & Online UPS Backup Wiring',
      'Solar Inverter ACDB/DCDB & Net-Metering Electrical Prep',
      'Maintenance-Free Chemical & Copper Earth Rod Grounding',
      'Lightning Arrester & Whole-Home Surge Protection (SPD)',
    ],
    idealFor: ['Homes & Villas', 'Medical Clinics', 'IT Offices', 'Coastal Kanyakumari Properties'],
  },
];

export function getServiceBySlug(slug: string): ServicePageInfo | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}

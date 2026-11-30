import { SectorOption } from './solarCalculator';

export type StoryCategory = 'All' | 'Residential' | 'Commercial';

export interface SuccessStory {
  id: string;
  category: 'Residential' | 'Commercial';
  sector: SectorOption;
  location: string;
  systemSpec: string;
  outcomePrimary: string;
  outcomeSecondary: string;
  quote: string;
  clientName: string;
  clientRole: string;
  organization: string;
  presetWatts: number;
  presetHours: number;
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'lekki-residence',
    category: 'Residential',
    sector: 'Residential Solar',
    location: 'Lekki Phase 1, Lagos',
    systemSpec: '5 kVA Hybrid · 10 kWh Lithium · 4.4 kW Solar',
    outcomePrimary: '24/7 Power Backup',
    outcomeSecondary: '~80% lower monthly fuel spend',
    quote:
      'Hibee Solar sized our load accurately and wired everything cleanly. Our home now runs quietly around the clock without nightly generator noise.',
    clientName: 'Engr. Tunde Adeyemi',
    clientRole: 'Homeowner',
    organization: '4-Bedroom Duplex, Lagos',
    presetWatts: 3000,
    presetHours: 12,
  },
  {
    id: 'crescent-clinic',
    category: 'Commercial',
    sector: 'Commercial Solar',
    location: 'Wuse II, Abuja',
    systemSpec: '10 kVA Hybrid · 20 kWh Lithium · 8.8 kW Solar',
    outcomePrimary: '100% Cold-Chain Uptime',
    outcomeSecondary: 'Solar-first clinical operations',
    quote:
      'Our diagnostic gear and vaccine fridges run smoothly on solar all day with seamless battery backup after hours.',
    clientName: 'Dr. Amina Bello',
    clientRole: 'Medical Director',
    organization: 'Crescent Care Clinic, Abuja',
    presetWatts: 5500,
    presetHours: 12,
  },
  {
    id: 'ibadan-residence',
    category: 'Residential',
    sector: 'Residential Solar',
    location: 'Bodija, Ibadan',
    systemSpec: '3.5 kVA Inverter · 9.6 kWh Tubular · 3.3 kW Solar',
    outcomePrimary: '14+ Hrs Overnight Runtime',
    outcomeSecondary: 'Right-sized within budget',
    quote:
      'They audited our appliances first, recommended a dependable tubular bank within budget, and delivered prompt after-sales support.',
    clientName: 'Mrs. Chidinma Okafor',
    clientRole: 'Homeowner & Studio Owner',
    organization: 'Bodija Residence, Ibadan',
    presetWatts: 2000,
    presetHours: 14,
  },
  {
    id: 'ikeja-cold-hub',
    category: 'Commercial',
    sector: 'Commercial Solar',
    location: 'Ikeja, Lagos',
    systemSpec: '15 kVA Hybrid · 30 kWh Lithium · 13.2 kW Solar',
    outcomePrimary: 'Zero Peak-Hour Downtime',
    outcomeSecondary: '16 hrs daily commercial power',
    quote:
      'Moving our POS terminals, lighting, and chillers onto Hibee Solar cut our diesel bills and kept our store running nonstop.',
    clientName: 'Mr. Babatunde Lawal',
    clientRole: 'Operations Manager',
    organization: 'PrimeFresh Mart & Cold Hub, Lagos',
    presetWatts: 8000,
    presetHours: 10,
  },
];

export function filterSuccessStories(category: StoryCategory): SuccessStory[] {
  if (category === 'All') return SUCCESS_STORIES;
  return SUCCESS_STORIES.filter((story) => story.category === category);
}

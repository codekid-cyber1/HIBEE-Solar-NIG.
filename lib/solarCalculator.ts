export type SectorOption =
  | 'Residential Solar'
  | 'Commercial Solar'
  | 'Telecom Power'
  | 'Water Pumping';

export type BatteryPreference = 'Lithium (LiFePO4)' | 'Tubular Deep-Cycle';

export interface LoadInput {
  loadWatts: number;
  backupHours: number;
  sector: SectorOption;
  batteryType: BatteryPreference;
}

export interface LoadCalculationResult {
  valid: true;
  loadWatts: number;
  backupHours: number;
  sector: SectorOption;
  batteryType: BatteryPreference;
  recommendedInverterKva: number;
  recommendedBatteryKwh: number;
  recommendedSolarKw: number;
  estimatedPanelsCount: number;
  systemArchitecture: 'Hybrid Solar + Storage' | 'Off-Grid / Heavy Duty';
}

export interface LoadCalculationError {
  valid: false;
  error: string;
}

export const WHATSAPP_NUMBER_INTL = '2348146522221';
export const PHONE_PRIMARY = '08146522221';
export const PHONE_SECONDARY = '08055051017';
export const REGISTRATION_NUMBER = 'B/N: 3601107';

export const SECTORS: Array<{
  id: SectorOption;
  label: string;
  shortLabel: string;
  defaultWatts: number;
  defaultHours: number;
  summary: string;
}> = [
  {
    id: 'Residential Solar',
    label: 'Residential Solar',
    shortLabel: 'Residential\nSolar',
    defaultWatts: 2200,
    defaultHours: 10,
    summary: 'Quiet 24/7 backup for homes, apartments, and duplexes.',
  },
  {
    id: 'Commercial Solar',
    label: 'Commercial Solar',
    shortLabel: 'Commercial\nSolar',
    defaultWatts: 5500,
    defaultHours: 10,
    summary: 'Reliable energy for offices, clinics, shops, and workspaces.',
  },
  {
    id: 'Telecom Power',
    label: 'Telecom Power',
    shortLabel: 'Telecom\nPower',
    defaultWatts: 4000,
    defaultHours: 18,
    summary: 'Uninterrupted off-grid DC/AC backup for telecom sites.',
  },
  {
    id: 'Water Pumping',
    label: 'Water Pumping',
    shortLabel: 'Water\nPumping',
    defaultWatts: 2500,
    defaultHours: 6,
    summary: 'Solar borehole and agricultural pumping systems.',
  },
];

export const ALL_SERVICES: Array<{
  title: string;
  description: string;
  highlights: string[];
}> = [
  {
    title: 'Solar Panel Sales & Installation',
    description:
      'High-efficiency monocrystalline photovoltaic arrays mounted with corrosion-resistant racking for Nigerian weather.',
    highlights: ['Tier-1 solar modules', 'Roof & ground mounting', 'Weatherproof cabling'],
  },
  {
    title: 'Hybrid & Off-Grid Inverters',
    description:
      'Pure sine-wave inverters that seamlessly blend solar, battery storage, and grid or generator power.',
    highlights: ['Automatic changeover', 'MPPT solar charging', 'Surge protection'],
  },
  {
    title: 'Lithium & Tubular Batteries',
    description:
      'Deep-cycle LiFePO4 lithium packs and heavy-duty tubular batteries sized for reliable overnight power backup.',
    highlights: ['High cycle longevity', 'Fast recharge rate', '100% genuine hardware'],
  },
  {
    title: 'Electrical Installations',
    description:
      'Safe, neat AC/DC wiring, earthing, circuit breakers, and load separation for homes and commercial facilities.',
    highlights: ['Clean conduit finish', 'Load balancing', 'DC/AC breaker protection'],
  },
  {
    title: 'System Design & Consultation',
    description:
      'Site energy audits and precision load engineering before installation so you never overpay or under-size.',
    highlights: ['Custom load audit', 'Sector-specific sizing', 'Transparent pricing'],
  },
  {
    title: 'Maintenance & Support',
    description:
      'Preventive panel cleaning, inverter health checks, battery balancing, and responsive technical assistance.',
    highlights: ['System diagnostics', 'Battery optimization', 'After-sales support'],
  },
];

export const VALUE_HIGHLIGHTS: string[] = [
  '24/7 Power Backup',
  '100% Genuine Hardware',
  'Off-Grid & Hybrid',
  'Quality Products',
  'Professional Installation',
  'Affordable Prices',
  'Excellent After-Sales Support',
  'Customer Satisfaction Guaranteed',
];

const STANDARD_INVERTER_KVA = [1.5, 2.5, 3.5, 5, 7.5, 10, 15, 20, 30, 50];

/**
 * Pure deterministic solar load sizing calculator for Nigerian solar installations.
 * Uses 0.8 power factor, 25% inverter headroom, battery DoD (0.85 Lithium / 0.50 Tubular),
 * and 4.5 peak sun hours/day with 0.80 array efficiency.
 */
export function calculateSolarSystem(
  input: LoadInput
): LoadCalculationResult | LoadCalculationError {
  const { loadWatts, backupHours, sector, batteryType } = input;

  if (!Number.isFinite(loadWatts) || loadWatts < 100 || loadWatts > 100000) {
    return {
      valid: false,
      error: 'Please enter a valid connected load between 100 W and 100,000 W.',
    };
  }

  if (!Number.isFinite(backupHours) || backupHours < 1 || backupHours > 24) {
    return {
      valid: false,
      error: 'Please choose backup duration between 1 and 24 hours.',
    };
  }

  // Apparent power with 0.8 power factor and 1.25 surge/headroom factor
  const rawKva = (loadWatts / 1000 / 0.8) * 1.25;
  const recommendedInverterKva =
    STANDARD_INVERTER_KVA.find((size) => size >= rawKva) ?? Math.ceil(rawKva / 5) * 5;

  // Daily/backup energy requirement in kWh
  const backupEnergyKwh = (loadWatts * backupHours) / 1000;
  const depthOfDischarge = batteryType === 'Lithium (LiFePO4)' ? 0.85 : 0.5;
  const inverterLossFactor = 0.9;
  const recommendedBatteryKwh = Number(
    (backupEnergyKwh / (depthOfDischarge * inverterLossFactor)).toFixed(1)
  );

  // Solar array sizing based on 4.5 peak sun hours/day & 0.80 system efficiency
  const peakSunHours = 4.5;
  const systemEfficiency = 0.8;
  const dailyReplenishKwh = backupEnergyKwh * 1.15;
  const rawSolarKw = dailyReplenishKwh / (peakSunHours * systemEfficiency);
  const recommendedSolarKw = Number(Math.max(0.6, rawSolarKw).toFixed(1));

  // Standard 550W high-efficiency monocrystalline panel count
  const estimatedPanelsCount = Math.max(2, Math.ceil((recommendedSolarKw * 1000) / 550));

  const systemArchitecture =
    sector === 'Telecom Power' || sector === 'Water Pumping' || backupHours >= 16
      ? 'Off-Grid / Heavy Duty'
      : 'Hybrid Solar + Storage';

  return {
    valid: true,
    loadWatts: Math.round(loadWatts),
    backupHours: Math.round(backupHours),
    sector,
    batteryType,
    recommendedInverterKva,
    recommendedBatteryKwh,
    recommendedSolarKw,
    estimatedPanelsCount,
    systemArchitecture,
  };
}

export function buildWhatsAppQuoteUrl(
  result: LoadCalculationResult,
  customerName?: string
): string {
  const greeting = customerName?.trim()
    ? `Hello HIBEE SOLAR NIG. ENTERPRISES, my name is ${customerName.trim()}.`
    : 'Hello HIBEE SOLAR NIG. ENTERPRISES, I would like a free solar quote.';

  const message = [
    greeting,
    `Sector: ${result.sector}`,
    `Connected Load: ${result.loadWatts.toLocaleString()} W`,
    `Backup Duration: ${result.backupHours} hrs/day`,
    `Battery Type: ${result.batteryType}`,
    `Recommended Spec: ${result.recommendedInverterKva} kVA Inverter | ${result.recommendedBatteryKwh} kWh Storage | ${result.recommendedSolarKw} kW Solar (${result.estimatedPanelsCount} x 550W panels)`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}

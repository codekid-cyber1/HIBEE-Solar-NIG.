'use client';

import React, { useState, useMemo } from 'react';
import { MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import {
  BatteryPreference,
  SECTORS,
  SectorOption,
  calculateSolarSystem,
  buildWhatsAppQuoteUrl,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from '@/lib/solarCalculator';

interface LoadCalculatorSectionProps {
  selectedSector: SectorOption;
  onSectorChange: (sector: SectorOption) => void;
  loadWattsInput: string;
  onLoadWattsChange: (val: string) => void;
  backupHours: number;
  onBackupHoursChange: (hours: number) => void;
}

const LOAD_PRESETS = [
  { label: '1,200W Flat', watts: 1200, hours: 8 },
  { label: '2,500W Home', watts: 2500, hours: 10 },
  { label: '5,500W Office', watts: 5500, hours: 10 },
  { label: '8,000W Heavy', watts: 8000, hours: 12 },
];

export default function LoadCalculatorSection({
  selectedSector,
  onSectorChange,
  loadWattsInput,
  onLoadWattsChange,
  backupHours,
  onBackupHoursChange,
}: LoadCalculatorSectionProps) {
  const [batteryType, setBatteryType] = useState<BatteryPreference>('Lithium (LiFePO4)');
  const [customerName, setCustomerName] = useState<string>('');
  const [quoteGenerated, setQuoteGenerated] = useState<boolean>(false);

  const parsedWatts = Number(loadWattsInput);

  const calculation = useMemo(
    () =>
      calculateSolarSystem({
        loadWatts: parsedWatts,
        backupHours,
        sector: selectedSector,
        batteryType,
      }),
    [parsedWatts, backupHours, selectedSector, batteryType]
  );

  const whatsappUrl = useMemo(() => {
    if (!calculation.valid) return '';
    return buildWhatsAppQuoteUrl(calculation, customerName);
  }, [calculation, customerName]);

  const handleCalculateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calculation.valid) {
      setQuoteGenerated(false);
      return;
    }
    setQuoteGenerated(true);
  };

  return (
    <section id="calculator" className="mt-12 sm:mt-14 scroll-mt-24" data-reveal>
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="rounded-[28px] bg-[#E8EBE7] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Column: Intro + Live Sizing Readout */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-extrabold text-[26px] sm:text-[31px] leading-[1.15] tracking-tight text-[#0F1E2E] text-balance">
              Try Our Solar Load Calculator
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#475569] max-w-[42ch]">
              Adjust your connected load and desired backup hours to estimate the right inverter,
              battery bank, and solar array for your property.
            </p>

            {/* Live Spec Output Card */}
            <div
              data-testid="calculator-summary"
              className="mt-6 rounded-[20px] bg-white p-5 border border-black/[0.06]"
            >
              {calculation.valid ? (
                <>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/[0.06]">
                    <span className="text-[12.5px] font-semibold text-[#1F6E3A]">
                      Recommended Sizing
                    </span>
                    <span className="text-[12px] font-medium text-[#475569]">
                      {calculation.systemArchitecture}
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-[11.5px] text-[#64748B]">Inverter</div>
                      <div className="mt-0.5 font-mono font-bold text-[19px] text-[#0F1E2E] tabular-nums">
                        {calculation.recommendedInverterKva} kVA
                      </div>
                    </div>
                    <div>
                      <div className="text-[11.5px] text-[#64748B]">Battery Bank</div>
                      <div className="mt-0.5 font-mono font-bold text-[19px] text-[#0F1E2E] tabular-nums">
                        {calculation.recommendedBatteryKwh} kWh
                      </div>
                    </div>
                    <div>
                      <div className="text-[11.5px] text-[#64748B]">Solar Array</div>
                      <div className="mt-0.5 font-mono font-bold text-[19px] text-[#0F1E2E] tabular-nums">
                        {calculation.recommendedSolarKw} kW
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-[12.5px] text-[#475569] tabular-nums">
                    Approx. {calculation.estimatedPanelsCount} × 550W monocrystalline panels ·{' '}
                    {calculation.batteryType}
                  </p>
                </>
              ) : (
                <p role="alert" className="text-[13.5px] font-medium text-[#C2410C]">
                  {calculation.error}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive White Calculator Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleCalculateSubmit}
              className="rounded-[24px] bg-white p-5 sm:p-7 shadow-xs border border-black/[0.05] space-y-5"
              noValidate
            >
              {/* Quick Presets */}
              <div>
                <span className="block text-[12.5px] font-semibold text-[#475569] mb-2">
                  Quick Load Presets
                </span>
                <div className="flex flex-wrap gap-2">
                  {LOAD_PRESETS.map((preset) => {
                    const active = Number(loadWattsInput) === preset.watts;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          onLoadWattsChange(String(preset.watts));
                          onBackupHoursChange(preset.hours);
                          setQuoteGenerated(false);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#1F6E3A] text-white'
                            : 'bg-[#F6F7F5] text-[#334155] hover:bg-[#E8ECE8]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 1: Load Input & Customer Sector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="calc-load-watts"
                    className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
                  >
                    Connected Load (Watts)
                  </label>
                  <input
                    id="calc-load-watts"
                    type="number"
                    min={100}
                    max={100000}
                    step={50}
                    value={loadWattsInput}
                    onChange={(e) => {
                      onLoadWattsChange(e.target.value);
                      setQuoteGenerated(false);
                    }}
                    placeholder="e.g., 2500"
                    className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] font-mono tabular-nums text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-sector"
                    className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
                  >
                    Customer / Sector Type
                  </label>
                  <select
                    id="calc-sector"
                    value={selectedSector}
                    onChange={(e) => onSectorChange(e.target.value as SectorOption)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none"
                  >
                    {SECTORS.map((sector) => (
                      <option key={sector.id} value={sector.id}>
                        {sector.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Backup Duration Slider & Battery Preference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="calc-backup-hours"
                      className="text-[13px] font-semibold text-[#0F1E2E]"
                    >
                      Backup Duration
                    </label>
                    <span className="font-mono font-semibold text-[13px] text-[#1F6E3A] tabular-nums">
                      {backupHours} hrs/day
                    </span>
                  </div>
                  <input
                    id="calc-backup-hours"
                    type="range"
                    min={2}
                    max={24}
                    step={1}
                    value={backupHours}
                    onChange={(e) => {
                      onBackupHoursChange(Number(e.target.value));
                      setQuoteGenerated(false);
                    }}
                    className="solar-slider w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#64748B] tabular-nums">
                    <span>2 hrs</span>
                    <span>12 hrs</span>
                    <span>24 hrs</span>
                  </div>
                </div>

                <div>
                  <span className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5">
                    Battery Preference
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F6F7F5] border border-slate-200/70">
                    {(['Lithium (LiFePO4)', 'Tubular Deep-Cycle'] as BatteryPreference[]).map(
                      (option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setBatteryType(option);
                            setQuoteGenerated(false);
                          }}
                          className={`py-2 px-2.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                            batteryType === option
                              ? 'bg-white text-[#0F1E2E] shadow-xs'
                              : 'text-[#475569] hover:text-[#0F1E2E]'
                          }`}
                        >
                          {option === 'Lithium (LiFePO4)' ? 'Lithium' : 'Tubular'}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Row 3: Optional Name + Calculate CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end pt-1">
                <div>
                  <label
                    htmlFor="calc-customer-name"
                    className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
                  >
                    Your Name / Location (Optional)
                  </label>
                  <input
                    id="calc-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Lagos / Abuja"
                    className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white font-semibold text-[14px] px-6 py-3 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A]"
                >
                  Calculate &amp; Get Quote
                </button>
              </div>

              {/* Actionable WhatsApp / Call Panel after Calculation */}
              {quoteGenerated && calculation.valid && (
                <div
                  data-testid="quote-ready-banner"
                  className="rounded-2xl bg-[#F6F7F5] border border-[#1F6E3A]/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#1F6E3A] shrink-0 mt-0.5" />
                    <div className="text-[13px] text-[#0F1E2E]">
                      <span className="font-semibold">
                        Spec ready: {calculation.recommendedInverterKva} kVA Inverter ·{' '}
                        {calculation.recommendedBatteryKwh} kWh · {calculation.recommendedSolarKw} kW
                        Solar.
                      </span>
                      <div className="text-[#475569] mt-0.5">
                        Call{' '}
                        <a
                          href={`tel:+234${PHONE_PRIMARY.slice(1)}`}
                          className="font-semibold text-[#0F1E2E] hover:text-[#1F6E3A]"
                        >
                          {PHONE_PRIMARY}
                        </a>{' '}
                        or{' '}
                        <a
                          href={`tel:+234${PHONE_SECONDARY.slice(1)}`}
                          className="font-semibold text-[#0F1E2E] hover:text-[#1F6E3A]"
                        >
                          {PHONE_SECONDARY}
                        </a>
                      </div>
                    </div>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E65100] hover:bg-[#CC4700] text-white text-[13px] font-semibold px-4 py-2.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp {PHONE_PRIMARY}
                  </a>
                </div>
              )}

              {!quoteGenerated && calculation.valid && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12.5px] text-[#475569]">
                  <span>Need immediate assistance?</span>
                  <div className="flex items-center gap-4">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1F6E3A] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp {PHONE_PRIMARY}
                    </a>
                    <a
                      href={`tel:+234${PHONE_SECONDARY.slice(1)}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0F1E2E] hover:text-[#1F6E3A]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {PHONE_SECONDARY}
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

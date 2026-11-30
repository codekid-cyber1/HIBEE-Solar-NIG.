'use client';

import React from 'react';
import Image from 'next/image';
import { Home, Building2, RadioTower, Droplets } from 'lucide-react';
import heroSolarImg from '@/src/assets/images/hero_solar_rooftop_1795970936559.jpg';
import { SECTORS, SectorOption } from '@/lib/solarCalculator';

interface HeroSectionProps {
  onGetStarted: () => void;
  onSelectSector: (sector: SectorOption) => void;
}

const SECTOR_ICONS: Record<SectorOption, React.ComponentType<{ className?: string }>> = {
  'Residential Solar': Home,
  'Commercial Solar': Building2,
  'Telecom Power': RadioTower,
  'Water Pumping': Droplets,
};

export default function HeroSection({ onGetStarted, onSelectSector }: HeroSectionProps) {
  return (
    <section id="home" className="pt-4 sm:pt-6">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-[28px] overflow-hidden bg-[#0F1E2E] min-h-[430px] sm:min-h-[470px] lg:min-h-[510px] flex flex-col justify-between shadow-sm">
          {/* Background Solar Rooftop Photograph */}
          <Image
            src={heroSolarImg}
            alt="Commercial and residential building rooftop outfitted with monocrystalline solar panel arrays"
            fill
            priority
            sizes="(max-width: 1220px) 100vw, 1220px"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />

          {/* Measured contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1622]/88 via-[#0F1E2E]/60 to-[#0F1E2E]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/55 via-transparent to-transparent"
          />

          {/* Hero Foreground Copy */}
          <div className="relative z-10 px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-10 lg:pb-16 max-w-2xl my-auto">
            <h1
              data-hero-stagger
              className="font-display font-extrabold text-white tracking-tight leading-[1.06] text-[clamp(2.25rem,4.3vw,3.65rem)] text-balance"
            >
              Reliable Energy,
              <br />
              Brighter Tomorrow.
            </h1>

            <p
              data-hero-stagger
              className="mt-4 text-[15px] sm:text-[17px] leading-[1.6] text-slate-100/95 max-w-[46ch]"
            >
              Engineered solutions built for uninterrupted Nigerian power. Your trusted partner in
              solar energy solutions.
            </p>

            <div data-hero-stagger className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex items-center justify-center rounded-full bg-[#E65100] hover:bg-[#CC4700] text-white font-semibold text-[15px] px-7 py-3.5 whitespace-nowrap shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F57C00]"
              >
                Get Started Now
              </button>
            </div>
          </div>

          {/* Desktop Bottom-Right Cutout Strip with 4 Core Sector Badges */}
          <div
            data-hero-cutout
            className="hidden lg:block absolute bottom-0 right-0 z-20 bg-[#F6F7F5] rounded-tl-[28px] pt-4 pl-6 pr-5 pb-3"
          >
            {/* Top-right concave corner join */}
            <svg
              aria-hidden="true"
              className="absolute -top-7 right-0 w-7 h-7 text-[#F6F7F5] pointer-events-none"
              viewBox="0 0 28 28"
              fill="currentColor"
            >
              <path d="M28 0V28H0C15.464 28 28 15.464 28 0Z" />
            </svg>
            {/* Bottom-left concave corner join */}
            <svg
              aria-hidden="true"
              className="absolute bottom-0 -left-7 w-7 h-7 text-[#F6F7F5] pointer-events-none"
              viewBox="0 0 28 28"
              fill="currentColor"
            >
              <path d="M28 0V28H0C15.464 28 28 15.464 28 0Z" />
            </svg>

            <div className="grid grid-cols-4 gap-5">
              {SECTORS.map((sector) => {
                const Icon = SECTOR_ICONS[sector.id];
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => onSelectSector(sector.id)}
                    className="group flex flex-col items-center text-center gap-2 px-2 py-1 rounded-2xl hover:bg-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A]"
                  >
                    <span className="w-11 h-11 rounded-full bg-[#1F6E3A] group-hover:bg-[#16522B] text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[12.5px] font-semibold leading-tight text-[#0F1E2E] whitespace-pre-line">
                      {sector.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Core Sector Badges Strip */}
        <div className="lg:hidden mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white rounded-[22px] p-4 border border-black/[0.06]">
          {SECTORS.map((sector) => {
            const Icon = SECTOR_ICONS[sector.id];
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => onSelectSector(sector.id)}
                className="flex flex-col items-center justify-center text-center gap-2 p-2.5 rounded-xl hover:bg-[#F6F7F5] transition-colors cursor-pointer min-h-[44px]"
              >
                <span className="w-10 h-10 rounded-full bg-[#1F6E3A] text-white flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[12.5px] font-semibold leading-tight text-[#0F1E2E]">
                  {sector.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

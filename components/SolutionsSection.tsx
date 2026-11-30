'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import panelsInverterImg from '@/src/assets/images/solution_panels_inverter_1795970936582.jpg';
import batteriesImg from '@/src/assets/images/solution_batteries_1795970938538.jpg';
import electricalInstallImg from '@/src/assets/images/solution_electrical_install_1795970938249.jpg';
import solarFarmImg from '@/src/assets/images/vcut_solar_farm_1795970936445.jpg';
import { ALL_SERVICES, VALUE_HIGHLIGHTS } from '@/lib/solarCalculator';

interface SolutionsSectionProps {
  onRequestQuote: () => void;
}

const FEATURED_CARDS = [
  {
    title: 'Solar Panels & Inverters',
    image: panelsInverterImg,
    alt: 'Monocrystalline solar panels and wall-mounted hybrid solar inverter',
    bullets: [
      'Solar Panel Sales & Installation',
      'Hybrid & Off-Grid Inverters',
      'System Design & Consultation',
    ],
  },
  {
    title: 'Lithium & Tubular Batteries',
    image: batteriesImg,
    alt: 'Lithium LiFePO4 and deep-cycle tubular solar storage batteries',
    bullets: [
      'Lithium & Tubular Batteries',
      'Deep-Cycle Energy Storage',
      '100% Genuine Hardware',
    ],
  },
  {
    title: 'Electrical & Maintenance',
    image: electricalInstallImg,
    alt: 'Solar inverter and electrical breaker distribution panel installation',
    bullets: [
      'Electrical Installations',
      'Maintenance & Support',
      'Excellent After-Sales Support',
    ],
  },
];

export default function SolutionsSection({ onRequestQuote }: SolutionsSectionProps) {
  const [showAllServices, setShowAllServices] = useState(false);

  return (
    <section id="solutions" className="mt-12 sm:mt-14 scroll-mt-24" data-reveal>
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left Side: Header + 3 Rounded Solution Photo Cards */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-tight text-[#0F1E2E]">
                Our Solutions
              </h2>
              <button
                type="button"
                onClick={() => setShowAllServices((prev) => !prev)}
                aria-expanded={showAllServices}
                aria-controls="all-services-panel"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[13px] font-semibold px-4 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A]"
              >
                {showAllServices ? 'Hide All' : 'View All'}
                {showAllServices ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FEATURED_CARDS.map((card) => (
                <article
                  key={card.title}
                  data-solution-card
                  className="bg-white rounded-[22px] p-3 border border-black/[0.06] flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-[#F1F5F2]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 240px"
                      referrerPolicy="no-referrer"
                      className={`object-cover ${
                        card.title === 'Lithium & Tubular Batteries'
                          ? 'scale-[1.16] object-[72%_58%]'
                          : 'object-center'
                      }`}
                    />
                  </div>
                  <div className="pt-3.5 pb-1 px-1 flex-1 flex flex-col">
                    <h3 className="font-display font-bold text-[15px] leading-snug text-[#0F1E2E]">
                      {card.title}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-[12.5px] leading-snug text-[#475569]">
                      {card.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-1.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1F6E3A] shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Side: Asymmetric Bento Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {/* Dark Slate Card: 24/7 Power Backup */}
            <div
              data-bento-tile
              className="rounded-[22px] bg-[#0F1E2E] text-white p-5 sm:p-6 flex flex-col justify-between min-h-[154px]"
            >
              <div className="font-display font-extrabold text-[34px] sm:text-[38px] leading-none tracking-tight tabular-nums">
                24/7
              </div>
              <div className="mt-4">
                <div className="font-display font-semibold text-[15.5px] text-white">
                  Power Backup
                </div>
                <p className="mt-1 text-[12px] text-slate-300">
                  Customer Satisfaction Guaranteed
                </p>
              </div>
            </div>

            {/* Warm Solar Orange Card: 100% Genuine Hardware */}
            <div
              data-bento-tile
              className="rounded-[22px] bg-gradient-to-br from-[#F57C00] to-[#E65100] text-white p-5 sm:p-6 flex flex-col justify-between min-h-[154px]"
            >
              <div className="font-display font-extrabold text-[34px] sm:text-[38px] leading-none tracking-tight tabular-nums">
                100%
              </div>
              <div className="mt-4">
                <div className="font-display font-semibold text-[15.5px] text-white">
                  Genuine Hardware
                </div>
                <p className="mt-1 text-[12px] text-orange-50/90">
                  Quality Products
                </p>
              </div>
            </div>

            {/* Bottom Full-Width Diagonal Split Card: Off-Grid & Hybrid + Solar Photo */}
            <div
              data-bento-tile
              className="col-span-2 relative rounded-[22px] overflow-hidden min-h-[172px] bg-[#0F1E2E]"
            >
              {/* Solar Array Photo on Right */}
              <Image
                src={solarFarmImg}
                alt="High-efficiency solar photovoltaic installation"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0F1E2E]/45 via-[#0F1E2E]/55 to-[#0F1E2E]/85"
              />

              {/* Diagonal Green Shape on Left */}
              <div
                className="absolute inset-y-0 left-0 w-[62%] bg-[#2E7D32] z-10"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 74% 100%, 0 100%)',
                }}
              />

              {/* Split Content */}
              <div className="relative z-20 h-full min-h-[172px] grid grid-cols-2 items-center px-4 sm:px-6 py-5 gap-3 sm:gap-4">
                <div className="text-white pr-2 sm:pr-3">
                  <div className="font-display font-bold text-[16px] sm:text-[19px] lg:text-[21px] leading-tight">
                    Off-Grid &amp;
                    <br />
                    Hybrid
                  </div>
                  <p className="mt-2 text-[11.5px] sm:text-[12.5px] text-emerald-50/95">
                    Affordable Prices
                  </p>
                </div>

                <div className="text-right text-white pl-2">
                  <div className="font-display font-extrabold text-[16px] sm:text-[19px] lg:text-[21px] leading-tight">
                    Professional
                    <br />
                    Installation
                  </div>
                  <p className="mt-2 text-[11px] sm:text-[12px] text-slate-200">
                    Your Trusted Partner in Solar Energy Solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Value Highlights Strip (2x4 on Mobile/Tablet, 4x2 on Desktop) */}
        <div className="mt-6 pt-5 border-t border-black/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-2.5 text-left sm:text-center text-[12.5px] sm:text-[13px] font-medium text-[#0F1E2E]">
          {VALUE_HIGHLIGHTS.map((item) => (
            <div key={item} className="flex items-center sm:justify-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#1F6E3A] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Expandable Full 6-Services Catalog Panel */}
        {showAllServices && (
          <div
            id="all-services-panel"
            className="mt-6 rounded-[24px] bg-white border border-black/[0.07] p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/[0.06]">
              <div>
                <h3 className="font-display font-bold text-[20px] text-[#0F1E2E]">
                  Complete Solar Services &amp; Engineering Scope
                </h3>
                <p className="mt-1 text-[14px] text-[#475569]">
                  End-to-end delivery from energy audit and hardware supply to neat electrical
                  commissioning.
                </p>
              </div>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center rounded-full bg-[#E65100] hover:bg-[#CC4700] text-white text-[13.5px] font-semibold px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Request Custom Quote
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ALL_SERVICES.map((service, index) => (
                <div
                  key={service.title}
                  className="rounded-[18px] bg-[#F6F7F5] p-5 border border-black/[0.04]"
                >
                  <div className="text-[12px] font-semibold text-[#1F6E3A] tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </div>
                  <h4 className="mt-1 font-display font-bold text-[16px] text-[#0F1E2E]">
                    {service.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                    {service.description}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {service.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-[12.5px] font-medium text-[#0F1E2E]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#1F6E3A] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

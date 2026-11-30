'use client';

import React from 'react';
import Image from 'next/image';
import vcutHouseImg from '@/src/assets/images/vcut_solar_house_1795970935674.jpg';
import vcutFarmImg from '@/src/assets/images/vcut_solar_farm_1795970936445.jpg';

interface GreenFutureSectionProps {
  onRequestConsultation: () => void;
}

export default function GreenFutureSection({ onRequestConsultation }: GreenFutureSectionProps) {
  return (
    <section id="about" className="mt-8 sm:mt-10 scroll-mt-24" data-reveal>
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-[28px] overflow-hidden bg-[#F6F7F5]">
          {/* Mobile & Tablet Layout (< 1024px): Clean editorial card dipping into side-by-side photos */}
          <div className="lg:hidden rounded-[26px] overflow-hidden border border-black/[0.06] bg-white">
            <div className="px-6 py-7 sm:px-10 sm:py-8 text-center relative z-10 bg-white">
              <h2 className="font-display font-extrabold text-[26px] sm:text-[30px] leading-tight text-[#0F1E2E] text-balance">
                Create a Greener Future.
              </h2>
              <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#475569] max-w-[46ch] mx-auto">
                Reliable energy, brighter tomorrow. Accessible solar power designed to lower fuel
                costs and keep your operations running smoothly.
              </p>
              <button
                type="button"
                onClick={onRequestConsultation}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[14px] font-semibold px-6 py-3 whitespace-nowrap transition-colors cursor-pointer"
              >
                Request a Free Consultation
              </button>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-0">
              {/* Subtle downward white V-point bridging card into the two photos */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 28"
                preserveAspectRatio="none"
                className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-[220px] h-[28px] z-10 pointer-events-none text-white"
              >
                <polygon points="0,0 400,0 200,28" fill="currentColor" />
              </svg>

              <div className="relative h-[200px] sm:h-[240px]">
                <Image
                  src={vcutHouseImg}
                  alt="Modern residential property powered by rooftop and ground-mounted solar panels"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative h-[200px] sm:h-[240px]">
                <Image
                  src={vcutFarmImg}
                  alt="Expansive ground-mounted monocrystalline solar panel array under clear sky"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Desktop Layout (>= 1024px): Two Side-by-Side Photos with Prominent Downward V-Cutout */}
          <div className="hidden lg:grid grid-cols-2 relative h-[350px] xl:h-[360px]">
            <div className="relative h-full overflow-hidden">
              <Image
                src={vcutHouseImg}
                alt="Modern residential property powered by rooftop and ground-mounted solar panels"
                fill
                sizes="610px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>

            <div className="relative h-full overflow-hidden">
              <Image
                src={vcutFarmImg}
                alt="Expansive ground-mounted monocrystalline solar panel array under clear sky"
                fill
                sizes="610px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>

            {/* Central Prominent Downward White V-Cutout */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none z-10"
            >
              <svg
                viewBox="0 0 1200 360"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                <path
                  d="M 195 0 L 1005 0 L 622 312 Q 600 330 578 312 Z"
                  fill="#F6F7F5"
                />
              </svg>
            </div>

            {/* Centered V-Cutout Editorial Content */}
            <div className="absolute inset-x-0 top-0 z-20 flex flex-col items-center text-center pt-8 xl:pt-9 px-6">
              <h2 className="font-display font-extrabold text-[29px] xl:text-[33px] tracking-tight leading-tight text-[#0F1E2E] text-balance max-w-[360px] xl:max-w-[420px]">
                Create a Greener Future.
              </h2>
              <p className="mt-2.5 text-[14px] xl:text-[15px] leading-[1.55] text-[#475569] max-w-[320px] xl:max-w-[380px]">
                Reliable energy, brighter tomorrow. Accessible solar power designed to lower fuel
                costs and keep your operations running smoothly.
              </p>
              <button
                type="button"
                onClick={onRequestConsultation}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[13.5px] font-semibold px-6 py-2.5 whitespace-nowrap shadow-xs transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A]"
              >
                Request a Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

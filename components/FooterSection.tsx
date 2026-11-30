'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, MessageCircle } from 'lucide-react';
import solarFarmImg from '@/src/assets/images/vcut_solar_farm_1795970936445.jpg';
import {
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  REGISTRATION_NUMBER,
  WHATSAPP_NUMBER_INTL,
} from '@/lib/solarCalculator';

interface FooterSectionProps {
  onGetStarted: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solar Solutions', href: '#solutions' },
  { label: 'Load Calculator', href: '#calculator' },
  { label: 'Contact', href: '#contact' },
];

export default function FooterSection({ onGetStarted }: FooterSectionProps) {
  return (
    <>
      {/* Bottom Wide Sunset Solar Banner */}
      <section className="mt-12 sm:mt-14" data-reveal>
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="relative rounded-[28px] overflow-hidden min-h-[240px] sm:min-h-[270px] flex items-center justify-center text-center px-6 py-12 bg-[#0F1E2E]">
            <Image
              src={solarFarmImg}
              alt="Solar panel array illuminated by golden hour sunlight"
              fill
              sizes="(max-width: 1220px) 100vw, 1220px"
              referrerPolicy="no-referrer"
              className="object-cover object-bottom"
            />
            {/* Warm Golden Sunset Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/90 via-[#9A3412]/50 to-[#0F1E2E]/70"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 38% 18%, rgba(245, 158, 11, 0.45), transparent 58%)',
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] leading-tight text-white tracking-tight text-balance">
                Let&apos;s Go Solar Today
              </h2>
              <p className="mt-2.5 text-[14.5px] sm:text-[16px] text-amber-50/95 max-w-[48ch] mx-auto">
                Let&apos;s Go Solar Today for a Greener and Cost-Effective Future!
              </p>
              <button
                type="button"
                onClick={onGetStarted}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[14px] font-semibold px-7 py-3 whitespace-nowrap shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Dark Slate Footer */}
      <footer id="contact" className="mt-12 bg-[#0F1E2E] text-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-9">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Brand & Tagline */}
            <div>
              <div className="font-display font-extrabold text-[15px] tracking-tight text-white">
                HIBEE SOLAR NIG. ENTERPRISES
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-slate-300 tabular-nums">
                <span>{REGISTRATION_NUMBER}</span>
                <span aria-hidden="true">·</span>
                <span>...Reliable Energy, Brighter Tomorrow</span>
              </div>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap lg:flex-nowrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-slate-200 shrink-0"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Clickable Phone & WhatsApp Contact Details */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-[14px] tabular-nums">
              <a
                href={`tel:+234${PHONE_PRIMARY.slice(1)}`}
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#F57C00] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#F57C00]" />
                {PHONE_PRIMARY}
              </a>

              <a
                href={`tel:+234${PHONE_SECONDARY.slice(1)}`}
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#F57C00] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#F57C00]" />
                {PHONE_SECONDARY}
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_INTL}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp 08146522221"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[12.5px] font-semibold px-3.5 py-2 whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-slate-400">
            <span>Your Trusted Partner in Solar Energy Solutions</span>
            <span>
              © {new Date().getFullYear()} HIBEE SOLAR NIG. ENTERPRISES ({REGISTRATION_NUMBER})
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

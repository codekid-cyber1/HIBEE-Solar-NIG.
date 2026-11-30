'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { REGISTRATION_NUMBER } from '@/lib/solarCalculator';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solar Solutions', href: '#solutions' },
  { label: 'Load Calculator', href: '#calculator' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F7F5]/95 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark + Registration */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6E3A] rounded-lg"
          aria-label="HIBEE SOLAR NIG. ENTERPRISES Home"
        >
          <span className="w-10 h-10 rounded-xl bg-white border border-black/[0.07] shadow-xs flex items-center justify-center shrink-0">
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="14" cy="9.5" r="4.5" fill="#F57C00" />
              <path
                d="M14 2V3.8M7.5 4.8L8.8 6.1M20.5 4.8L19.2 6.1M5 9.5H6.8M21.2 9.5H23"
                stroke="#E65100"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M4 22.5L7.5 14.5H20.5L24 22.5H4Z"
                fill="#1F6E3A"
              />
              <path
                d="M9.8 14.5L8.2 22.5M14 14.5V22.5M18.2 14.5L19.8 22.5M5.8 18.5H22.2"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-[13px] sm:text-[15px] tracking-tight text-[#0F1E2E] whitespace-nowrap">
              HIBEE SOLAR NIG. ENTERPRISES
            </span>
            <span className="text-[11px] font-medium text-[#475569] tabular-nums whitespace-nowrap">
              {REGISTRATION_NUMBER}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#334155]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#1F6E3A] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#1F6E3A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6E3A] rounded-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[13.5px] font-semibold px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors duration-200 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A]"
          >
            Get Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-black/10 bg-white text-[#0F1E2E] hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-black/[0.06] bg-white px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-[15px] font-medium text-[#0F1E2E] hover:bg-[#F6F7F5] hover:text-[#1F6E3A] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[14px] font-semibold py-3 px-5 transition-colors cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

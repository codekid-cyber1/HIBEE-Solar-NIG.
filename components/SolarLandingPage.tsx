'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import GreenFutureSection from './GreenFutureSection';
import SolutionsSection from './SolutionsSection';
import SuccessStoriesSection from './SuccessStoriesSection';
import LoadCalculatorSection from './LoadCalculatorSection';
import FooterSection from './FooterSection';
import ConsultationModal from './ConsultationModal';
import { SectorOption } from '@/lib/solarCalculator';

export default function SolarLandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedSector, setSelectedSector] = useState<SectorOption>('Residential Solar');
  const [loadWattsInput, setLoadWattsInput] = useState<string>('2200');
  const [backupHours, setBackupHours] = useState<number>(10);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Staggered Hero Entrance
      gsap.from('[data-hero-stagger]', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-hero-cutout]', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        delay: 0.28,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-triggered Section Reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Staggered Solution Cards & Bento Tiles
      gsap.from('[data-solution-card]', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#solutions',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-bento-tile]', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#solutions',
          start: 'top 84%',
          once: true,
        },
      });

      // Success Stories entering from the side
      gsap.from('[data-story-slide]', {
        x: 64,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#stories',
          start: 'top 84%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const applySectorChange = (sector: SectorOption, shouldScroll = false) => {
    setSelectedSector(sector);
    const defaults: Record<SectorOption, { watts: string; hours: number }> = {
      'Residential Solar': { watts: '2200', hours: 10 },
      'Commercial Solar': { watts: '5500', hours: 10 },
      'Telecom Power': { watts: '4000', hours: 18 },
      'Water Pumping': { watts: '2500', hours: 6 },
    };
    const preset = defaults[sector];
    setLoadWattsInput(preset.watts);
    setBackupHours(preset.hours);
    if (shouldScroll) {
      scrollToCalculator();
    }
  };

  const handleTrySimilarSystem = (sector: SectorOption, watts: number, hours: number) => {
    setSelectedSector(sector);
    setLoadWattsInput(String(watts));
    setBackupHours(hours);
    scrollToCalculator();
  };

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#0F1E2E]">
      <Navbar onOpenQuote={() => setModalOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onGetStarted={scrollToCalculator}
          onSelectSector={(sector) => applySectorChange(sector, true)}
        />

        <GreenFutureSection onRequestConsultation={() => setModalOpen(true)} />

        <SolutionsSection onRequestQuote={() => setModalOpen(true)} />

        <SuccessStoriesSection onTrySimilarSystem={handleTrySimilarSystem} />

        <LoadCalculatorSection
          selectedSector={selectedSector}
          onSectorChange={(sector) => applySectorChange(sector, false)}
          loadWattsInput={loadWattsInput}
          onLoadWattsChange={setLoadWattsInput}
          backupHours={backupHours}
          onBackupHoursChange={setBackupHours}
        />
      </main>

      <FooterSection onGetStarted={() => setModalOpen(true)} />

      {modalOpen && (
        <ConsultationModal
          open={modalOpen}
          initialSector={selectedSector}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

'use client';

import React, { useRef, useState } from 'react';
import { Quote, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  StoryCategory,
  SuccessStory,
  filterSuccessStories,
} from '@/lib/successStories';
import { SectorOption } from '@/lib/solarCalculator';

interface SuccessStoriesSectionProps {
  onTrySimilarSystem: (sector: SectorOption, watts: number, hours: number) => void;
}

const FILTER_TABS: Array<{ id: StoryCategory; label: string }> = [
  { id: 'All', label: 'All Stories' },
  { id: 'Residential', label: 'Residential' },
  { id: 'Commercial', label: 'Commercial' },
];

export default function SuccessStoriesSection({
  onTrySimilarSystem,
}: SuccessStoriesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<StoryCategory>('All');
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const visibleStories = filterSuccessStories(activeCategory);

  const handleCategoryChange = (category: StoryCategory) => {
    setActiveCategory(category);
    if (scrollTrackRef.current) {
      scrollTrackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!scrollTrackRef.current) return;
    const step = Math.min(400, scrollTrackRef.current.clientWidth * 0.8);
    scrollTrackRef.current.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="stories" className="mt-12 sm:mt-14 scroll-mt-24 overflow-hidden" data-reveal>
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        {/* Section Header + Filter Tabs + Side Scroll Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-tight text-[#0F1E2E] text-balance">
              Success Stories
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569] max-w-[54ch]">
              Verified residential and commercial installations delivering dependable daily power.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3">
            <div
              role="tablist"
              aria-label="Filter success stories by client type"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#E8EBE7]"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A] ${
                      isActive
                        ? 'bg-white text-[#0F1E2E] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F1E2E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll stories left"
                className="w-10 h-10 rounded-full bg-white border border-black/[0.08] hover:border-[#1F6E3A] text-[#0F1E2E] hover:text-[#1F6E3A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll stories right"
                className="w-10 h-10 rounded-full bg-white border border-black/[0.08] hover:border-[#1F6E3A] text-[#0F1E2E] hover:text-[#1F6E3A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Side-Scrolling Track */}
        <div
          ref={scrollTrackRef}
          data-testid="success-stories-track"
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {visibleStories.map((story: SuccessStory) => (
            <article
              key={story.id}
              data-story-slide
              data-testid={`story-card-${story.id}`}
              className="shrink-0 w-[85vw] sm:w-[360px] lg:w-[390px] snap-start rounded-[22px] bg-white border border-black/[0.06] p-5 sm:p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                {/* Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-medium text-[#475569]">
                  <span className="font-semibold text-[#1F6E3A]">{story.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.location}</span>
                </div>

                {/* Compact Outcome Row */}
                <div className="mt-3 pt-3 border-t border-black/[0.06]">
                  <div className="font-display font-extrabold text-[18px] tracking-tight text-[#0F1E2E] tabular-nums">
                    {story.outcomePrimary}
                  </div>
                  <div className="mt-0.5 text-[12.5px] font-semibold text-[#E65100] tabular-nums">
                    {story.outcomeSecondary}
                  </div>
                </div>

                {/* Concise Short Quote */}
                <blockquote className="mt-3.5">
                  <Quote
                    aria-hidden="true"
                    className="w-4 h-4 text-[#1F6E3A]/35 mb-1.5"
                  />
                  <p className="text-[14px] leading-[1.6] text-[#334155]">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </blockquote>
              </div>

              {/* Client Attribution & Action */}
              <div className="mt-5 pt-3.5 border-t border-black/[0.06] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-display font-bold text-[14px] text-[#0F1E2E] truncate">
                    {story.clientName}
                  </div>
                  <div className="text-[12px] text-[#475569] truncate">
                    {story.organization}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onTrySimilarSystem(story.sector, story.presetWatts, story.presetHours)
                  }
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1F6E3A] hover:text-[#16522B] whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3A] rounded-md"
                >
                  <span>Size Similar</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

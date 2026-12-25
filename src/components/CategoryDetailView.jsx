import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import InstagramIcon from './InstagramIcon';

/**
 * Reusable detail view for any selected Instagram network category.
 * Displays agency-reported category statistics and the Top 5 featured pages
 * with exact Instagram profile links — zero fabricated avatars or profile stats.
 */
const CategoryDetailView = ({
  category,
  categoryIndex,
  totalCategories,
  onBack,
  onSelectCategory,
  prevCategory,
  nextCategory,
}) => {
  const stats = [
    { label: 'Total Pages', value: String(category.totalPages) },
    { label: 'Total Followers', value: category.totalFollowers },
    { label: 'Average Views', value: category.averageViews },
    { label: 'Best Reel Views', value: category.bestReelViews },
  ];

  return (
    <div className="network-detail-enter">
      {/* Top Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/12">
        <button
          type="button"
          data-sfx="none"
          onClick={onBack}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-[#C6A14A] text-white hover:text-[#060E1F] border border-white/25 hover:border-[#C6A14A] text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Categories</span>
        </button>

        <span className="text-[11px] font-medium tracking-[0.2em] text-[#DFBE6C] uppercase">
          Category {String(categoryIndex + 1).padStart(2, '0')} /{' '}
          {String(totalCategories).padStart(2, '0')}
        </span>
      </div>

      {/* Category Title */}
      <div className="pt-8 md:pt-10 pb-8 md:pb-10">
        <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
          <span>Our Creator Network</span>
        </p>

        <h3 className="font-condensed font-bold uppercase text-white text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.92] tracking-[0.01em]">
          {category.name}
        </h3>
      </div>

      {/* 4 Supplied Category Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-[#0B1934] border border-white/15 p-5 sm:p-6 flex flex-col justify-between gap-2"
          >
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] text-[#9AA7BD] uppercase">
              {stat.label}
            </span>
            <span className="font-condensed font-bold text-white text-3xl sm:text-4xl lg:text-[2.6rem] leading-none tracking-[0.01em]">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[11px] text-[#9AA7BD] tracking-[0.02em]">
        * Total followers, average views, and best reel views are agency-reported estimates.
      </p>

      {/* Top 5 Featured Instagram Pages */}
      <div className="mt-12 md:mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-white/15">
          <h4 className="font-condensed font-semibold uppercase text-white text-2xl sm:text-3xl tracking-[0.03em]">
            Top 5 Featured <span className="text-[#DFBE6C]">Instagram Pages</span>
          </h4>
          <span className="text-[11px] font-medium tracking-[0.16em] text-[#9AA7BD] uppercase">
            Ranked 01 – 05
          </span>
        </div>

        <ul className="divide-y divide-white/12 border-b border-white/12">
          {category.topPages.map((page) => (
            <li
              key={`${category.id}-${page.rank}-${page.username}`}
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.025] px-2 -mx-2 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                {/* Numbered Ranking Badge */}
                <span className="w-10 h-10 rounded-full bg-[#0B1934] border border-[#C6A14A]/60 text-[#DFBE6C] font-condensed text-xl font-bold flex items-center justify-center shrink-0">
                  {page.rank}
                </span>

                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-4 h-4 text-[#DFBE6C]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base sm:text-lg font-semibold text-white truncate">
                      @{page.username}
                    </p>
                    <p className="text-[11px] text-[#9AA7BD] truncate">
                      Instagram Profile
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={page.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 pl-5 pr-2 py-2 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-200 hover:-translate-y-0.5 sm:shrink-0"
              >
                <span>Visit Instagram</span>
                <span className="w-6 h-6 rounded-full bg-[#060E1F] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Category Traversal Controls */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        {prevCategory ? (
          <button
            type="button"
            data-sfx="none"
            onClick={() => onSelectCategory(prevCategory.id)}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#A9B7CF] hover:text-[#DFBE6C] uppercase transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="truncate max-w-[190px] sm:max-w-[260px]">
              {prevCategory.name}
            </span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          data-sfx="none"
          onClick={onBack}
          className="text-[11px] font-medium tracking-[0.18em] text-white/75 hover:text-[#DFBE6C] uppercase transition-colors cursor-pointer"
        >
          All Categories
        </button>

        {nextCategory ? (
          <button
            type="button"
            data-sfx="none"
            onClick={() => onSelectCategory(nextCategory.id)}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#A9B7CF] hover:text-[#DFBE6C] uppercase transition-colors cursor-pointer"
          >
            <span className="truncate max-w-[190px] sm:max-w-[260px]">
              {nextCategory.name}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
};

export default CategoryDetailView;

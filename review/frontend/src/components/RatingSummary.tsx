import React from 'react';
import { PublicStats } from '../types/review';
import { StarRating } from './StarRating';
import { Star, FilterX } from 'lucide-react';

interface RatingSummaryProps {
  stats: PublicStats;
  selectedRatingFilter?: number | null;
  onFilterChange?: (rating: number | null) => void;
}

export const RatingSummary: React.FC<RatingSummaryProps> = ({
  stats,
  selectedRatingFilter,
  onFilterChange,
}) => {
  const { totalReviews, averageRating, distribution } = stats;

  const getPercentage = (count: number) => {
    if (!totalReviews || totalReviews === 0) return 0;
    return Math.round((count / totalReviews) * 100);
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Average Rating Highlight Box */}
        <div className="md:col-span-5 flex flex-col items-center justify-center text-center p-5 bg-gradient-to-br from-brand-offwhite via-white to-amber-50/30 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-baseline gap-1">
            <span className="text-5xl sm:text-6xl font-black font-outfit text-slate-900 tracking-tight">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-xl font-bold font-outfit text-slate-400">/ 5</span>
          </div>
          <div className="my-2">
            <StarRating value={Math.round(averageRating)} readOnly size="md" />
          </div>
          <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">
            Based on {totalReviews} Verified {totalReviews === 1 ? 'Review' : 'Reviews'}
          </span>
        </div>

        {/* Distribution Progress Bars */}
        <div className="md:col-span-7 space-y-2.5">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = distribution[star as keyof typeof distribution] || 0;
            const pct = getPercentage(count);
            const isSelected = selectedRatingFilter === star;

            return (
              <button
                key={star}
                type="button"
                onClick={() => onFilterChange?.(isSelected ? null : star)}
                className={`w-full flex items-center gap-3 group text-xs text-left p-2 rounded-2xl transition-all active:scale-[0.99] touch-manipulation ${
                  isSelected
                    ? 'bg-amber-100/70 border border-amber-400 shadow-xs'
                    : 'hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-1 w-12 font-extrabold text-slate-800 flex-shrink-0">
                  <span>{star}</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </div>

                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500 shadow-xs"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="w-16 text-right font-mono text-slate-600 flex justify-end gap-1 flex-shrink-0 text-[11px]">
                  <span className="font-bold text-slate-900">{count}</span>
                  <span className="text-slate-400">({pct}%)</span>
                </div>
              </button>
            );
          })}

          {selectedRatingFilter && (
            <div className="pt-2 text-right">
              <button
                onClick={() => onFilterChange?.(null)}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:underline bg-brand-green/10 px-3 py-1.5 rounded-full"
              >
                <FilterX className="w-3.5 h-3.5" />
                <span>Showing {selectedRatingFilter}-Star Reviews (Reset Filter)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

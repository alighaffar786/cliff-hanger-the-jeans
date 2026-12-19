import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  value,
  onChange,
  readOnly = false,
  size = 'md',
  showLabel = false,
}) => {
  const [hoverRating, setHoverRating] = useState<number>(0);

  const starSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6 sm:w-7 sm:h-7',
    lg: 'w-8 h-8 sm:w-9 sm:h-9',
    xl: 'w-10 h-10 sm:w-12 sm:h-12',
  };

  const labels = [
    '',
    'Need Improvement 🙁',
    'Fair Quality 😐',
    'Good Fit & Style 🙂',
    'Great Jeans! 😄',
    'Perfect Denim! Highly Recommend! 🔥',
  ];

  const currentDisplay = hoverRating || value;

  const handleClick = (star: number) => {
    if (readOnly || !onChange) return;
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(20);
      } catch (e) {}
    }
    onChange(star);
  };

  return (
    <div className="flex flex-col items-center sm:items-start gap-2 select-none">
      <div className="flex items-center gap-1.5 sm:gap-2">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= currentDisplay;
          return (
            <button
              key={star}
              type="button"
              disabled={readOnly}
              onClick={() => handleClick(star)}
              onMouseEnter={() => !readOnly && setHoverRating(star)}
              onMouseLeave={() => !readOnly && setHoverRating(0)}
              onTouchStart={() => !readOnly && setHoverRating(star)}
              aria-label={`Rate ${star} out of 5 stars`}
              className={`relative p-1 transition-all duration-200 transform ${
                !readOnly
                  ? 'hover:scale-125 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400/40 rounded-full cursor-pointer touch-manipulation'
                  : 'cursor-default'
              }`}
            >
              <Star
                className={`${starSizes[size]} transition-all duration-200 ${
                  isFilled
                    ? 'fill-amber-400 text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)]'
                    : 'fill-slate-100 text-slate-300'
                }`}
              />
            </button>
          );
        })}
      </div>
      {showLabel && currentDisplay > 0 && (
        <div className="px-3.5 py-1 bg-amber-400/15 border border-amber-400/30 rounded-full text-xs font-bold text-amber-900 tracking-wide animate-fade-in text-center shadow-xs">
          {labels[currentDisplay]}
        </div>
      )}
    </div>
  );
};

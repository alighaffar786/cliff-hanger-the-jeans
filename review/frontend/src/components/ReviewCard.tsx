import React from 'react';
import { Review } from '../types/review';
import { StarRating } from './StarRating';
import { QrCode, CheckCircle, Sparkles, Quote } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const formattedDate = new Date(review.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div
      className={`relative p-5 sm:p-6 rounded-3xl transition-all duration-300 ${
        review.isFeatured
          ? 'bg-gradient-to-br from-white via-amber-50/40 to-emerald-50/20 border-2 border-amber-400/80 shadow-md hover:shadow-lg'
          : 'bg-white border border-slate-200/80 shadow-sm hover:shadow-md'
      }`}
    >
      {review.isFeatured && (
        <div className="absolute -top-3 right-6 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-3 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
          <Sparkles className="w-3 h-3 fill-slate-950" /> Featured Review
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <StarRating value={review.rating} readOnly size="sm" />
        <span className="text-[11px] text-slate-400 font-mono font-medium">{formattedDate}</span>
      </div>

      <div className="relative mb-4">
        <Quote className="w-6 h-6 text-brand-green/10 absolute -top-2 -left-2 rotate-180" />
        <p className="text-slate-800 text-sm leading-relaxed relative z-10 pl-2 font-normal italic">
          "{review.review}"
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-brand-green text-white font-bold flex items-center justify-center text-xs shadow-xs">
            {review.name.charAt(0).toUpperCase()}
          </div>
          <span className="font-extrabold text-slate-900">{review.name}</span>
        </div>

        <div className="flex items-center gap-1 text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full font-bold text-[10px] border border-emerald-200/60">
          {review.source === 'qr' ? (
            <>
              <QrCode className="w-3 h-3 text-emerald-600" />
              <span>Verified QR Scan</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-3 h-3 text-emerald-600" />
              <span>Verified Buyer</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

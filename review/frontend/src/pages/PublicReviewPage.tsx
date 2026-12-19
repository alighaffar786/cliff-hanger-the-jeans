import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Review, PublicStats } from '../types/review';
import { ReviewForm } from '../components/ReviewForm';
import { ReviewCard } from '../components/ReviewCard';
import { RatingSummary } from '../components/RatingSummary';
import { Sparkles, ShieldCheck, Award, ThumbsUp, RefreshCw, PenTool, Star } from 'lucide-react';

export const PublicReviewPage: React.FC = () => {
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const fetchStats = async () => {
    try {
      const data = await apiService.getPublicStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch rating stats', err);
    }
  };

  const fetchReviews = async (reset = false) => {
    setLoadingReviews(true);
    try {
      const currentPage = reset ? 1 : page;
      const res = await apiService.getPublicReviews(currentPage, 6, selectedRating || undefined);
      if (reset) {
        setReviews(res.data);
      } else {
        setReviews((prev) => (currentPage === 1 ? res.data : [...prev, ...res.data]));
      }
      setHasMore(res.pagination.page < res.pagination.pages);
    } catch (err) {
      console.error('Failed to fetch public reviews', err);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchReviews(true);
  }, [selectedRating]);

  const handleReviewSubmitted = () => {
    fetchStats();
    fetchReviews(true);
  };

  const scrollToReviewForm = () => {
    const element = document.getElementById('write-review');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-offwhite text-brand-black selection:bg-brand-green selection:text-white relative">
      {/* Mobile Quick Floating CTA Button */}
      <div className="fixed bottom-5 right-5 z-50 sm:hidden">
        <button
          onClick={scrollToReviewForm}
          className="px-5 py-3 bg-brand-green text-white font-extrabold text-xs rounded-full shadow-2xl flex items-center gap-2 border-2 border-white/20 active:scale-95 transition-all"
        >
          <PenTool className="w-4 h-4 text-amber-400" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Luxury Brand Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-slate-200/80 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-brand-green text-white font-black font-outfit rounded-2xl flex items-center justify-center text-xl tracking-tighter shadow-sm">
              C
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black font-outfit tracking-tight text-brand-green leading-none">
                CLIFFHANGER
              </h1>
              <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest block mt-0.5">
                THE JEANS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/60 shadow-xs">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden sm:inline">Verified Customer Reviews</span>
            <span className="sm:hidden">Verified</span>
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section className="py-8 sm:py-12 px-4 bg-gradient-to-b from-white via-white to-brand-offwhite border-b border-slate-200/60 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-400/15 text-amber-900 text-xs font-extrabold rounded-full tracking-wide">
            <Sparkles className="w-3.5 h-3.5 fill-amber-600 text-amber-600" />
            <span>Official QR Review System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-outfit text-slate-900 tracking-tight leading-tight">
            How Do Your Jeans Fit?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Your feedback inspires our commitment to fit perfection, premium fabric quality, and long-lasting denim durability.
          </p>

          <div className="pt-2 flex justify-center">
            <button
              onClick={scrollToReviewForm}
              className="px-6 py-2.5 bg-brand-green hover:bg-brand-darkgreen text-white font-extrabold text-xs rounded-full shadow-md transition-all flex items-center gap-2 active:scale-95"
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>Leave Your Review Now</span>
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-10">
        {/* Dynamic Rating Summary Section */}
        {stats && (
          <section>
            <RatingSummary
              stats={stats}
              selectedRatingFilter={selectedRating}
              onFilterChange={(rating) => {
                setSelectedRating(rating);
                setPage(1);
              }}
            />
          </section>
        )}

        {/* Customer Review Form */}
        <section id="write-review" className="scroll-mt-24">
          <ReviewForm source="qr" onSuccess={handleReviewSubmitted} />
        </section>

        {/* Approved Customer Reviews List */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
            <div>
              <h3 className="text-xl font-bold font-outfit text-slate-900">
                Verified Reviews
              </h3>
              <p className="text-xs text-slate-500">
                Real customer feedback from denim buyers.
              </p>
            </div>
            {selectedRating && (
              <span className="text-xs font-bold text-amber-800 bg-amber-100/70 px-3 py-1 rounded-full border border-amber-300">
                {selectedRating} Star Reviews
              </span>
            )}
          </div>

          {reviews.length === 0 && !loadingReviews ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500 text-sm shadow-xs">
              No reviews found matching criteria. Be the first to submit a review!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <ReviewCard key={rev._id} review={rev} />
              ))}
            </div>
          )}

          {/* Load More Button */}
          {hasMore && (
            <div className="text-center pt-4">
              <button
                disabled={loadingReviews}
                onClick={() => {
                  setPage((p) => p + 1);
                  fetchReviews();
                }}
                className="px-6 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-extrabold rounded-2xl shadow-xs transition-all inline-flex items-center gap-2 active:scale-95"
              >
                {loadingReviews ? (
                  <RefreshCw className="w-4 h-4 animate-spin text-brand-green" />
                ) : (
                  <ThumbsUp className="w-4 h-4 text-brand-green" />
                )}
                <span>Load More Reviews</span>
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 mt-16 py-8 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Privacy Guarded
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-brand-green" /> Premium Denim Craftsmanship
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} Cliffhanger The Jeans. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

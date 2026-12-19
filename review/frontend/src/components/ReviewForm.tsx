import React, { useState } from 'react';
import { StarRating } from './StarRating';
import { apiService } from '../services/api';
import { CheckCircle2, AlertCircle, Loader2, ShieldCheck, User, Mail, Sparkles, Send } from 'lucide-react';

interface ReviewFormProps {
  source?: 'qr' | 'website';
  onSuccess?: () => void;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({
  source = 'qr',
  onSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [review, setReview] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const quickPills = [
    'Perfect Fit & Sizing 👌',
    'Premium Heavyweight Denim 👖',
    'Super Comfortable All Day 😊',
    'Durable Stitching & Fabric 🧵',
    'Fast & Secure Delivery 🚚',
  ];

  const handlePillClick = (pillText: string) => {
    setReview((prev) => (prev ? `${prev} ${pillText}` : pillText));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (rating < 1 || rating > 5) {
      setErrorMsg('Please select a star rating from 1 to 5.');
      return;
    }

    if (!review.trim() || review.trim().length < 5) {
      setErrorMsg('Please write a review of at least 5 characters.');
      return;
    }

    setLoading(true);

    try {
      await apiService.submitReview({
        name: name.trim(),
        email: email.trim(),
        rating,
        review: review.trim(),
        source,
        hp_field: honeypot,
      });

      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to submit your review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border-2 border-brand-green/20 rounded-3xl p-6 sm:p-8 text-center shadow-xl animate-slide-up max-w-lg mx-auto space-y-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-brand-green">
            Thank You!
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
            Your review for <strong>Cliffhanger The Jeans</strong> has been received successfully and will appear publicly upon approval.
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setRating(5);
              setReview('');
            }}
            className="w-full sm:w-auto px-8 py-3.5 bg-brand-green text-white text-xs sm:text-sm font-bold rounded-2xl hover:bg-brand-darkgreen transition-all shadow-md active:scale-95"
          >
            Submit Another Review
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-lg hover:shadow-xl transition-all max-w-lg mx-auto space-y-6"
    >
      {/* Header */}
      <div className="text-center border-b border-slate-100 pb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/15 text-amber-900 text-[11px] font-extrabold rounded-full uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
          <span>Customer Review</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-outfit text-slate-900">
          Share Your Experience
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
          How do your new Cliffhanger jeans fit? Your honest feedback means everything to us.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-700 text-xs sm:text-sm animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="hp_field"
          tabIndex={-1}
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          autoComplete="off"
        />
      </div>

      {/* Rating Selector Card */}
      <div className="bg-gradient-to-br from-amber-50/40 via-white to-emerald-50/20 border border-amber-200/60 rounded-2xl p-4 sm:p-5 text-center space-y-2">
        <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider">
          Tap Stars To Rate <span className="text-rose-500">*</span>
        </label>
        <div className="flex justify-center py-1">
          <StarRating value={rating} onChange={setRating} size="xl" showLabel />
        </div>
      </div>

      {/* Customer Name */}
      <div className="space-y-1.5">
        <label htmlFor="customer-name" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
          Your Name <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="customer-name"
            type="text"
            required
            maxLength={100}
            placeholder="e.g. Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
          />
        </div>
      </div>

      {/* Customer Email */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="customer-email" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Your Email <span className="text-rose-500">*</span>
          </label>
          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-600" /> Never published
          </span>
        </div>
        <div className="relative">
          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="customer-email"
            type="email"
            required
            placeholder="e.g. alex@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
          />
        </div>
      </div>

      {/* Quick Tap Pills */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          Quick Tap Feedback (Optional)
        </label>
        <div className="flex flex-wrap gap-1.5">
          {quickPills.map((pill, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handlePillClick(pill)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-brand-green/10 hover:text-brand-green text-slate-700 rounded-xl text-xs font-medium transition-all active:scale-95 border border-slate-200/60"
            >
              + {pill}
            </button>
          ))}
        </div>
      </div>

      {/* Review Description */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="customer-review" className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Review Details <span className="text-rose-500">*</span>
          </label>
          <span className="text-[10px] font-mono font-bold text-slate-400">
            {review.length}/1000
          </span>
        </div>
        <textarea
          id="customer-review"
          required
          rows={4}
          maxLength={1000}
          placeholder="Share your fitting, fabric quality, and comfort details..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 px-6 bg-brand-green hover:bg-brand-darkgreen text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] touch-manipulation"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Submitting Review...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Review</span>
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-slate-400">
        🔒 Your email address remains 100% private and protected.
      </p>
    </form>
  );
};

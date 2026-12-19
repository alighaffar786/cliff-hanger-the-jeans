import React from 'react';
import { Review } from '../types/review';
import { StarRating } from './StarRating';
import { X, CheckCircle, XCircle, Trash2, Sparkles, QrCode, Globe, Mail, Calendar } from 'lucide-react';

interface AdminReviewModalProps {
  review: Review | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onToggleFeature: (id: string) => void;
  onDelete: (id: string) => void;
}

export const AdminReviewModal: React.FC<AdminReviewModalProps> = ({
  review,
  onClose,
  onApprove,
  onReject,
  onToggleFeature,
  onDelete,
}) => {
  if (!review) return null;

  const formattedCreated = new Date(review.createdAt).toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6 relative animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                review.status === 'approved'
                  ? 'bg-emerald-100 text-emerald-800'
                  : review.status === 'rejected'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {review.status}
            </span>

            {review.isFeatured && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 fill-amber-500" /> Featured
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold font-outfit text-slate-900">
            Review Details
          </h3>
        </div>

        {/* Customer Details Grid */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium">Customer Name:</span>
            <span className="font-bold text-slate-900">{review.name}</span>
          </div>

          {review.email && (
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> Private Email:
              </span>
              <span className="font-mono text-slate-800">{review.email}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium">Source:</span>
            <span className="font-semibold text-slate-800 flex items-center gap-1">
              {review.source === 'qr' ? (
                <>
                  <QrCode className="w-3.5 h-3.5 text-emerald-600" /> QR Code Scan
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5 text-sky-600" /> Direct Website
                </>
              )}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> Submitted:
            </span>
            <span className="text-slate-700 font-mono text-[11px]">{formattedCreated}</span>
          </div>
        </div>

        {/* Rating & Review Content */}
        <div className="space-y-3">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Rating Given
            </span>
            <StarRating value={review.rating} readOnly size="md" />
          </div>

          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Full Review Description
            </span>
            <div className="p-4 bg-slate-50 border border-slate-200/70 rounded-2xl text-slate-800 text-sm italic leading-relaxed">
              "{review.review}"
            </div>
          </div>
        </div>

        {/* Modal Action Controls */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {review.status !== 'approved' && (
              <button
                onClick={() => {
                  onApprove(review._id);
                  onClose();
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4" /> Approve
              </button>
            )}

            {review.status !== 'rejected' && (
              <button
                onClick={() => {
                  onReject(review._id);
                  onClose();
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
              >
                <XCircle className="w-4 h-4" /> Reject
              </button>
            )}

            <button
              onClick={() => {
                onToggleFeature(review._id);
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                review.isFeatured
                  ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {review.isFeatured ? 'Unfeature' : 'Feature'}
            </button>
          </div>

          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this review permanently?')) {
                onDelete(review._id);
                onClose();
              }
            }}
            className="px-4 py-2 bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

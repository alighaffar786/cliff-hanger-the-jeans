import React from 'react';
import { AdminStats } from '../types/review';
import { MessageSquare, Star, Clock, CheckCircle2, XCircle, QrCode } from 'lucide-react';

interface AdminStatsHeaderProps {
  stats: AdminStats | null;
}

export const AdminStatsHeader: React.FC<AdminStatsHeaderProps> = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {/* Total Reviews */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0">
          <MessageSquare className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Total Reviews
          </span>
          <span className="text-xl font-extrabold font-outfit text-slate-900">
            {stats.totalReviews}
          </span>
        </div>
      </div>

      {/* Average Rating */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center flex-shrink-0">
          <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
        </div>
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Avg Rating
          </span>
          <span className="text-xl font-extrabold font-outfit text-slate-900">
            {stats.averageRating.toFixed(1)} / 5
          </span>
        </div>
      </div>

      {/* Pending Reviews */}
      <div className="bg-white border border-amber-200 bg-gradient-to-br from-white to-amber-50/40 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center flex-shrink-0">
          <Clock className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
            Pending
          </span>
          <span className="text-xl font-extrabold font-outfit text-amber-700">
            {stats.pendingReviews}
          </span>
        </div>
      </div>

      {/* Approved Reviews */}
      <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
            Approved
          </span>
          <span className="text-xl font-extrabold font-outfit text-emerald-700">
            {stats.approvedReviews}
          </span>
        </div>
      </div>

      {/* Rejected Reviews */}
      <div className="bg-white border border-rose-200 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
          <XCircle className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block">
            Rejected
          </span>
          <span className="text-xl font-extrabold font-outfit text-rose-700">
            {stats.rejectedReviews}
          </span>
        </div>
      </div>

      {/* QR Source Reviews */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0">
          <QrCode className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            From QR Code
          </span>
          <span className="text-xl font-extrabold font-outfit text-slate-900">
            {stats.qrCount}
          </span>
        </div>
      </div>
    </div>
  );
};

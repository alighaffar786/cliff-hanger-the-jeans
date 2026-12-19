import React from 'react';
import { Review } from '../types/review';
import { StarRating } from './StarRating';
import {
  Eye,
  CheckCircle,
  XCircle,
  Trash2,
  Sparkles,
  QrCode,
  Globe,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface AdminReviewTableProps {
  reviews: Review[];
  loading: boolean;
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  filters: {
    status: string;
    rating: string;
    source: string;
    search: string;
    sort: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onPageChange: (page: number) => void;
  onView: (review: Review) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onToggleFeature: (id: string) => void;
  onDelete: (id: string) => void;
}

export const AdminReviewTable: React.FC<AdminReviewTableProps> = ({
  reviews,
  loading,
  pagination,
  filters,
  onFilterChange,
  onPageChange,
  onView,
  onApprove,
  onReject,
  onToggleFeature,
  onDelete,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by customer name or review..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          {/* Rating Filter */}
          <select
            value={filters.rating}
            onChange={(e) => onFilterChange('rating', e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>

          {/* Source Filter */}
          <select
            value={filters.source}
            onChange={(e) => onFilterChange('source', e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
          >
            <option value="all">All Sources</option>
            <option value="qr">QR Code</option>
            <option value="website">Website</option>
          </select>

          {/* Sort Filter */}
          <select
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="rating_high">Highest Rating</option>
            <option value="rating_low">Lowest Rating</option>
          </select>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50">
              <th className="py-3.5 px-4 rounded-l-xl">Customer</th>
              <th className="py-3.5 px-4">Rating</th>
              <th className="py-3.5 px-4">Review</th>
              <th className="py-3.5 px-4">Source</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4 text-right rounded-r-xl">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {loading ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                  Loading reviews...
                </td>
              </tr>
            ) : reviews.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                  No customer reviews found matching criteria.
                </td>
              </tr>
            ) : (
              reviews.map((rev) => (
                <tr
                  key={rev._id}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    rev.status === 'pending' ? 'bg-amber-50/20' : ''
                  }`}
                >
                  {/* Customer Info */}
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 flex items-center gap-1.5">
                        {rev.name}
                        {rev.isFeatured && (
                          <span title="Featured">
                            <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          </span>
                        )}
                      </span>
                      {rev.email && (
                        <span className="text-[11px] text-slate-400 font-mono">
                          {rev.email}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Rating */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StarRating value={rev.rating} readOnly size="sm" />
                  </td>

                  {/* Review Snippet */}
                  <td className="py-4 px-4 max-w-xs">
                    <p className="line-clamp-2 text-slate-700 font-normal">
                      "{rev.review}"
                    </p>
                  </td>

                  {/* Source */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                      {rev.source === 'qr' ? (
                        <>
                          <QrCode className="w-3 h-3 text-emerald-600" /> QR
                        </>
                      ) : (
                        <>
                          <Globe className="w-3 h-3 text-sky-600" /> Website
                        </>
                      )}
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        rev.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rev.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {rev.status}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="py-4 px-4 whitespace-nowrap text-slate-500 font-mono text-[11px]">
                    {new Date(rev.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </td>

                  {/* Action Buttons */}
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      {/* View Modal */}
                      <button
                        onClick={() => onView(rev)}
                        className="p-1.5 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Approve */}
                      {rev.status !== 'approved' && (
                        <button
                          onClick={() => onApprove(rev._id)}
                          className="p-1.5 hover:bg-emerald-50 text-emerald-600 hover:text-emerald-800 rounded-lg transition-colors"
                          title="Approve Review"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}

                      {/* Reject */}
                      {rev.status !== 'rejected' && (
                        <button
                          onClick={() => onReject(rev._id)}
                          className="p-1.5 hover:bg-rose-50 text-rose-600 hover:text-rose-800 rounded-lg transition-colors"
                          title="Reject Review"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}

                      {/* Feature */}
                      <button
                        onClick={() => onToggleFeature(rev._id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          rev.isFeatured
                            ? 'bg-amber-100 text-amber-700'
                            : 'hover:bg-amber-50 text-slate-400 hover:text-amber-600'
                        }`}
                        title={rev.isFeatured ? 'Unfeature Review' : 'Feature Review'}
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => onDelete(rev._id)}
                        className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                        title="Delete Review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {pagination.pages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-4 border-t border-slate-100 text-xs text-slate-500">
          <span>
            Showing page <strong>{pagination.page}</strong> of{' '}
            <strong>{pagination.pages}</strong> ({pagination.total} total reviews)
          </span>

          <div className="flex items-center gap-1">
            <button
              disabled={pagination.page <= 1}
              onClick={() => onPageChange(pagination.page - 1)}
              className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 font-semibold text-slate-700">
              {pagination.page} / {pagination.pages}
            </span>
            <button
              disabled={pagination.page >= pagination.pages}
              onClick={() => onPageChange(pagination.page + 1)}
              className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

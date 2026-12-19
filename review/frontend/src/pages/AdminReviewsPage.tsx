import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Review, AdminStats } from '../types/review';
import { AdminStatsHeader } from '../components/AdminStatsHeader';
import { AdminReviewTable } from '../components/AdminReviewTable';
import { AdminReviewModal } from '../components/AdminReviewModal';
import { ReviewQRCode } from '../components/ReviewQRCode';
import { MessageSquare, QrCode, Lock, RefreshCw, LogOut, CheckCircle2 } from 'lucide-react';

export const AdminReviewsPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('cliffhanger_admin_token'));
  });

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'reviews' | 'qrcode'>('reviews');

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    pages: 1,
  });

  const [filters, setFilters] = useState({
    status: 'all',
    rating: 'all',
    source: 'all',
    search: '',
    sort: 'newest',
  });

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Fetch statistics
      const statsRes = await apiService.getAdminStats();
      setStats(statsRes);

      // Fetch reviews list
      const reviewsRes = await apiService.getAdminReviews({
        page: pagination.page,
        limit: pagination.limit,
        status: filters.status !== 'all' ? filters.status : undefined,
        rating: filters.rating !== 'all' ? parseInt(filters.rating, 10) : undefined,
        source: filters.source !== 'all' ? filters.source : undefined,
        search: filters.search.trim() || undefined,
        sort: filters.sort,
      });

      setReviews(reviewsRes.data);
      setPagination(reviewsRes.pagination);
    } catch (err: any) {
      console.error('Admin API error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminData();
    }
  }, [isAuthenticated, pagination.page, filters]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      await apiService.adminLogin(emailInput, passwordInput);
      setIsAuthenticated(true);
    } catch (err: any) {
      setLoginError(err.message || 'Invalid login credentials.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cliffhanger_admin_token');
    setIsAuthenticated(false);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleApprove = async (id: string) => {
    try {
      await apiService.updateReviewStatus(id, 'approved');
      fetchAdminData();
    } catch (err) {
      alert('Failed to approve review.');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await apiService.updateReviewStatus(id, 'rejected');
      fetchAdminData();
    } catch (err) {
      alert('Failed to reject review.');
    }
  };

  const handleToggleFeature = async (id: string) => {
    try {
      await apiService.toggleFeatured(id);
      fetchAdminData();
    } catch (err) {
      alert('Failed to toggle featured state.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this review?')) return;
    try {
      await apiService.deleteReview(id);
      fetchAdminData();
    } catch (err) {
      alert('Failed to delete review.');
    }
  };

  // If Admin is not logged in, render Admin Authentication Card
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-offwhite flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white border border-slate-200 rounded-3xl p-8 max-w-md w-full shadow-lg space-y-5 animate-slide-up"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black font-outfit text-slate-900">
              Admin Review Portal
            </h2>
            <p className="text-xs text-slate-500">
              Enter admin credentials to manage customer reviews & QR codes.
            </p>
          </div>

          {loginError && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs">
              {loginError}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="cliffhangerthejeans@gmail.com"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-brand-green hover:bg-brand-darkgreen text-white font-bold text-sm rounded-xl shadow-md transition-all"
          >
            Access Admin Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-offwhite text-slate-900 p-4 sm:p-8 space-y-6">
      {/* Header Bar */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green text-white font-black font-outfit rounded-2xl flex items-center justify-center text-xl shadow-sm">
            C
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black font-outfit text-slate-900">
              Customer Reviews Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              Cliffhanger The Jeans — Production Review & QR Management System
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchAdminData}
            className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            onClick={handleLogout}
            className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* KPI Stats Bar */}
      <AdminStatsHeader stats={stats} />

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all flex items-center gap-2 ${
            activeTab === 'reviews'
              ? 'bg-brand-green text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>All Reviews ({stats?.totalReviews || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('qrcode')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all flex items-center gap-2 ${
            activeTab === 'qrcode'
              ? 'bg-brand-green text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <QrCode className="w-4 h-4" />
          <span>Review QR Code</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'reviews' ? (
        <AdminReviewTable
          reviews={reviews}
          loading={loading}
          pagination={pagination}
          filters={filters}
          onFilterChange={handleFilterChange}
          onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
          onView={(rev) => setSelectedReview(rev)}
          onApprove={handleApprove}
          onReject={handleReject}
          onToggleFeature={handleToggleFeature}
          onDelete={handleDelete}
        />
      ) : (
        <ReviewQRCode />
      )}

      {/* Review Inspection Modal */}
      <AdminReviewModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        onApprove={handleApprove}
        onReject={handleReject}
        onToggleFeature={handleToggleFeature}
        onDelete={handleDelete}
      />
    </div>
  );
};

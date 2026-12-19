import {
  Review,
  PublicStats,
  AdminStats,
  PaginationInfo,
  SubmitReviewPayload,
} from '../types/review';

const getApiBaseUrl = () => {
  let url = import.meta.env.VITE_API_URL;
  if (url && typeof url === 'string' && url.trim() !== '') {
    url = url.trim().replace(/\/+$/, '');
    if (!url.endsWith('/api') && !url.startsWith('/api')) {
      url = `${url}/api`;
    }
    return url;
  }
  return '/api';
};

const API_BASE_URL = getApiBaseUrl();

const getAdminAuthHeaders = () => {
  const token = localStorage.getItem('cliffhanger_admin_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  headers['x-admin-token'] = 'admin00@00';
  return headers;
};

// Clean user-friendly JSON parser helper
const safeFetchJson = async (url: string, options?: RequestInit) => {
  const res = await fetch(url, options);
  try {
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Request failed. Please try again.');
    }
    return data;
  } catch (err: any) {
    if (err.message && !err.message.includes('JSON')) {
      throw err;
    }
    throw new Error('Unable to connect to service. Please try again in a moment.');
  }
};

export const apiService = {
  // Public Submit Review
  submitReview: async (payload: SubmitReviewPayload) => {
    try {
      return await safeFetchJson(`${API_BASE_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err: any) {
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        throw new Error('Unable to submit your review right now. Please try again in a moment.');
      }
      throw err;
    }
  },

  // Public Get Approved Reviews
  getPublicReviews: async (page = 1, limit = 10, rating?: number) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });
      if (rating) params.append('rating', rating.toString());

      return await safeFetchJson(`${API_BASE_URL}/reviews/public?${params.toString()}`);
    } catch (err: any) {
      return {
        success: false,
        data: [],
        pagination: { total: 0, page: 1, limit: 10, pages: 1 },
      };
    }
  },

  // Public Rating Summary Stats
  getPublicStats: async () => {
    try {
      const data = await safeFetchJson(`${API_BASE_URL}/reviews/stats`);
      return data.data as PublicStats;
    } catch (err: any) {
      return {
        totalReviews: 0,
        averageRating: 0,
        distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      };
    }
  },

  // Admin Login
  adminLogin: async (email: string, password: string) => {
    try {
      const data = await safeFetchJson(`${API_BASE_URL}/reviews/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (data.token) {
        localStorage.setItem('cliffhanger_admin_token', data.token);
      }
      return data;
    } catch (err: any) {
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        throw new Error('Unable to connect to login server. Please try again in a moment.');
      }
      throw err;
    }
  },

  // Admin Get Reviews List
  getAdminReviews: async (queryParams: {
    page?: number;
    limit?: number;
    status?: string;
    rating?: number;
    source?: string;
    search?: string;
    sort?: string;
    featured?: boolean;
  }) => {
    try {
      const params = new URLSearchParams();
      if (queryParams.page) params.append('page', queryParams.page.toString());
      if (queryParams.limit) params.append('limit', queryParams.limit.toString());
      if (queryParams.status) params.append('status', queryParams.status);
      if (queryParams.rating) params.append('rating', queryParams.rating.toString());
      if (queryParams.source) params.append('source', queryParams.source);
      if (queryParams.search) params.append('search', queryParams.search);
      if (queryParams.sort) params.append('sort', queryParams.sort);
      if (queryParams.featured) params.append('featured', 'true');

      return await safeFetchJson(`${API_BASE_URL}/reviews/admin?${params.toString()}`, {
        headers: getAdminAuthHeaders(),
      });
    } catch (err: any) {
      return {
        success: false,
        data: [],
        pagination: { total: 0, page: 1, limit: 20, pages: 1 },
      };
    }
  },

  // Admin Get Dashboard Stats
  getAdminStats: async () => {
    try {
      const data = await safeFetchJson(`${API_BASE_URL}/reviews/admin/stats`, {
        headers: getAdminAuthHeaders(),
      });
      return data.data as AdminStats;
    } catch (err: any) {
      return {
        totalReviews: 0,
        averageRating: 0,
        pendingReviews: 0,
        approvedReviews: 0,
        rejectedReviews: 0,
        fiveStar: 0,
        fourStar: 0,
        threeStar: 0,
        twoStar: 0,
        oneStar: 0,
        qrCount: 0,
        websiteCount: 0,
      };
    }
  },

  // Admin Moderate Status
  updateReviewStatus: async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    return await safeFetchJson(`${API_BASE_URL}/reviews/${id}/status`, {
      method: 'PATCH',
      headers: getAdminAuthHeaders(),
      body: JSON.stringify({ status }),
    });
  },

  // Admin Toggle Featured
  toggleFeatured: async (id: string) => {
    return await safeFetchJson(`${API_BASE_URL}/reviews/${id}/feature`, {
      method: 'PATCH',
      headers: getAdminAuthHeaders(),
    });
  },

  // Admin Delete Review
  deleteReview: async (id: string) => {
    return await safeFetchJson(`${API_BASE_URL}/reviews/${id}`, {
      method: 'DELETE',
      headers: getAdminAuthHeaders(),
    });
  },
};

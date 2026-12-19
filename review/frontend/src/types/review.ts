export type ReviewStatus = 'pending' | 'approved' | 'rejected';
export type ReviewSource = 'qr' | 'website';

export interface Review {
  _id: string;
  name: string;
  email?: string;
  rating: number;
  review: string;
  status: ReviewStatus;
  isFeatured: boolean;
  source: ReviewSource;
  createdAt: string;
  updatedAt?: string;
}

export interface RatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface PublicStats {
  totalReviews: number;
  averageRating: number;
  distribution: RatingDistribution;
}

export interface AdminStats {
  totalReviews: number;
  averageRating: number;
  pendingReviews: number;
  approvedReviews: number;
  rejectedReviews: number;
  fiveStar: number;
  fourStar: number;
  threeStar: number;
  twoStar: number;
  oneStar: number;
  qrCount: number;
  websiteCount: number;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface SubmitReviewPayload {
  name: string;
  email: string;
  rating: number;
  review: string;
  source?: ReviewSource;
  hp_field?: string;
}

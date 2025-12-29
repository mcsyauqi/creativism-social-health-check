// Platform Types
export type Platform = 'instagram' | 'facebook' | 'tiktok';

export interface PlatformInput {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
}

// Form Input Types
export interface FormData {
  email: string;
  businessName: string;
  industry: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
}

export const INDUSTRIES = [
  'E-commerce & Retail',
  'Food & Beverage',
  'Fashion & Beauty',
  'Health & Wellness',
  'Technology & Software',
  'Finance & Banking',
  'Education & Training',
  'Real Estate',
  'Travel & Hospitality',
  'Entertainment & Media',
  'Professional Services',
  'Non-profit & NGO',
  'Manufacturing',
  'Automotive',
  'Other',
] as const;

export type Industry = (typeof INDUSTRIES)[number];

// Platform Analysis Types
export interface InstagramAnalysis {
  username: string;
  profileCompleteness: number;
  engagementRate: number;
  contentConsistency: number;
  hashtagStrategy: number;
  overallScore: number;
  followers: number;
  following: number;
  postsCount: number;
  avgLikes: number;
  avgComments: number;
  bio: string;
  isVerified: boolean;
  profilePicture?: string;
  recentPosts?: InstagramPost[];
  recommendations: string[];
}

export interface InstagramPost {
  id: string;
  type: 'image' | 'video' | 'carousel';
  likes: number;
  comments: number;
  timestamp: string;
  hashtags: string[];
}

export interface FacebookAnalysis {
  pageUrl: string;
  pageName: string;
  pageCompleteness: number;
  postEngagement: number;
  responseRateEstimate: number;
  contentVariety: number;
  overallScore: number;
  likes: number;
  followers: number;
  postsCount: number;
  avgReactions: number;
  avgComments: number;
  avgShares: number;
  about?: string;
  category?: string;
  profilePicture?: string;
  recommendations: string[];
}

export interface TikTokAnalysis {
  username: string;
  profileOptimization: number;
  videoEngagement: number;
  postingConsistency: number;
  trendingAlignment: number;
  overallScore: number;
  followers: number;
  following: number;
  likes: number;
  videosCount: number;
  avgViews: number;
  avgLikes: number;
  avgComments: number;
  bio?: string;
  isVerified: boolean;
  profilePicture?: string;
  recommendations: string[];
}

// Combined Analysis Results
export interface HealthCheckResults {
  overallScore: number;
  crossPlatformConsistency: number;
  instagram?: InstagramAnalysis;
  facebook?: FacebookAnalysis;
  tiktok?: TikTokAnalysis;
  platformScores: PlatformScore[];
  priorityActions: PriorityAction[];
  aiAnalysis?: string;
  generatedAt: string;
}

export interface PlatformScore {
  platform: Platform;
  score: number;
  label: string;
  color: string;
}

export interface PriorityAction {
  id: string;
  platform: Platform | 'all';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
}

// API Response Types
export interface ApifyInstagramResponse {
  username: string;
  fullName?: string;
  biography?: string;
  followersCount: number;
  followsCount: number;
  postsCount: number;
  isVerified: boolean;
  profilePicUrl?: string;
  latestPosts?: Array<{
    id: string;
    type: string;
    likesCount: number;
    commentsCount: number;
    timestamp: string;
    hashtags: string[];
  }>;
}

export interface ApifyFacebookResponse {
  name: string;
  url: string;
  likes: number;
  followers: number;
  about?: string;
  category?: string;
  profilePicture?: string;
  posts?: Array<{
    id: string;
    reactions: number;
    comments: number;
    shares: number;
    type: string;
    timestamp: string;
  }>;
}

export interface ApifyTikTokResponse {
  username: string;
  nickname?: string;
  bio?: string;
  followers: number;
  following: number;
  likes: number;
  videosCount: number;
  verified: boolean;
  profilePicture?: string;
  videos?: Array<{
    id: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    timestamp: string;
  }>;
}

// Analysis Request/Response
export interface AnalysisRequest {
  formData: FormData;
}

export interface AnalysisResponse {
  success: boolean;
  data?: HealthCheckResults;
  error?: string;
}

// Webhook Payload
export interface ZapierWebhookPayload {
  email: string;
  businessName: string;
  industry: string;
  platforms: string[];
  overallScore: number;
  platformScores: Record<string, number>;
  topRecommendations: string[];
  analyzedAt: string;
}

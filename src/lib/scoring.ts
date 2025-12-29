import {
  InstagramAnalysis,
  FacebookAnalysis,
  TikTokAnalysis,
  PlatformScore,
  PriorityAction,
} from '@/types';

// Instagram Scoring Logic
export function calculateInstagramScore(data: {
  followersCount: number;
  followsCount: number;
  postsCount: number;
  biography?: string;
  isVerified: boolean;
  profilePicUrl?: string;
  avgLikes: number;
  avgComments: number;
  postingFrequency: number;
  hashtagsPerPost: number;
}): InstagramAnalysis {
  const recommendations: string[] = [];

  // Profile Completeness (0-100)
  let profileCompleteness = 0;
  if (data.profilePicUrl) profileCompleteness += 25;
  if (data.biography && data.biography.length > 50) profileCompleteness += 30;
  else if (data.biography && data.biography.length > 0) profileCompleteness += 15;
  if (data.isVerified) profileCompleteness += 20;
  if (data.postsCount > 10) profileCompleteness += 15;
  if (data.followersCount > 100) profileCompleteness += 10;

  if (profileCompleteness < 70) {
    recommendations.push('Complete your Instagram profile with a detailed bio and professional profile picture');
  }

  // Engagement Rate (0-100)
  const engagementRate = data.followersCount > 0
    ? ((data.avgLikes + data.avgComments) / data.followersCount) * 100
    : 0;

  let engagementScore = 0;
  if (engagementRate >= 6) engagementScore = 100;
  else if (engagementRate >= 3) engagementScore = 80;
  else if (engagementRate >= 1) engagementScore = 60;
  else if (engagementRate >= 0.5) engagementScore = 40;
  else engagementScore = 20;

  if (engagementScore < 60) {
    recommendations.push('Improve engagement by asking questions in captions and responding to comments promptly');
  }

  // Content Consistency (0-100)
  let contentConsistency = 0;
  if (data.postingFrequency >= 7) contentConsistency = 100;
  else if (data.postingFrequency >= 5) contentConsistency = 80;
  else if (data.postingFrequency >= 3) contentConsistency = 60;
  else if (data.postingFrequency >= 1) contentConsistency = 40;
  else contentConsistency = 20;

  if (contentConsistency < 60) {
    recommendations.push('Post more consistently - aim for at least 4-5 posts per week for optimal reach');
  }

  // Hashtag Strategy (0-100)
  let hashtagStrategy = 0;
  if (data.hashtagsPerPost >= 20 && data.hashtagsPerPost <= 30) hashtagStrategy = 100;
  else if (data.hashtagsPerPost >= 10 && data.hashtagsPerPost < 20) hashtagStrategy = 80;
  else if (data.hashtagsPerPost >= 5 && data.hashtagsPerPost < 10) hashtagStrategy = 60;
  else if (data.hashtagsPerPost > 0) hashtagStrategy = 40;
  else hashtagStrategy = 20;

  if (hashtagStrategy < 60) {
    recommendations.push('Use 20-30 relevant hashtags per post mixing popular and niche tags');
  }

  // Overall Score (weighted average)
  const overallScore = Math.round(
    profileCompleteness * 0.2 +
    engagementScore * 0.35 +
    contentConsistency * 0.25 +
    hashtagStrategy * 0.2
  );

  return {
    username: '',
    profileCompleteness: Math.round(profileCompleteness),
    engagementRate: engagementScore,
    contentConsistency: Math.round(contentConsistency),
    hashtagStrategy: Math.round(hashtagStrategy),
    overallScore,
    followers: data.followersCount,
    following: data.followsCount,
    postsCount: data.postsCount,
    avgLikes: Math.round(data.avgLikes),
    avgComments: Math.round(data.avgComments),
    bio: data.biography || '',
    isVerified: data.isVerified,
    profilePicture: data.profilePicUrl,
    recommendations,
  };
}

// Facebook Scoring Logic
export function calculateFacebookScore(data: {
  pageName: string;
  likes: number;
  followers: number;
  about?: string;
  category?: string;
  avgReactions: number;
  avgComments: number;
  avgShares: number;
  postTypes: string[];
  postsCount: number;
}): FacebookAnalysis {
  const recommendations: string[] = [];

  // Page Completeness (0-100)
  let pageCompleteness = 0;
  if (data.about && data.about.length > 100) pageCompleteness += 30;
  else if (data.about && data.about.length > 0) pageCompleteness += 15;
  if (data.category) pageCompleteness += 20;
  if (data.likes > 100) pageCompleteness += 25;
  if (data.postsCount > 10) pageCompleteness += 25;

  if (pageCompleteness < 70) {
    recommendations.push('Complete your Facebook page with detailed About section and all business information');
  }

  // Post Engagement (0-100)
  const totalEngagement = data.avgReactions + data.avgComments + data.avgShares;
  const engagementRate = data.followers > 0 ? (totalEngagement / data.followers) * 100 : 0;

  let postEngagement = 0;
  if (engagementRate >= 5) postEngagement = 100;
  else if (engagementRate >= 2) postEngagement = 80;
  else if (engagementRate >= 1) postEngagement = 60;
  else if (engagementRate >= 0.5) postEngagement = 40;
  else postEngagement = 20;

  if (postEngagement < 60) {
    recommendations.push('Increase engagement by posting content that encourages reactions and shares');
  }

  // Response Rate Estimate (0-100)
  // Estimated based on comment activity
  let responseRateEstimate = 0;
  if (data.avgComments > 50) responseRateEstimate = 80;
  else if (data.avgComments > 20) responseRateEstimate = 60;
  else if (data.avgComments > 5) responseRateEstimate = 40;
  else responseRateEstimate = 20;

  if (responseRateEstimate < 60) {
    recommendations.push('Respond to comments and messages promptly to improve your response rate');
  }

  // Content Variety (0-100)
  const uniqueTypes = new Set(data.postTypes).size;
  let contentVariety = 0;
  if (uniqueTypes >= 4) contentVariety = 100;
  else if (uniqueTypes >= 3) contentVariety = 75;
  else if (uniqueTypes >= 2) contentVariety = 50;
  else contentVariety = 25;

  if (contentVariety < 60) {
    recommendations.push('Diversify your content with videos, images, links, and live streams');
  }

  // Overall Score
  const overallScore = Math.round(
    pageCompleteness * 0.2 +
    postEngagement * 0.35 +
    responseRateEstimate * 0.2 +
    contentVariety * 0.25
  );

  return {
    pageUrl: '',
    pageName: data.pageName,
    pageCompleteness: Math.round(pageCompleteness),
    postEngagement: Math.round(postEngagement),
    responseRateEstimate: Math.round(responseRateEstimate),
    contentVariety: Math.round(contentVariety),
    overallScore,
    likes: data.likes,
    followers: data.followers,
    postsCount: data.postsCount,
    avgReactions: Math.round(data.avgReactions),
    avgComments: Math.round(data.avgComments),
    avgShares: Math.round(data.avgShares),
    about: data.about,
    category: data.category,
    recommendations,
  };
}

// TikTok Scoring Logic
export function calculateTikTokScore(data: {
  username: string;
  bio?: string;
  followers: number;
  following: number;
  likes: number;
  videosCount: number;
  verified: boolean;
  avgViews: number;
  avgLikes: number;
  avgComments: number;
  postingFrequency: number;
  trendingHashtags: number;
}): TikTokAnalysis {
  const recommendations: string[] = [];

  // Profile Optimization (0-100)
  let profileOptimization = 0;
  if (data.bio && data.bio.length > 30) profileOptimization += 30;
  else if (data.bio && data.bio.length > 0) profileOptimization += 15;
  if (data.verified) profileOptimization += 25;
  if (data.followers > 1000) profileOptimization += 25;
  if (data.videosCount > 10) profileOptimization += 20;

  if (profileOptimization < 60) {
    recommendations.push('Optimize your TikTok profile with a catchy bio and clear value proposition');
  }

  // Video Engagement (0-100)
  const engagementRate = data.avgViews > 0
    ? ((data.avgLikes + data.avgComments) / data.avgViews) * 100
    : 0;

  let videoEngagement = 0;
  if (engagementRate >= 10) videoEngagement = 100;
  else if (engagementRate >= 5) videoEngagement = 80;
  else if (engagementRate >= 2) videoEngagement = 60;
  else if (engagementRate >= 1) videoEngagement = 40;
  else videoEngagement = 20;

  if (videoEngagement < 60) {
    recommendations.push('Create more engaging content with strong hooks in the first 3 seconds');
  }

  // Posting Consistency (0-100)
  let postingConsistency = 0;
  if (data.postingFrequency >= 14) postingConsistency = 100;
  else if (data.postingFrequency >= 7) postingConsistency = 80;
  else if (data.postingFrequency >= 4) postingConsistency = 60;
  else if (data.postingFrequency >= 2) postingConsistency = 40;
  else postingConsistency = 20;

  if (postingConsistency < 60) {
    recommendations.push('Post at least once daily on TikTok to maximize algorithm visibility');
  }

  // Trending Content Alignment (0-100)
  let trendingAlignment = 0;
  if (data.trendingHashtags >= 5) trendingAlignment = 100;
  else if (data.trendingHashtags >= 3) trendingAlignment = 75;
  else if (data.trendingHashtags >= 1) trendingAlignment = 50;
  else trendingAlignment = 25;

  if (trendingAlignment < 60) {
    recommendations.push('Incorporate trending sounds and hashtags to increase discoverability');
  }

  // Overall Score
  const overallScore = Math.round(
    profileOptimization * 0.2 +
    videoEngagement * 0.35 +
    postingConsistency * 0.25 +
    trendingAlignment * 0.2
  );

  return {
    username: data.username,
    profileOptimization: Math.round(profileOptimization),
    videoEngagement: Math.round(videoEngagement),
    postingConsistency: Math.round(postingConsistency),
    trendingAlignment: Math.round(trendingAlignment),
    overallScore,
    followers: data.followers,
    following: data.following,
    likes: data.likes,
    videosCount: data.videosCount,
    avgViews: Math.round(data.avgViews),
    avgLikes: Math.round(data.avgLikes),
    avgComments: Math.round(data.avgComments),
    bio: data.bio,
    isVerified: data.verified,
    recommendations,
  };
}

// Calculate Cross-Platform Consistency
export function calculateCrossPlatformConsistency(
  instagram?: InstagramAnalysis,
  facebook?: FacebookAnalysis,
  tiktok?: TikTokAnalysis
): number {
  const scores: number[] = [];

  if (instagram) scores.push(instagram.overallScore);
  if (facebook) scores.push(facebook.overallScore);
  if (tiktok) scores.push(tiktok.overallScore);

  if (scores.length < 2) return 100; // Perfect consistency with one platform

  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const variance = scores.reduce((sum, score) => sum + Math.pow(score - avg, 2), 0) / scores.length;
  const stdDev = Math.sqrt(variance);

  // Lower standard deviation = higher consistency
  const consistencyScore = Math.max(0, 100 - stdDev * 2);

  return Math.round(consistencyScore);
}

// Generate Priority Actions
export function generatePriorityActions(
  instagram?: InstagramAnalysis,
  facebook?: FacebookAnalysis,
  tiktok?: TikTokAnalysis
): PriorityAction[] {
  const actions: PriorityAction[] = [];

  if (instagram) {
    instagram.recommendations.forEach((rec, idx) => {
      actions.push({
        id: `ig-${idx}`,
        platform: 'instagram',
        priority: instagram.overallScore < 50 ? 'high' : instagram.overallScore < 70 ? 'medium' : 'low',
        title: `Instagram: ${rec.split(' ').slice(0, 3).join(' ')}...`,
        description: rec,
        impact: 'Improve Instagram engagement and reach',
      });
    });
  }

  if (facebook) {
    facebook.recommendations.forEach((rec, idx) => {
      actions.push({
        id: `fb-${idx}`,
        platform: 'facebook',
        priority: facebook.overallScore < 50 ? 'high' : facebook.overallScore < 70 ? 'medium' : 'low',
        title: `Facebook: ${rec.split(' ').slice(0, 3).join(' ')}...`,
        description: rec,
        impact: 'Enhance Facebook page performance',
      });
    });
  }

  if (tiktok) {
    tiktok.recommendations.forEach((rec, idx) => {
      actions.push({
        id: `tt-${idx}`,
        platform: 'tiktok',
        priority: tiktok.overallScore < 50 ? 'high' : tiktok.overallScore < 70 ? 'medium' : 'low',
        title: `TikTok: ${rec.split(' ').slice(0, 3).join(' ')}...`,
        description: rec,
        impact: 'Boost TikTok visibility and engagement',
      });
    });
  }

  // Sort by priority
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  actions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return actions.slice(0, 10); // Return top 10 actions
}

// Calculate Overall Health Score
export function calculateOverallScore(
  instagram?: InstagramAnalysis,
  facebook?: FacebookAnalysis,
  tiktok?: TikTokAnalysis
): number {
  const scores: number[] = [];

  if (instagram) scores.push(instagram.overallScore);
  if (facebook) scores.push(facebook.overallScore);
  if (tiktok) scores.push(tiktok.overallScore);

  if (scores.length === 0) return 0;

  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

// Generate Platform Scores Array
export function generatePlatformScores(
  instagram?: InstagramAnalysis,
  facebook?: FacebookAnalysis,
  tiktok?: TikTokAnalysis
): PlatformScore[] {
  const scores: PlatformScore[] = [];

  if (instagram) {
    scores.push({
      platform: 'instagram',
      score: instagram.overallScore,
      label: 'Instagram',
      color: '#E4405F',
    });
  }

  if (facebook) {
    scores.push({
      platform: 'facebook',
      score: facebook.overallScore,
      label: 'Facebook',
      color: '#1877F2',
    });
  }

  if (tiktok) {
    scores.push({
      platform: 'tiktok',
      score: tiktok.overallScore,
      label: 'TikTok',
      color: '#000000',
    });
  }

  return scores;
}

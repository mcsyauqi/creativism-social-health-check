import { ApifyInstagramResponse, ApifyFacebookResponse, ApifyTikTokResponse } from '@/types';

const APIFY_API_KEY = process.env.APIFY_API_KEY;
const APIFY_BASE_URL = 'https://api.apify.com/v2';

async function runApifyActor(actorId: string, input: Record<string, unknown>): Promise<unknown> {
  const response = await fetch(
    `${APIFY_BASE_URL}/acts/${actorId}/run-sync-get-dataset-items?token=${APIFY_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Apify API error: ${response.status} - ${errorText}`);
  }

  return response.json();
}

// Instagram Profile Scraper
export async function scrapeInstagramProfile(username: string): Promise<ApifyInstagramResponse | null> {
  try {
    // Using apify/instagram-profile-scraper
    const result = await runApifyActor('apify~instagram-profile-scraper', {
      usernames: [username],
      resultsLimit: 12,
    }) as ApifyInstagramResponse[];

    if (result && result.length > 0) {
      const profile = result[0];
      return {
        username: profile.username || username,
        fullName: profile.fullName,
        biography: profile.biography,
        followersCount: profile.followersCount || 0,
        followsCount: profile.followsCount || 0,
        postsCount: profile.postsCount || 0,
        isVerified: profile.isVerified || false,
        profilePicUrl: profile.profilePicUrl,
        latestPosts: profile.latestPosts,
      };
    }

    return null;
  } catch (error) {
    console.error('Instagram scraping error:', error);
    return null;
  }
}

// Facebook Page Scraper
export async function scrapeFacebookPage(pageUrl: string): Promise<ApifyFacebookResponse | null> {
  try {
    // Using apify/facebook-pages-scraper
    const result = await runApifyActor('apify~facebook-pages-scraper', {
      startUrls: [{ url: pageUrl }],
      maxPosts: 10,
    }) as ApifyFacebookResponse[];

    if (result && result.length > 0) {
      const page = result[0];
      return {
        name: page.name || 'Unknown Page',
        url: pageUrl,
        likes: page.likes || 0,
        followers: page.followers || 0,
        about: page.about,
        category: page.category,
        profilePicture: page.profilePicture,
        posts: page.posts,
      };
    }

    return null;
  } catch (error) {
    console.error('Facebook scraping error:', error);
    return null;
  }
}

// TikTok Profile Scraper
export async function scrapeTikTokProfile(username: string): Promise<ApifyTikTokResponse | null> {
  try {
    // Using clockworks/tiktok-scraper
    const result = await runApifyActor('clockworks~tiktok-scraper', {
      profiles: [username],
      resultsPerPage: 10,
      shouldDownloadVideos: false,
    }) as ApifyTikTokResponse[];

    if (result && result.length > 0) {
      const profile = result[0];
      return {
        username: profile.username || username,
        nickname: profile.nickname,
        bio: profile.bio,
        followers: profile.followers || 0,
        following: profile.following || 0,
        likes: profile.likes || 0,
        videosCount: profile.videosCount || 0,
        verified: profile.verified || false,
        profilePicture: profile.profilePicture,
        videos: profile.videos,
      };
    }

    return null;
  } catch (error) {
    console.error('TikTok scraping error:', error);
    return null;
  }
}

// Mock data generators for development/fallback
export function generateMockInstagramData(username: string): ApifyInstagramResponse {
  const followers = Math.floor(Math.random() * 50000) + 1000;
  const postsCount = Math.floor(Math.random() * 200) + 20;

  return {
    username,
    fullName: `${username} Business`,
    biography: 'Digital Marketing | Content Creator | Building brands that matter',
    followersCount: followers,
    followsCount: Math.floor(followers * 0.3),
    postsCount,
    isVerified: followers > 10000,
    profilePicUrl: `https://ui-avatars.com/api/?name=${username}&background=E4405F&color=fff`,
    latestPosts: Array.from({ length: 12 }, (_, i) => ({
      id: `post_${i}`,
      type: ['image', 'video', 'carousel'][Math.floor(Math.random() * 3)] as 'image' | 'video' | 'carousel',
      likesCount: Math.floor(Math.random() * (followers * 0.05)) + 50,
      commentsCount: Math.floor(Math.random() * 50) + 5,
      timestamp: new Date(Date.now() - i * 86400000 * 3).toISOString(),
      hashtags: ['business', 'marketing', 'growth', 'digital', 'brand'].slice(0, Math.floor(Math.random() * 5) + 1),
    })),
  };
}

export function generateMockFacebookData(pageUrl: string): ApifyFacebookResponse {
  const pageName = pageUrl.split('/').pop() || 'Business Page';
  const likes = Math.floor(Math.random() * 30000) + 500;

  return {
    name: pageName,
    url: pageUrl,
    likes,
    followers: Math.floor(likes * 1.1),
    about: 'Your trusted partner for innovative solutions. We help businesses grow through creative marketing strategies.',
    category: 'Business Service',
    profilePicture: `https://ui-avatars.com/api/?name=${pageName}&background=1877F2&color=fff`,
    posts: Array.from({ length: 10 }, (_, i) => ({
      id: `fb_post_${i}`,
      reactions: Math.floor(Math.random() * (likes * 0.03)) + 20,
      comments: Math.floor(Math.random() * 30) + 3,
      shares: Math.floor(Math.random() * 15) + 1,
      type: ['photo', 'video', 'link', 'status'][Math.floor(Math.random() * 4)],
      timestamp: new Date(Date.now() - i * 86400000 * 2).toISOString(),
    })),
  };
}

export function generateMockTikTokData(username: string): ApifyTikTokResponse {
  const followers = Math.floor(Math.random() * 100000) + 500;
  const videosCount = Math.floor(Math.random() * 100) + 10;

  return {
    username,
    nickname: `${username} Official`,
    bio: 'Creating content that inspires | DM for collabs',
    followers,
    following: Math.floor(followers * 0.1),
    likes: Math.floor(followers * 15),
    videosCount,
    verified: followers > 50000,
    profilePicture: `https://ui-avatars.com/api/?name=${username}&background=000000&color=fff`,
    videos: Array.from({ length: 10 }, (_, i) => ({
      id: `tiktok_${i}`,
      views: Math.floor(Math.random() * (followers * 2)) + 100,
      likes: Math.floor(Math.random() * (followers * 0.1)) + 10,
      comments: Math.floor(Math.random() * 50) + 2,
      shares: Math.floor(Math.random() * 20) + 1,
      timestamp: new Date(Date.now() - i * 86400000).toISOString(),
    })),
  };
}

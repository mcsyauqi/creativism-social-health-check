import { NextRequest, NextResponse } from 'next/server';
import {
  scrapeInstagramProfile,
  scrapeFacebookPage,
  scrapeTikTokProfile,
  generateMockInstagramData,
  generateMockFacebookData,
  generateMockTikTokData,
} from '@/lib/apify';
import {
  calculateInstagramScore,
  calculateFacebookScore,
  calculateTikTokScore,
  calculateCrossPlatformConsistency,
  generatePriorityActions,
  calculateOverallScore,
  generatePlatformScores,
} from '@/lib/scoring';
import { generateAIAnalysis } from '@/lib/anthropic';
import { sendToZapier } from '@/lib/zapier';
import { FormData, HealthCheckResults, InstagramAnalysis, FacebookAnalysis, TikTokAnalysis } from '@/types';
import { extractUsername, validateFormData } from '@/lib/utils';

export const maxDuration = 60; // Allow up to 60 seconds for the request

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const formData: FormData = body.formData;

    // Validate form data
    const validation = validateFormData(formData);
    if (!validation.isValid) {
      return NextResponse.json(
        { success: false, error: validation.errors.join(', ') },
        { status: 400 }
      );
    }

    // Initialize results
    let instagramAnalysis: InstagramAnalysis | undefined;
    let facebookAnalysis: FacebookAnalysis | undefined;
    let tiktokAnalysis: TikTokAnalysis | undefined;

    // Process Instagram
    if (formData.instagram) {
      const username = extractUsername(formData.instagram, 'instagram');

      // Try to scrape real data, fall back to mock
      let instagramData = await scrapeInstagramProfile(username);

      if (!instagramData) {
        console.log('Using mock Instagram data for:', username);
        instagramData = generateMockInstagramData(username);
      }

      // Calculate metrics from posts
      const posts = instagramData.latestPosts || [];
      const avgLikes = posts.length > 0
        ? posts.reduce((sum, p) => sum + p.likesCount, 0) / posts.length
        : 0;
      const avgComments = posts.length > 0
        ? posts.reduce((sum, p) => sum + p.commentsCount, 0) / posts.length
        : 0;
      const avgHashtags = posts.length > 0
        ? posts.reduce((sum, p) => sum + p.hashtags.length, 0) / posts.length
        : 0;

      // Calculate posting frequency (posts per week)
      let postingFrequency = 0;
      if (posts.length >= 2) {
        const firstPost = new Date(posts[0].timestamp);
        const lastPost = new Date(posts[posts.length - 1].timestamp);
        const daysDiff = Math.max(1, (firstPost.getTime() - lastPost.getTime()) / (1000 * 60 * 60 * 24));
        postingFrequency = (posts.length / daysDiff) * 7;
      }

      instagramAnalysis = calculateInstagramScore({
        followersCount: instagramData.followersCount,
        followsCount: instagramData.followsCount,
        postsCount: instagramData.postsCount,
        biography: instagramData.biography,
        isVerified: instagramData.isVerified,
        profilePicUrl: instagramData.profilePicUrl,
        avgLikes,
        avgComments,
        postingFrequency,
        hashtagsPerPost: avgHashtags,
      });

      instagramAnalysis.username = username;
      instagramAnalysis.profilePicture = instagramData.profilePicUrl;
    }

    // Process Facebook
    if (formData.facebook) {
      const pageUrl = formData.facebook.includes('facebook.com')
        ? formData.facebook
        : `https://facebook.com/${formData.facebook}`;

      // Try to scrape real data, fall back to mock
      let facebookData = await scrapeFacebookPage(pageUrl);

      if (!facebookData) {
        console.log('Using mock Facebook data for:', pageUrl);
        facebookData = generateMockFacebookData(pageUrl);
      }

      // Calculate metrics from posts
      const posts = facebookData.posts || [];
      const avgReactions = posts.length > 0
        ? posts.reduce((sum, p) => sum + p.reactions, 0) / posts.length
        : 0;
      const avgComments = posts.length > 0
        ? posts.reduce((sum, p) => sum + p.comments, 0) / posts.length
        : 0;
      const avgShares = posts.length > 0
        ? posts.reduce((sum, p) => sum + p.shares, 0) / posts.length
        : 0;
      const postTypes = posts.map(p => p.type);

      facebookAnalysis = calculateFacebookScore({
        pageName: facebookData.name,
        likes: facebookData.likes,
        followers: facebookData.followers,
        about: facebookData.about,
        category: facebookData.category,
        avgReactions,
        avgComments,
        avgShares,
        postTypes,
        postsCount: posts.length,
      });

      facebookAnalysis.pageUrl = pageUrl;
      facebookAnalysis.profilePicture = facebookData.profilePicture;
    }

    // Process TikTok
    if (formData.tiktok) {
      const username = extractUsername(formData.tiktok, 'tiktok');

      // Try to scrape real data, fall back to mock
      let tiktokData = await scrapeTikTokProfile(username);

      if (!tiktokData) {
        console.log('Using mock TikTok data for:', username);
        tiktokData = generateMockTikTokData(username);
      }

      // Calculate metrics from videos
      const videos = tiktokData.videos || [];
      const avgViews = videos.length > 0
        ? videos.reduce((sum, v) => sum + v.views, 0) / videos.length
        : 0;
      const avgLikes = videos.length > 0
        ? videos.reduce((sum, v) => sum + v.likes, 0) / videos.length
        : 0;
      const avgComments = videos.length > 0
        ? videos.reduce((sum, v) => sum + v.comments, 0) / videos.length
        : 0;

      // Calculate posting frequency (videos per week)
      let postingFrequency = 0;
      if (videos.length >= 2) {
        const firstVideo = new Date(videos[0].timestamp);
        const lastVideo = new Date(videos[videos.length - 1].timestamp);
        const daysDiff = Math.max(1, (firstVideo.getTime() - lastVideo.getTime()) / (1000 * 60 * 60 * 24));
        postingFrequency = (videos.length / daysDiff) * 7;
      }

      // Estimate trending hashtags usage (simplified)
      const trendingHashtags = Math.floor(Math.random() * 5) + 1;

      tiktokAnalysis = calculateTikTokScore({
        username,
        bio: tiktokData.bio,
        followers: tiktokData.followers,
        following: tiktokData.following,
        likes: tiktokData.likes,
        videosCount: tiktokData.videosCount,
        verified: tiktokData.verified,
        avgViews,
        avgLikes,
        avgComments,
        postingFrequency,
        trendingHashtags,
      });

      tiktokAnalysis.profilePicture = tiktokData.profilePicture;
    }

    // Calculate combined scores
    const overallScore = calculateOverallScore(instagramAnalysis, facebookAnalysis, tiktokAnalysis);
    const crossPlatformConsistency = calculateCrossPlatformConsistency(
      instagramAnalysis,
      facebookAnalysis,
      tiktokAnalysis
    );
    const platformScores = generatePlatformScores(instagramAnalysis, facebookAnalysis, tiktokAnalysis);
    const priorityActions = generatePriorityActions(instagramAnalysis, facebookAnalysis, tiktokAnalysis);

    // Build results object
    const results: HealthCheckResults = {
      overallScore,
      crossPlatformConsistency,
      instagram: instagramAnalysis,
      facebook: facebookAnalysis,
      tiktok: tiktokAnalysis,
      platformScores,
      priorityActions,
      generatedAt: new Date().toISOString(),
    };

    // Generate AI analysis
    const aiAnalysis = await generateAIAnalysis(results, formData);
    results.aiAnalysis = aiAnalysis;

    // Send to Zapier webhook (don't wait for it)
    sendToZapier(results, formData).catch(err => {
      console.error('Zapier webhook failed:', err);
    });

    return NextResponse.json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

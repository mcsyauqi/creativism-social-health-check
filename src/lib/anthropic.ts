import { HealthCheckResults, FormData } from '@/types';

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

export async function generateAIAnalysis(
  results: HealthCheckResults,
  formData: FormData
): Promise<string> {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: generatePrompt(results, formData),
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Anthropic API error:', errorData);
      return generateFallbackAnalysis(results, formData);
    }

    const data = await response.json();
    return data.content[0]?.text || generateFallbackAnalysis(results, formData);
  } catch (error) {
    console.error('AI Analysis error:', error);
    return generateFallbackAnalysis(results, formData);
  }
}

function generatePrompt(results: HealthCheckResults, formData: FormData): string {
  const platforms: string[] = [];

  if (results.instagram) {
    platforms.push(`
**Instagram (@${results.instagram.username})**
- Overall Score: ${results.instagram.overallScore}/100
- Followers: ${results.instagram.followers.toLocaleString()}
- Engagement Rate Score: ${results.instagram.engagementRate}/100
- Profile Completeness: ${results.instagram.profileCompleteness}/100
- Content Consistency: ${results.instagram.contentConsistency}/100
- Hashtag Strategy: ${results.instagram.hashtagStrategy}/100
`);
  }

  if (results.facebook) {
    platforms.push(`
**Facebook (${results.facebook.pageName})**
- Overall Score: ${results.facebook.overallScore}/100
- Page Likes: ${results.facebook.likes.toLocaleString()}
- Page Completeness: ${results.facebook.pageCompleteness}/100
- Post Engagement: ${results.facebook.postEngagement}/100
- Response Rate: ${results.facebook.responseRateEstimate}/100
- Content Variety: ${results.facebook.contentVariety}/100
`);
  }

  if (results.tiktok) {
    platforms.push(`
**TikTok (@${results.tiktok.username})**
- Overall Score: ${results.tiktok.overallScore}/100
- Followers: ${results.tiktok.followers.toLocaleString()}
- Profile Optimization: ${results.tiktok.profileOptimization}/100
- Video Engagement: ${results.tiktok.videoEngagement}/100
- Posting Consistency: ${results.tiktok.postingConsistency}/100
- Trending Alignment: ${results.tiktok.trendingAlignment}/100
`);
  }

  return `You are a social media marketing expert. Analyze the following social media health check results for a business and provide actionable recommendations.

**Business Information:**
- Name: ${formData.businessName}
- Industry: ${formData.industry}
- Email: ${formData.email}

**Overall Social Media Health Score: ${results.overallScore}/100**
**Cross-Platform Consistency: ${results.crossPlatformConsistency}/100**

${platforms.join('\n')}

Please provide a comprehensive analysis in the following format:

## Executive Summary
(2-3 sentences summarizing overall social media health)

## Platform-Specific Insights
(Key observations for each platform analyzed)

## Cross-Platform Strategy
(How the platforms can work together)

## Priority Recommendations
(Top 5 actionable steps, numbered)

## Industry-Specific Tips
(2-3 tips specific to the ${formData.industry} industry)

## 30-Day Quick Wins
(3 things they can implement immediately)

Keep the response concise, actionable, and specific to their data. Use professional but friendly tone.`;
}

function generateFallbackAnalysis(results: HealthCheckResults, formData: FormData): string {
  const platformCount = [results.instagram, results.facebook, results.tiktok].filter(Boolean).length;

  let analysis = `## Executive Summary

Your business "${formData.businessName}" in the ${formData.industry} industry has an overall social media health score of **${results.overallScore}/100**. `;

  if (results.overallScore >= 70) {
    analysis += `This is a strong performance indicating good social media practices. Focus on optimization and scaling what works.`;
  } else if (results.overallScore >= 50) {
    analysis += `There's room for improvement. By implementing the recommendations below, you can significantly boost your social media presence.`;
  } else {
    analysis += `Your social media presence needs attention. The good news is that with focused effort on the priority areas, you can see quick improvements.`;
  }

  analysis += `\n\n## Platform-Specific Insights\n\n`;

  if (results.instagram) {
    analysis += `**Instagram** (Score: ${results.instagram.overallScore}/100)\n`;
    analysis += `- ${results.instagram.followers.toLocaleString()} followers\n`;
    analysis += `- ${results.instagram.overallScore >= 60 ? 'Good engagement foundation' : 'Needs engagement improvement'}\n\n`;
  }

  if (results.facebook) {
    analysis += `**Facebook** (Score: ${results.facebook.overallScore}/100)\n`;
    analysis += `- ${results.facebook.likes.toLocaleString()} page likes\n`;
    analysis += `- ${results.facebook.overallScore >= 60 ? 'Solid page presence' : 'Page needs optimization'}\n\n`;
  }

  if (results.tiktok) {
    analysis += `**TikTok** (Score: ${results.tiktok.overallScore}/100)\n`;
    analysis += `- ${results.tiktok.followers.toLocaleString()} followers\n`;
    analysis += `- ${results.tiktok.overallScore >= 60 ? 'Growing video presence' : 'Video strategy needs work'}\n\n`;
  }

  analysis += `## Cross-Platform Strategy\n\n`;

  if (platformCount >= 2) {
    analysis += `With presence on ${platformCount} platforms, focus on creating platform-specific content while maintaining consistent branding. `;
    analysis += `Your cross-platform consistency score of ${results.crossPlatformConsistency}/100 suggests `;
    analysis += results.crossPlatformConsistency >= 70
      ? `good alignment across platforms.`
      : `room for better coordination between platforms.`;
  } else {
    analysis += `Consider expanding to additional platforms to diversify your reach and reduce platform dependency.`;
  }

  analysis += `\n\n## Priority Recommendations\n\n`;

  const topActions = results.priorityActions.slice(0, 5);
  topActions.forEach((action, index) => {
    analysis += `${index + 1}. **${action.title}**\n   ${action.description}\n\n`;
  });

  analysis += `## Industry-Specific Tips (${formData.industry})\n\n`;
  analysis += `1. Research competitors in ${formData.industry} to benchmark your performance\n`;
  analysis += `2. Focus on content themes that resonate with your target audience\n`;
  analysis += `3. Consider industry-specific hashtags and trending topics\n\n`;

  analysis += `## 30-Day Quick Wins\n\n`;
  analysis += `1. Optimize all profile bios with clear value propositions and CTAs\n`;
  analysis += `2. Create a content calendar with at least 3 posts per platform weekly\n`;
  analysis += `3. Engage with your audience by responding to all comments within 24 hours`;

  return analysis;
}

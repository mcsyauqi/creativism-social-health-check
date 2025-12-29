import { HealthCheckResults, FormData, ZapierWebhookPayload } from '@/types';

const ZAPIER_WEBHOOK_URL = process.env.ZAPIER_WEBHOOK_URL;

export async function sendToZapier(
  results: HealthCheckResults,
  formData: FormData
): Promise<boolean> {
  if (!ZAPIER_WEBHOOK_URL) {
    console.warn('Zapier webhook URL not configured');
    return false;
  }

  try {
    const platforms: string[] = [];
    const platformScores: Record<string, number> = {};
    const topRecommendations: string[] = [];

    if (results.instagram) {
      platforms.push('Instagram');
      platformScores.instagram = results.instagram.overallScore;
      topRecommendations.push(...results.instagram.recommendations.slice(0, 2));
    }

    if (results.facebook) {
      platforms.push('Facebook');
      platformScores.facebook = results.facebook.overallScore;
      topRecommendations.push(...results.facebook.recommendations.slice(0, 2));
    }

    if (results.tiktok) {
      platforms.push('TikTok');
      platformScores.tiktok = results.tiktok.overallScore;
      topRecommendations.push(...results.tiktok.recommendations.slice(0, 2));
    }

    const payload: ZapierWebhookPayload = {
      email: formData.email,
      businessName: formData.businessName,
      industry: formData.industry,
      platforms,
      overallScore: results.overallScore,
      platformScores,
      topRecommendations: topRecommendations.slice(0, 5),
      analyzedAt: results.generatedAt,
    };

    const response = await fetch(ZAPIER_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error('Zapier webhook error:', await response.text());
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error sending to Zapier:', error);
    return false;
  }
}

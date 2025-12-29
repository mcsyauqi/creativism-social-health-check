import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function formatPercentage(num: number): string {
  return num.toFixed(1) + '%';
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-yellow-500';
  if (score >= 40) return 'text-orange-500';
  return 'text-red-500';
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-yellow-500';
  if (score >= 40) return 'bg-orange-500';
  return 'bg-red-500';
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Improvement';
}

export function getPlatformColor(platform: string): string {
  switch (platform) {
    case 'instagram':
      return '#E4405F';
    case 'facebook':
      return '#1877F2';
    case 'tiktok':
      return '#000000';
    default:
      return '#2982BA';
  }
}

export function getPlatformGradient(platform: string): string {
  switch (platform) {
    case 'instagram':
      return 'from-[#f09433] via-[#dc2743] to-[#bc1888]';
    case 'facebook':
      return 'from-[#1877F2] to-[#0D47A1]';
    case 'tiktok':
      return 'from-[#000000] via-[#EE1D52] to-[#69C9D0]';
    default:
      return 'from-primary to-primary-600';
  }
}

export function calculateEngagementRate(
  likes: number,
  comments: number,
  followers: number
): number {
  if (followers === 0) return 0;
  return ((likes + comments) / followers) * 100;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function extractUsername(input: string, platform: string): string {
  // Remove @ symbol if present
  const cleaned = input.trim().replace(/^@/, '');

  // Handle URLs
  if (platform === 'instagram') {
    const igMatch = cleaned.match(/instagram\.com\/([^\/\?]+)/);
    if (igMatch) return igMatch[1];
  }

  if (platform === 'facebook') {
    const fbMatch = cleaned.match(/facebook\.com\/([^\/\?]+)/);
    if (fbMatch) return fbMatch[1];
    return cleaned; // Return full URL for Facebook pages
  }

  if (platform === 'tiktok') {
    const ttMatch = cleaned.match(/tiktok\.com\/@?([^\/\?]+)/);
    if (ttMatch) return ttMatch[1];
  }

  return cleaned;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateFormData(data: {
  email: string;
  businessName: string;
  industry: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
}): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.email || !validateEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.businessName || data.businessName.trim().length < 2) {
    errors.push('Please enter your business name');
  }

  if (!data.industry) {
    errors.push('Please select your industry');
  }

  const hasAtLeastOnePlatform = data.instagram || data.facebook || data.tiktok;
  if (!hasAtLeastOnePlatform) {
    errors.push('Please enter at least one social media account');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function generateReportId(): string {
  return `SHCK-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .substring(2, 6)
    .toUpperCase()}`;
}

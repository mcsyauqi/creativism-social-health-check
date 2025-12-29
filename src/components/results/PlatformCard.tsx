'use client';

import { motion } from 'framer-motion';
import { InstagramAnalysis, FacebookAnalysis, TikTokAnalysis, Platform } from '@/types';
import { AnimatedCard } from '@/components/ui/Card';
import { HealthScoreGauge } from '@/components/charts/HealthScoreGauge';
import { formatNumber } from '@/lib/utils';

interface PlatformCardProps {
  platform: Platform;
  data: InstagramAnalysis | FacebookAnalysis | TikTokAnalysis;
  delay?: number;
}

export function PlatformCard({ platform, data, delay = 0 }: PlatformCardProps) {
  const platformConfig = {
    instagram: {
      name: 'Instagram',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      gradient: 'gradient-instagram',
      color: '#E4405F',
    },
    facebook: {
      name: 'Facebook',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      gradient: 'gradient-facebook',
      color: '#1877F2',
    },
    tiktok: {
      name: 'TikTok',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      ),
      gradient: 'gradient-tiktok',
      color: '#000000',
    },
  };

  const config = platformConfig[platform];

  // Get metrics based on platform
  const getMetrics = () => {
    if (platform === 'instagram') {
      const ig = data as InstagramAnalysis;
      return [
        { label: 'Profile Completeness', value: ig.profileCompleteness },
        { label: 'Engagement Rate', value: ig.engagementRate },
        { label: 'Content Consistency', value: ig.contentConsistency },
        { label: 'Hashtag Strategy', value: ig.hashtagStrategy },
      ];
    }

    if (platform === 'facebook') {
      const fb = data as FacebookAnalysis;
      return [
        { label: 'Page Completeness', value: fb.pageCompleteness },
        { label: 'Post Engagement', value: fb.postEngagement },
        { label: 'Response Rate', value: fb.responseRateEstimate },
        { label: 'Content Variety', value: fb.contentVariety },
      ];
    }

    const tt = data as TikTokAnalysis;
    return [
      { label: 'Profile Optimization', value: tt.profileOptimization },
      { label: 'Video Engagement', value: tt.videoEngagement },
      { label: 'Posting Consistency', value: tt.postingConsistency },
      { label: 'Trending Alignment', value: tt.trendingAlignment },
    ];
  };

  const getStats = () => {
    if (platform === 'instagram') {
      const ig = data as InstagramAnalysis;
      return [
        { label: 'Followers', value: formatNumber(ig.followers) },
        { label: 'Following', value: formatNumber(ig.following) },
        { label: 'Posts', value: formatNumber(ig.postsCount) },
        { label: 'Avg Likes', value: formatNumber(ig.avgLikes) },
      ];
    }

    if (platform === 'facebook') {
      const fb = data as FacebookAnalysis;
      return [
        { label: 'Page Likes', value: formatNumber(fb.likes) },
        { label: 'Followers', value: formatNumber(fb.followers) },
        { label: 'Avg Reactions', value: formatNumber(fb.avgReactions) },
        { label: 'Avg Comments', value: formatNumber(fb.avgComments) },
      ];
    }

    const tt = data as TikTokAnalysis;
    return [
      { label: 'Followers', value: formatNumber(tt.followers) },
      { label: 'Total Likes', value: formatNumber(tt.likes) },
      { label: 'Videos', value: formatNumber(tt.videosCount) },
      { label: 'Avg Views', value: formatNumber(tt.avgViews) },
    ];
  };

  const metrics = getMetrics();
  const stats = getStats();

  return (
    <AnimatedCard delay={delay} className="overflow-hidden">
      {/* Header */}
      <div className={`${config.gradient} p-4 -mx-6 -mt-6 mb-4`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            {config.icon}
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">{config.name}</h3>
            <p className="text-white/80 text-sm">
              {platform === 'instagram' && `@${(data as InstagramAnalysis).username}`}
              {platform === 'facebook' && (data as FacebookAnalysis).pageName}
              {platform === 'tiktok' && `@${(data as TikTokAnalysis).username}`}
            </p>
          </div>
        </div>
      </div>

      {/* Score */}
      <div className="flex justify-center mb-6">
        <HealthScoreGauge
          score={data.overallScore}
          size="sm"
          label={`${config.name} Score`}
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.1 * idx }}
            className="bg-gray-50 rounded-lg p-3 text-center"
          >
            <p className="text-gray-500 text-xs">{stat.label}</p>
            <p className="font-bold text-gray-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Metrics */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-800 text-sm">Performance Metrics</h4>
        {metrics.map((metric, idx) => (
          <div key={metric.label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">{metric.label}</span>
              <span className="font-medium">{metric.value}/100</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: config.color }}
                initial={{ width: 0 }}
                animate={{ width: `${metric.value}%` }}
                transition={{ duration: 0.8, delay: delay + 0.1 * idx }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      {data.recommendations.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-800 text-sm mb-2">Top Recommendations</h4>
          <ul className="space-y-2">
            {data.recommendations.slice(0, 2).map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                <svg
                  className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </AnimatedCard>
  );
}

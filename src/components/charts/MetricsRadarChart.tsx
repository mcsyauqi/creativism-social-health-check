'use client';

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { InstagramAnalysis, FacebookAnalysis, TikTokAnalysis } from '@/types';

interface MetricsRadarChartProps {
  instagram?: InstagramAnalysis;
  facebook?: FacebookAnalysis;
  tiktok?: TikTokAnalysis;
}

export function MetricsRadarChart({ instagram, facebook, tiktok }: MetricsRadarChartProps) {
  // Create unified metrics for comparison
  const metrics = [
    {
      metric: 'Profile',
      instagram: instagram?.profileCompleteness || 0,
      facebook: facebook?.pageCompleteness || 0,
      tiktok: tiktok?.profileOptimization || 0,
    },
    {
      metric: 'Engagement',
      instagram: instagram?.engagementRate || 0,
      facebook: facebook?.postEngagement || 0,
      tiktok: tiktok?.videoEngagement || 0,
    },
    {
      metric: 'Consistency',
      instagram: instagram?.contentConsistency || 0,
      facebook: facebook?.contentVariety || 0,
      tiktok: tiktok?.postingConsistency || 0,
    },
    {
      metric: 'Strategy',
      instagram: instagram?.hashtagStrategy || 0,
      facebook: facebook?.responseRateEstimate || 0,
      tiktok: tiktok?.trendingAlignment || 0,
    },
  ];

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={metrics}>
          <PolarGrid />
          <PolarAngleAxis dataKey="metric" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />

          {instagram && (
            <Radar
              name="Instagram"
              dataKey="instagram"
              stroke="#E4405F"
              fill="#E4405F"
              fillOpacity={0.3}
            />
          )}

          {facebook && (
            <Radar
              name="Facebook"
              dataKey="facebook"
              stroke="#1877F2"
              fill="#1877F2"
              fillOpacity={0.3}
            />
          )}

          {tiktok && (
            <Radar
              name="TikTok"
              dataKey="tiktok"
              stroke="#000000"
              fill="#000000"
              fillOpacity={0.3}
            />
          )}

          <Legend />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

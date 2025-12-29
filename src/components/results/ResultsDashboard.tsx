'use client';

import { motion } from 'framer-motion';
import { HealthCheckResults, FormData } from '@/types';
import { AnimatedCard } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { HealthScoreGauge } from '@/components/charts/HealthScoreGauge';
import { PlatformComparisonChart } from '@/components/charts/PlatformComparisonChart';
import { MetricsRadarChart } from '@/components/charts/MetricsRadarChart';
import { PlatformCard } from './PlatformCard';
import { PriorityActions } from './PriorityActions';
import { AIAnalysis } from './AIAnalysis';
import { generateReportId } from '@/lib/utils';

interface ResultsDashboardProps {
  results: HealthCheckResults;
  formData: FormData;
  onDownloadPDF: () => void;
  onStartNew: () => void;
}

export function ResultsDashboard({
  results,
  formData,
  onDownloadPDF,
  onStartNew,
}: ResultsDashboardProps) {
  const reportId = generateReportId();
  const platformCount = results.platformScores.length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Social Media Health Report
        </h1>
        <p className="text-gray-600">
          for <span className="font-semibold text-primary">{formData.businessName}</span>
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Report ID: {reportId} | Generated: {new Date(results.generatedAt).toLocaleDateString()}
        </p>
      </motion.div>

      {/* Overall Score Section */}
      <AnimatedCard delay={0.1} className="text-center" padding="lg">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1">
            <HealthScoreGauge
              score={results.overallScore}
              size="lg"
              label="Overall Health Score"
            />
          </div>

          <div className="md:col-span-2 text-left">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Score Summary</h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-4">
                <p className="text-sm text-primary-700">Platforms Analyzed</p>
                <p className="text-3xl font-bold text-primary">{platformCount}</p>
              </div>
              <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-lg p-4">
                <p className="text-sm text-secondary-700">Cross-Platform Consistency</p>
                <p className="text-3xl font-bold text-secondary">{results.crossPlatformConsistency}%</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={onDownloadPDF} variant="primary">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download PDF Report
              </Button>
              <Button onClick={onStartNew} variant="outline">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                New Analysis
              </Button>
            </div>
          </div>
        </div>
      </AnimatedCard>

      {/* Platform Comparison Chart */}
      {platformCount > 1 && (
        <AnimatedCard delay={0.2}>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Platform Comparison</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-3">Score by Platform</h4>
              <PlatformComparisonChart data={results.platformScores} />
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-3">Performance Metrics</h4>
              <MetricsRadarChart
                instagram={results.instagram}
                facebook={results.facebook}
                tiktok={results.tiktok}
              />
            </div>
          </div>
        </AnimatedCard>
      )}

      {/* Platform Cards */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Platform Details</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.instagram && (
            <PlatformCard platform="instagram" data={results.instagram} delay={0.3} />
          )}
          {results.facebook && (
            <PlatformCard platform="facebook" data={results.facebook} delay={0.4} />
          )}
          {results.tiktok && (
            <PlatformCard platform="tiktok" data={results.tiktok} delay={0.5} />
          )}
        </div>
      </div>

      {/* Priority Actions */}
      {results.priorityActions.length > 0 && (
        <PriorityActions actions={results.priorityActions} />
      )}

      {/* AI Analysis */}
      {results.aiAnalysis && (
        <AIAnalysis analysis={results.aiAnalysis} />
      )}

      {/* Footer Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row justify-center gap-4 pt-8 border-t border-gray-200"
      >
        <Button onClick={onDownloadPDF} variant="primary" size="lg">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download Full Report
        </Button>
        <Button onClick={onStartNew} variant="secondary" size="lg">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Analyze Another Business
        </Button>
      </motion.div>
    </div>
  );
}

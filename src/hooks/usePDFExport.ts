'use client';

import { useState, useCallback } from 'react';
import jsPDF from 'jspdf';
import { HealthCheckResults, FormData } from '@/types';
import { formatNumber, getScoreLabel, generateReportId } from '@/lib/utils';

export function usePDFExport() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = useCallback(async (results: HealthCheckResults, formData: FormData) => {
    setIsGenerating(true);

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      let yPos = margin;

      // Helper functions
      const addText = (text: string, x: number, y: number, options?: {
        fontSize?: number;
        fontStyle?: string;
        color?: number[];
        align?: 'left' | 'center' | 'right';
        maxWidth?: number;
      }) => {
        const { fontSize = 12, fontStyle = 'normal', color = [0, 0, 0], align = 'left', maxWidth } = options || {};
        pdf.setFontSize(fontSize);
        pdf.setFont('helvetica', fontStyle);
        pdf.setTextColor(color[0], color[1], color[2]);

        if (maxWidth) {
          const lines = pdf.splitTextToSize(text, maxWidth);
          pdf.text(lines, x, y, { align });
          return lines.length * (fontSize * 0.35);
        }

        pdf.text(text, x, y, { align });
        return fontSize * 0.35;
      };

      const addLine = (y: number, color: number[] = [200, 200, 200]) => {
        pdf.setDrawColor(color[0], color[1], color[2]);
        pdf.line(margin, y, pageWidth - margin, y);
      };

      const drawProgressBar = (x: number, y: number, width: number, height: number, value: number, color: number[]) => {
        // Background
        pdf.setFillColor(230, 230, 230);
        pdf.roundedRect(x, y, width, height, 1, 1, 'F');
        // Progress
        pdf.setFillColor(color[0], color[1], color[2]);
        pdf.roundedRect(x, y, width * (value / 100), height, 1, 1, 'F');
      };

      const checkPageBreak = (neededSpace: number) => {
        if (yPos + neededSpace > pageHeight - margin) {
          pdf.addPage();
          yPos = margin;
          return true;
        }
        return false;
      };

      // ============ PAGE 1: COVER ============

      // Header bar
      pdf.setFillColor(41, 130, 186); // Primary color
      pdf.rect(0, 0, pageWidth, 40, 'F');

      // Title
      addText('SOCIAL MEDIA', pageWidth / 2, 18, { fontSize: 24, fontStyle: 'bold', color: [255, 255, 255], align: 'center' });
      addText('HEALTH CHECK REPORT', pageWidth / 2, 30, { fontSize: 18, fontStyle: 'normal', color: [255, 255, 255], align: 'center' });

      yPos = 55;

      // Business info
      addText('Prepared for:', margin, yPos, { fontSize: 10, color: [100, 100, 100] });
      yPos += 8;
      addText(formData.businessName, margin, yPos, { fontSize: 18, fontStyle: 'bold', color: [0, 0, 0] });
      yPos += 8;
      addText(`Industry: ${formData.industry}`, margin, yPos, { fontSize: 11, color: [80, 80, 80] });
      yPos += 6;
      addText(`Report ID: ${generateReportId()}`, margin, yPos, { fontSize: 10, color: [120, 120, 120] });
      yPos += 6;
      addText(`Generated: ${new Date(results.generatedAt).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}`, margin, yPos, { fontSize: 10, color: [120, 120, 120] });

      yPos += 20;
      addLine(yPos);
      yPos += 15;

      // Overall Score Section
      addText('OVERALL HEALTH SCORE', margin, yPos, { fontSize: 14, fontStyle: 'bold', color: [41, 130, 186] });
      yPos += 15;

      // Score circle representation
      const scoreColor = results.overallScore >= 70 ? [34, 197, 94] : results.overallScore >= 50 ? [234, 179, 8] : [239, 68, 68];
      pdf.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
      pdf.circle(margin + 25, yPos + 10, 18, 'F');
      addText(results.overallScore.toString(), margin + 25, yPos + 13, { fontSize: 20, fontStyle: 'bold', color: [255, 255, 255], align: 'center' });
      addText('/100', margin + 25, yPos + 20, { fontSize: 8, color: [255, 255, 255], align: 'center' });

      // Score label
      addText(getScoreLabel(results.overallScore), margin + 55, yPos + 5, { fontSize: 16, fontStyle: 'bold', color: scoreColor });
      addText('Cross-Platform Consistency:', margin + 55, yPos + 14, { fontSize: 10, color: [80, 80, 80] });
      addText(`${results.crossPlatformConsistency}%`, margin + 100, yPos + 14, { fontSize: 10, fontStyle: 'bold', color: [0, 0, 0] });

      yPos += 45;
      addLine(yPos);
      yPos += 15;

      // Platform Scores Summary
      addText('PLATFORM SCORES', margin, yPos, { fontSize: 14, fontStyle: 'bold', color: [41, 130, 186] });
      yPos += 12;

      results.platformScores.forEach((platform) => {
        const colors: Record<string, number[]> = {
          instagram: [228, 64, 95],
          facebook: [24, 119, 242],
          tiktok: [0, 0, 0],
        };
        const color = colors[platform.platform] || [41, 130, 186];

        addText(platform.label, margin, yPos, { fontSize: 11, fontStyle: 'bold' });
        addText(`${platform.score}/100`, pageWidth - margin - 20, yPos, { fontSize: 11, fontStyle: 'bold', color });

        yPos += 5;
        drawProgressBar(margin, yPos, pageWidth - (margin * 2), 4, platform.score, color);
        yPos += 12;
      });

      // ============ PAGE 2: DETAILED ANALYSIS ============
      pdf.addPage();
      yPos = margin;

      addText('DETAILED PLATFORM ANALYSIS', margin, yPos, { fontSize: 16, fontStyle: 'bold', color: [41, 130, 186] });
      yPos += 15;

      // Instagram Details
      if (results.instagram) {
        addText('Instagram', margin, yPos, { fontSize: 14, fontStyle: 'bold', color: [228, 64, 95] });
        addText(`@${results.instagram.username}`, margin + 35, yPos, { fontSize: 10, color: [100, 100, 100] });
        yPos += 10;

        const igMetrics = [
          ['Followers', formatNumber(results.instagram.followers)],
          ['Posts', formatNumber(results.instagram.postsCount)],
          ['Avg Likes', formatNumber(results.instagram.avgLikes)],
          ['Avg Comments', formatNumber(results.instagram.avgComments)],
        ];

        igMetrics.forEach(([label, value], i) => {
          const xOffset = margin + (i * 42);
          addText(label, xOffset, yPos, { fontSize: 8, color: [100, 100, 100] });
          addText(value, xOffset, yPos + 5, { fontSize: 10, fontStyle: 'bold' });
        });

        yPos += 15;

        const igScores = [
          ['Profile Completeness', results.instagram.profileCompleteness],
          ['Engagement Rate', results.instagram.engagementRate],
          ['Content Consistency', results.instagram.contentConsistency],
          ['Hashtag Strategy', results.instagram.hashtagStrategy],
        ];

        igScores.forEach(([label, score]) => {
          addText(label as string, margin, yPos, { fontSize: 9 });
          addText(`${score}/100`, pageWidth - margin - 15, yPos, { fontSize: 9, fontStyle: 'bold' });
          yPos += 4;
          drawProgressBar(margin, yPos, pageWidth - (margin * 2), 3, score as number, [228, 64, 95]);
          yPos += 8;
        });

        yPos += 10;
      }

      // Facebook Details
      if (results.facebook) {
        checkPageBreak(80);

        addText('Facebook', margin, yPos, { fontSize: 14, fontStyle: 'bold', color: [24, 119, 242] });
        addText(results.facebook.pageName, margin + 35, yPos, { fontSize: 10, color: [100, 100, 100] });
        yPos += 10;

        const fbMetrics = [
          ['Page Likes', formatNumber(results.facebook.likes)],
          ['Followers', formatNumber(results.facebook.followers)],
          ['Avg Reactions', formatNumber(results.facebook.avgReactions)],
          ['Avg Comments', formatNumber(results.facebook.avgComments)],
        ];

        fbMetrics.forEach(([label, value], i) => {
          const xOffset = margin + (i * 42);
          addText(label, xOffset, yPos, { fontSize: 8, color: [100, 100, 100] });
          addText(value, xOffset, yPos + 5, { fontSize: 10, fontStyle: 'bold' });
        });

        yPos += 15;

        const fbScores = [
          ['Page Completeness', results.facebook.pageCompleteness],
          ['Post Engagement', results.facebook.postEngagement],
          ['Response Rate', results.facebook.responseRateEstimate],
          ['Content Variety', results.facebook.contentVariety],
        ];

        fbScores.forEach(([label, score]) => {
          addText(label as string, margin, yPos, { fontSize: 9 });
          addText(`${score}/100`, pageWidth - margin - 15, yPos, { fontSize: 9, fontStyle: 'bold' });
          yPos += 4;
          drawProgressBar(margin, yPos, pageWidth - (margin * 2), 3, score as number, [24, 119, 242]);
          yPos += 8;
        });

        yPos += 10;
      }

      // TikTok Details
      if (results.tiktok) {
        checkPageBreak(80);

        addText('TikTok', margin, yPos, { fontSize: 14, fontStyle: 'bold', color: [0, 0, 0] });
        addText(`@${results.tiktok.username}`, margin + 30, yPos, { fontSize: 10, color: [100, 100, 100] });
        yPos += 10;

        const ttMetrics = [
          ['Followers', formatNumber(results.tiktok.followers)],
          ['Total Likes', formatNumber(results.tiktok.likes)],
          ['Videos', formatNumber(results.tiktok.videosCount)],
          ['Avg Views', formatNumber(results.tiktok.avgViews)],
        ];

        ttMetrics.forEach(([label, value], i) => {
          const xOffset = margin + (i * 42);
          addText(label, xOffset, yPos, { fontSize: 8, color: [100, 100, 100] });
          addText(value, xOffset, yPos + 5, { fontSize: 10, fontStyle: 'bold' });
        });

        yPos += 15;

        const ttScores = [
          ['Profile Optimization', results.tiktok.profileOptimization],
          ['Video Engagement', results.tiktok.videoEngagement],
          ['Posting Consistency', results.tiktok.postingConsistency],
          ['Trending Alignment', results.tiktok.trendingAlignment],
        ];

        ttScores.forEach(([label, score]) => {
          addText(label as string, margin, yPos, { fontSize: 9 });
          addText(`${score}/100`, pageWidth - margin - 15, yPos, { fontSize: 9, fontStyle: 'bold' });
          yPos += 4;
          drawProgressBar(margin, yPos, pageWidth - (margin * 2), 3, score as number, [0, 0, 0]);
          yPos += 8;
        });

        yPos += 10;
      }

      // ============ PAGE 3: RECOMMENDATIONS ============
      pdf.addPage();
      yPos = margin;

      addText('PRIORITY ACTION ITEMS', margin, yPos, { fontSize: 16, fontStyle: 'bold', color: [41, 130, 186] });
      yPos += 15;

      const priorityColors: Record<string, number[]> = {
        high: [239, 68, 68],
        medium: [234, 179, 8],
        low: [59, 130, 246],
      };

      results.priorityActions.slice(0, 8).forEach((action, index) => {
        checkPageBreak(25);

        const color = priorityColors[action.priority];

        // Priority badge
        pdf.setFillColor(color[0], color[1], color[2]);
        pdf.roundedRect(margin, yPos - 3, 6, 6, 1, 1, 'F');

        addText(`${index + 1}. ${action.description}`, margin + 10, yPos, { fontSize: 10, maxWidth: pageWidth - margin * 2 - 15 });
        yPos += 8;
        addText(`Impact: ${action.impact}`, margin + 10, yPos, { fontSize: 8, color: [100, 100, 100] });
        yPos += 12;
      });

      // AI Analysis (if available)
      if (results.aiAnalysis) {
        checkPageBreak(50);
        yPos += 10;
        addLine(yPos);
        yPos += 15;

        addText('AI-POWERED INSIGHTS', margin, yPos, { fontSize: 16, fontStyle: 'bold', color: [41, 130, 186] });
        yPos += 10;

        // Split AI analysis into paragraphs and add them
        const cleanAnalysis = results.aiAnalysis
          .replace(/##\s*/g, '')
          .replace(/\*\*/g, '')
          .replace(/\n{3,}/g, '\n\n');

        const paragraphs = cleanAnalysis.split('\n\n').slice(0, 5);

        paragraphs.forEach((para) => {
          checkPageBreak(30);
          const heightAdded = addText(para.trim(), margin, yPos, {
            fontSize: 9,
            maxWidth: pageWidth - margin * 2,
            color: [60, 60, 60]
          });
          yPos += heightAdded + 8;
        });
      }

      // Footer on last page
      pdf.setFillColor(41, 130, 186);
      pdf.rect(0, pageHeight - 15, pageWidth, 15, 'F');
      addText('Generated by Social Media Health Check | creativism.io', pageWidth / 2, pageHeight - 6, {
        fontSize: 8,
        color: [255, 255, 255],
        align: 'center'
      });

      // Save PDF
      const fileName = `social-health-report-${formData.businessName.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);

    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return { generatePDF, isGenerating };
}

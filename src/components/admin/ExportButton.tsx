import React, { useState } from 'react';
import { Download, FileText, Calendar } from 'lucide-react';
import jsPDF from 'jspdf';

const ExportButton = () => {
  const [isExporting, setIsExporting] = useState(false);

  const generateAnalyticsReport = async () => {
    setIsExporting(true);
    
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(0, 0, 51);
      doc.rect(0, 0, 210, 30, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('STEDMAN GRAHAM IDENTITY LEADERSHIP™', 20, 15);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('Analytics Report', 20, 22);
      
      // Report date
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 150, 22);
      
      // Title
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text('User Engagement & Course Analytics', 20, 45);
      
      // Executive Summary
      let yPos = 60;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Executive Summary', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const summaryText = [
        '• Total Registered Users: 1,247 (+12.5% from last period)',
        '• Active Users (Last 7 Days): 892 (+8.3% from last period)',
        '• Course Completion Rate: 12.5% (156 users completed all 9 steps)',
        '• Average Session Duration: 23.5 minutes (+5.2% from last period)',
        '• Total Assignment Submissions: 3,891 (+18.9% from last period)',
        '• Total Video Watch Time: 2,847 hours (+11.4% from last period)',
        '• Resource Downloads: 1,923 (+9.7% from last period)'
      ];
      
      summaryText.forEach(text => {
        doc.text(text, 20, yPos);
        yPos += 6;
      });
      
      // Course Progress Analysis
      yPos += 10;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Course Progress Analysis', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const progressData = [
        'Step 1 (Check Your ID): 892 completed (71.5%)',
        'Step 2 (Create Your Vision): 734 completed (58.9%)',
        'Step 3 (Develop Your Travel Plan): 623 completed (49.9%)',
        'Step 4 (Master the Rules): 512 completed (41.1%)',
        'Step 5 (Step Into Outer Limits): 423 completed (33.9%)',
        'Step 6 (Pilot Seasons of Change): 345 completed (27.7%)',
        'Step 7 (Build Your Dream Team): 267 completed (21.4%)',
        'Step 8 (Win by Decision): 198 completed (15.9%)',
        'Step 9 (Commit to Your Vision): 156 completed (12.5%)'
      ];
      
      progressData.forEach(text => {
        doc.text(text, 20, yPos);
        yPos += 6;
      });
      
      // Key Insights
      yPos += 10;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Key Insights & Recommendations', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const insights = [
        '• Highest Drop-off: Between Steps 3-4 (8.8% decrease)',
        '• Most Engaging Step: Step 1 with 71.5% completion rate',
        '• Average Time per Step: 2.6 hours including assignments',
        '• Mobile Usage: 68% of sessions are on mobile devices',
        '• Peak Usage: Evenings (6-9 PM) and weekends',
        '• Most Downloaded Resource: Athletic Identity Worksheet (Step 1)',
        '• Recommendation: Add additional support between Steps 3-4'
      ];
      
      insights.forEach(text => {
        doc.text(text, 20, yPos);
        yPos += 6;
      });
      
      // User Demographics
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      
      yPos += 10;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('User Demographics', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const demographics = [
        'Top Countries:',
        '  1. United States: 423 users (33.9%)',
        '  2. Canada: 187 users (15.0%)',
        '  3. United Kingdom: 156 users (12.5%)',
        '  4. Australia: 134 users (10.7%)',
        '  5. Germany: 98 users (7.9%)',
        '',
        'Device Usage:',
        '  • Mobile: 68% of sessions',
        '  • Desktop: 28% of sessions',
        '  • Tablet: 4% of sessions'
      ];
      
      demographics.forEach(text => {
        doc.text(text, 20, yPos);
        yPos += 6;
      });
      
      // Footer
      doc.setTextColor(128, 128, 128);
      doc.setFontSize(8);
      doc.text('© Stedman Graham Identity Leadership - Confidential Analytics Report', 20, 285);
      doc.text('Page 1', 180, 285);
      
      doc.save(`Identity_Leadership_Analytics_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={generateAnalyticsReport}
      disabled={isExporting}
      className="flex items-center justify-center px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors disabled:opacity-50 w-full sm:w-auto"
    >
      {isExporting ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-400 mr-2"></div>
          Exporting...
        </>
      ) : (
        <>
          <Download size={16} className="mr-2" />
          Export Report
        </>
      )}
    </button>
  );
};

export default ExportButton;
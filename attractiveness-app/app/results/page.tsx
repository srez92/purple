'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Download,
  Lock,
  TrendingUp,
  Award,
  Eye,
  Smile,
  Zap,
  CheckCircle2,
  Star,
  Crown
} from 'lucide-react';
import { generateMockAnalysis, EVALUATION_CATEGORIES } from '@/lib/evaluation-criteria';
import type { AnalysisResult } from '@/lib/evaluation-criteria';

export default function ResultsPage() {
  const [showPaywall, setShowPaywall] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    // Generate mock analysis results
    const results = generateMockAnalysis();
    setAnalysis(results);
  }, []);

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 border-green-300';
    if (score >= 60) return 'bg-yellow-100 border-yellow-300';
    return 'bg-orange-100 border-orange-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AttractiveAI
              </span>
            </Link>
            <button
              onClick={() => setShowPaywall(true)}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Get Full Report
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm">Analysis Complete</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Attraction Report
          </h1>
          <p className="text-lg text-gray-600">
            Here's a preview of your comprehensive analysis
          </p>
        </div>

        {/* Overall Score - FREE PREVIEW */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white mb-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <p className="text-purple-200 mb-2">Your Overall Score</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-7xl font-bold">{analysis.overallScore}</span>
                <span className="text-3xl text-purple-200">/100</span>
              </div>
              <p className="text-xl text-purple-100">
                {analysis.overallScore >= 75 ? 'Above Average' : 'Room for Improvement'}
              </p>
            </div>

            <div className="flex-shrink-0">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-white/20"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - analysis.overallScore / 100)}`}
                    className="text-white transition-all duration-1000"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Insights - FREE PREVIEW */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg">Symmetry Score</h3>
            </div>
            <p className="text-3xl font-bold text-blue-600 mb-2">{analysis.symmetryScore}%</p>
            <p className="text-gray-600 text-sm">Facial balance assessment</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg">Top Strengths</h3>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-2">{analysis.strengths.length}</p>
            <p className="text-gray-600 text-sm">Areas you excel in</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg">Tips Available</h3>
            </div>
            <p className="text-3xl font-bold text-purple-600 mb-2">{analysis.recommendations.length}</p>
            <p className="text-gray-600 text-sm">Personalized recommendations</p>
          </div>
        </div>

        {/* Category Scores Preview - PARTIALLY BLURRED */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8 relative overflow-hidden">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Star className="w-6 h-6 text-purple-600" />
            Detailed Category Breakdown
          </h2>

          <div className="space-y-4">
            {analysis.categoryScores.slice(0, 3).map((categoryScore) => {
              const category = EVALUATION_CATEGORIES.find(c => c.id === categoryScore.categoryId);
              if (!category) return null;

              return (
                <div key={categoryScore.categoryId}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{category.name}</span>
                    <span className={`font-bold ${getScoreColor(categoryScore.score)}`}>
                      {categoryScore.score}/100
                    </span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                      style={{ width: `${categoryScore.score}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}

            {/* Blurred remaining categories */}
            <div className="relative">
              <div className="blur-sm pointer-events-none select-none opacity-50">
                {analysis.categoryScores.slice(3).map((categoryScore) => {
                  const category = EVALUATION_CATEGORIES.find(c => c.id === categoryScore.categoryId);
                  if (!category) return null;

                  return (
                    <div key={categoryScore.categoryId} className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{category.name}</span>
                        <span className="font-bold">{categoryScore.score}/100</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                          style={{ width: `${categoryScore.score}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Lock Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                <button
                  onClick={() => setShowPaywall(true)}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Lock className="w-5 h-5" />
                  Unlock Full Analysis
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations Preview - BLURRED */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8 relative overflow-hidden">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Smile className="w-6 h-6 text-purple-600" />
            Personalized Recommendations
          </h2>

          <div className="blur-md pointer-events-none select-none">
            <div className="space-y-4">
              {analysis.recommendations.slice(0, 3).map((rec, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className={`
                      px-2 py-1 rounded text-xs font-bold
                      ${rec.priority === 'high' ? 'bg-red-100 text-red-700' : ''}
                      ${rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
                      ${rec.priority === 'low' ? 'bg-green-100 text-green-700' : ''}
                    `}>
                      {rec.priority.toUpperCase()}
                    </div>
                  </div>
                  <h3 className="font-bold mt-2">{rec.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{rec.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Lock Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-600/95 to-blue-600/95 backdrop-blur-sm text-white p-8 text-center">
            <Crown className="w-16 h-16 mb-4" />
            <h3 className="text-3xl font-bold mb-3">Unlock Your Full Potential</h3>
            <p className="text-lg mb-6 max-w-md opacity-90">
              Get access to all {analysis.recommendations.length} personalized recommendations with detailed action plans
            </p>
            <button
              onClick={() => setShowPaywall(true)}
              className="px-10 py-5 bg-white text-purple-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Get Complete Report - $9.99
            </button>
            <p className="text-sm mt-4 opacity-75">Instant PDF download • Lifetime access</p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Want the Complete Analysis?</h3>
          <p className="mb-6 opacity-90">
            Unlock all detailed scores, insights, and actionable recommendations
          </p>
          <button
            onClick={() => setShowPaywall(true)}
            className="px-10 py-4 bg-white text-purple-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            Download Full Report - $9.99
          </button>
        </div>
      </main>

      {/* Paywall Modal */}
      {showPaywall && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 md:p-12 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowPaywall(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-3">Unlock Your Complete Report</h2>
              <p className="text-gray-600 text-lg">
                Get instant access to your full attraction analysis
              </p>
            </div>

            {/* What's Included */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-lg mb-4">What's Included:</h3>
              <div className="space-y-3">
                {[
                  'Complete breakdown of all 10 facial categories',
                  `${analysis.recommendations.length}+ personalized improvement recommendations`,
                  'Detailed symmetry and proportion analysis',
                  'Golden ratio measurements and comparisons',
                  'Priority-ranked action plan with timeframes',
                  'Professional PDF report for download',
                  'Lifetime access to your results'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="text-center mb-8">
              <div className="text-5xl font-bold text-gray-900 mb-2">
                $9.99
              </div>
              <p className="text-gray-600">One-time payment • No subscription</p>
            </div>

            {/* Payment Button */}
            <button
              className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 mb-4"
              onClick={() => alert('Payment integration would go here! (Stripe, PayPal, etc.)')}
            >
              Get Full Report Now
            </button>

            <p className="text-center text-sm text-gray-500">
              Secure payment • 30-day money-back guarantee
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

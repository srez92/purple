'use client';

import Link from 'next/link';
import { Sparkles, Camera, FileText, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AttractiveAI
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors">
                How It Works
              </a>
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
                Features
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Science-Backed Analysis</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Discover Your
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Attraction Potential
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12">
            Get a comprehensive analysis of your facial features using advanced AI and proven aesthetic principles.
            Receive personalized recommendations to enhance your attractiveness.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/upload"
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-2"
            >
              Start Your Analysis
              <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Link>
            <a
              href="#how-it-works"
              className="px-8 py-4 bg-white text-gray-700 rounded-full font-semibold text-lg border-2 border-gray-200 hover:border-purple-300 transition-all"
            >
              Learn More
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              100% Private & Secure
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Science-Based Metrics
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Instant Results
            </div>
          </div>
        </div>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 border-t border-gray-200">
          <h2 className="text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Our advanced AI analyzes your facial features using proven aesthetic principles and provides actionable insights.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Camera className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Upload Photos</h3>
              <p className="text-gray-600">
                Take or upload clear photos from multiple angles (front, side, 3/4 view) for comprehensive analysis.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. AI Analysis</h3>
              <p className="text-gray-600">
                Our AI evaluates facial symmetry, proportions, features, and skin quality using scientific metrics.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <FileText className="w-7 h-7 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Get Your Report</h3>
              <p className="text-gray-600">
                Receive a detailed report with scores, insights, and personalized recommendations for improvement.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20">
          <h2 className="text-4xl font-bold text-center mb-16">What You'll Get</h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Facial Symmetry Score',
                description: 'Detailed analysis of bilateral symmetry and balance'
              },
              {
                title: 'Feature-by-Feature Breakdown',
                description: 'In-depth evaluation of eyes, jaw, nose, lips, and more'
              },
              {
                title: 'Golden Ratio Analysis',
                description: 'Compare your proportions to ideal mathematical beauty ratios'
              },
              {
                title: 'Skin Quality Assessment',
                description: 'Texture, tone, and clarity evaluation with skincare tips'
              },
              {
                title: 'Personalized Recommendations',
                description: 'Actionable advice ranked by priority and expected impact'
              },
              {
                title: 'Professional PDF Report',
                description: 'Download and save your comprehensive analysis'
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 md:p-16 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Unlock Your Potential?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands who have discovered their attraction profile and transformed their appearance.
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-purple-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              Get Your Report Now
              <Zap className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <span className="font-bold text-gray-900">AttractiveAI</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2024 AttractiveAI. For entertainment and educational purposes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

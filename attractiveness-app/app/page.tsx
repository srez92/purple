'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Target, Zap } from 'lucide-react';
import { Navbar } from '@/src/components/Navbar';
import { Button } from '@/src/components/ui/Button';
import { Section } from '@/src/components/ui/Section';
import { Card } from '@/src/components/ui/Card';

export default function Home() {
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  // Handle Stripe checkout redirect
  const handleGetStarted = async () => {
    setIsCheckoutLoading(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
      });
      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout. Please try again.');
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e27] text-slate-100">
      <Navbar />

      {/* Hero Section - Full viewport height with animated grid */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Grid Background */}
        <div className="grid-background" />

        {/* Geometric decorative elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          {/* Monospace badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <div className="font-mono text-sm text-blue-400 bg-blue-950/30 border border-blue-800/30 px-4 py-2 rounded-lg mb-8">
              <span className="text-blue-500">{'>'}</span> AESTHETIC_ANALYSIS_v2.0
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Engineer Your
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Aesthetic
            </span>
          </motion.h1>

          {/* Subheadline with typing effect styling */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-400 mb-12 font-mono max-w-3xl mx-auto"
          >
            Data-driven analysis. Personalized blueprint. Transformative results.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleGetStarted}
              isLoading={isCheckoutLoading}
              className="text-xl px-12 py-6 glow-effect"
            >
              Get Your Blueprint <ArrowRight className="w-6 h-6" /> <span className="font-mono">$99</span>
            </Button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-blue-400 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <Section id="how-it-works" className="bg-[#0f1220]">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            The Process
          </h2>
          <p className="text-slate-400 text-lg font-mono">{'<'} Three steps to transformation {'/>'}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection lines between steps (desktop) */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
               style={{ top: '100px' }} />

          {/* Step 1 */}
          <Card className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center font-mono font-bold text-xl border-4 border-[#0f1220]">
              01
            </div>
            <div className="pt-4">
              <div className="w-16 h-16 bg-blue-600/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Zap className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-center">Submit</h3>
              <p className="text-slate-400 text-center">
                Upload 3 photos and complete comprehensive questionnaire about your style goals and lifestyle
              </p>
            </div>
          </Card>

          {/* Step 2 */}
          <Card className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center font-mono font-bold text-xl border-4 border-[#0f1220]">
              02
            </div>
            <div className="pt-4">
              <div className="w-16 h-16 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Sparkles className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-center">Analyze</h3>
              <p className="text-slate-400 text-center">
                Expert evaluation of facial harmony, proportions, and personalized style compatibility analysis
              </p>
            </div>
          </Card>

          {/* Step 3 */}
          <Card className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center font-mono font-bold text-xl border-4 border-[#0f1220]">
              03
            </div>
            <div className="pt-4">
              <div className="w-16 h-16 bg-purple-600/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Target className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-center">Transform</h3>
              <p className="text-slate-400 text-center">
                Receive comprehensive blueprint with actionable recommendations within 48 hours
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* What You Get Section */}
      <Section className="bg-[#0a0e27]">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            What You Get
          </h2>
          <p className="text-slate-400 text-lg">Comprehensive analysis and actionable guidance</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: 'Facial Harmony Analysis',
              description: 'Detailed assessment of facial thirds, symmetry, and proportional balance using proven aesthetic principles',
            },
            {
              title: 'Personalized Style Recommendations',
              description: 'Custom wardrobe guidelines, color palette analysis, and style direction tailored to your features and goals',
            },
            {
              title: 'Grooming & Skincare Protocol',
              description: 'Targeted skincare routine, grooming techniques, and product recommendations for your specific needs',
            },
            {
              title: 'Color Palette Analysis',
              description: 'Scientific evaluation of your undertones with curated color schemes that enhance your natural features',
            },
            {
              title: 'Wardrobe Guidelines',
              description: 'Strategic clothing recommendations based on body type, lifestyle, and aesthetic goals',
            },
            {
              title: 'Priority Action Plan',
              description: 'Ranked recommendations by impact potential with clear implementation timeline and expected results',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <Check className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-slate-400">{item.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* The Analysis Section - Visual showcase */}
      <Section className="bg-[#0f1220]">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            The Analysis
          </h2>
          <p className="text-slate-400 text-lg font-mono">{'{'} Scientific • Data-Driven • Actionable {'}'}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { metric: 'Facial Thirds', description: 'Upper, middle, lower face proportional analysis' },
            { metric: 'Golden Ratio', description: 'Mathematical beauty ratio assessment (φ ≈ 1.618)' },
            { metric: 'Symmetry Score', description: 'Bilateral facial balance evaluation' },
            { metric: 'Feature Harmony', description: 'Eyes, nose, jaw, lips compatibility analysis' },
            { metric: 'Skin Quality', description: 'Texture, tone, and clarity assessment' },
            { metric: 'Style Compatibility', description: 'Aesthetic alignment with goals and lifestyle' },
          ].map((item, idx) => (
            <Card key={idx} className="text-center">
              <div className="font-mono text-3xl text-blue-400 mb-2">[{String(idx + 1).padStart(2, '0')}]</div>
              <h3 className="text-lg font-bold mb-2">{item.metric}</h3>
              <p className="text-slate-400 text-sm">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Pricing Section */}
      <Section className="bg-[#0a0e27]">
        <div className="max-w-2xl mx-auto">
          <Card className="border-2 border-blue-600/30 relative overflow-hidden" hover={false}>
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-20 blur-2xl" />

            <div className="relative z-10 text-center p-8">
              <div className="inline-block bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full text-sm font-mono mb-4">
                PROFESSIONAL TIER
              </div>

              <div className="mb-6">
                <div className="text-6xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  $99
                </div>
                <div className="text-slate-400">One-time payment • Lifetime access</div>
              </div>

              <div className="space-y-3 mb-8 text-left max-w-md mx-auto">
                {[
                  'Complete facial harmony analysis',
                  'Personalized style & wardrobe guide',
                  'Grooming & skincare protocol',
                  'Color palette recommendations',
                  'Priority action plan',
                  '48-hour delivery guarantee',
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={handleGetStarted}
                isLoading={isCheckoutLoading}
                className="w-full max-w-md text-xl glow-effect"
              >
                Get Started Now <ArrowRight className="w-6 h-6" />
              </Button>

              <div className="mt-6 text-sm text-slate-400 font-mono">
                {'</>'} Secure checkout powered by Stripe {'</>'}
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0f1220] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold font-mono text-lg">AB</span>
              </div>
              <span className="text-slate-100 font-bold text-xl" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                The Aesthetic Blueprint
              </span>
            </div>

            <div className="flex items-center gap-8 text-slate-400 text-sm">
              <a href="mailto:ryanrezaei1@gmail.com" className="hover:text-blue-400 transition-colors">
                Contact
              </a>
              <span className="font-mono">© 2024 The Aesthetic Blueprint</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

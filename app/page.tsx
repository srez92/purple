'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Sparkles,
  Target,
  Zap,
  Shield,
  Clock,
  Star,
  TrendingUp,
  User,
  Award
} from 'lucide-react';
import { Navbar } from '@/src/components/Navbar';
import { Button } from '@/src/components/ui/Button';

export default function Home() {
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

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
    <div className="min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#0f1220] to-[#0a0e27] text-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDU5LDEzMCwyNDYsMC4wNSkiLz48L2c+PC9zdmc+')] opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-2 mb-8"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">Trusted by 500+ Men Worldwide</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Transform Your Look.
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Level Up Your Life.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Get a personalized aesthetic blueprint from expert consultants.
              Facial analysis, style guide, grooming protocol — everything you need to maximize your appearance.
            </motion.p>

            {/* Social Proof Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-8 mb-12"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-2 border-[#0a0e27] flex items-center justify-center text-xs font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-400">500+ transformations</p>
                </div>
              </div>

              <div className="h-8 w-px bg-slate-700" />

              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-200">48-Hour Delivery</p>
                  <p className="text-xs text-slate-400">Guaranteed</p>
                </div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={handleGetStarted}
                isLoading={isCheckoutLoading}
                className="text-lg px-10 py-6 shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40"
              >
                Get Your Blueprint Now <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Shield className="w-4 h-4 text-green-400" />
                <span>One-time payment of $99</span>
              </div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400"
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span>Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span>No Subscription</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span>100% Private</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* What You Get Section - Visual Cards */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Your Complete Transformation Blueprint
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Everything you need to maximize your aesthetic potential in one comprehensive package
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                color: 'blue',
                title: 'Facial Analysis',
                description: 'Complete breakdown of facial harmony, proportions, and symmetry using proven aesthetic principles',
                features: ['Facial thirds mapping', 'Golden ratio assessment', 'Symmetry evaluation']
              },
              {
                icon: Sparkles,
                color: 'cyan',
                title: 'Style Guide',
                description: 'Personalized wardrobe recommendations based on your body type, coloring, and lifestyle',
                features: ['Color palette analysis', 'Outfit combinations', 'Shopping recommendations']
              },
              {
                icon: Zap,
                color: 'purple',
                title: 'Grooming Protocol',
                description: 'Custom skincare and grooming routine tailored to your specific needs',
                features: ['Product recommendations', 'Daily routine', 'Hairstyle guidance']
              },
              {
                icon: TrendingUp,
                color: 'green',
                title: 'Priority Action Plan',
                description: 'Step-by-step roadmap ranked by impact to maximize your results',
                features: ['Quick wins', '30-day timeline', 'Progress tracking']
              },
              {
                icon: Award,
                color: 'yellow',
                title: 'Expert Consultation',
                description: 'Professional analysis from experienced aesthetic consultants',
                features: ['Detailed report', 'Photo examples', 'Personalized advice']
              },
              {
                icon: User,
                color: 'pink',
                title: 'Lifestyle Integration',
                description: 'Recommendations that fit your budget, schedule, and daily routine',
                features: ['Budget-friendly options', 'Time-efficient', 'Realistic goals']
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)' }}
                className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-blue-500/30 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-${item.color}-500/10 border border-${item.color}-500/20 flex items-center justify-center mb-4`}>
                  <item.icon className={`w-6 h-6 text-${item.color}-400`} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 mb-4">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Simple 3 Steps */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Simple Process, Powerful Results
            </h2>
            <p className="text-xl text-slate-400">
              Get your personalized blueprint in just 3 easy steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 opacity-20" />

            {[
              {
                step: '01',
                title: 'Submit Photos & Info',
                description: 'Upload 3 photos and complete a quick questionnaire about your goals and lifestyle.',
                icon: '📸'
              },
              {
                step: '02',
                title: 'Expert Analysis',
                description: 'Our team conducts a comprehensive evaluation of your features and creates your custom plan.',
                icon: '🔍'
              },
              {
                step: '03',
                title: 'Get Your Blueprint',
                description: 'Receive your detailed PDF blueprint with personalized recommendations within 48 hours.',
                icon: '📋'
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 text-center relative z-10">
                  <div className="text-6xl mb-4">{item.icon}</div>
                  <div className="inline-block bg-blue-500/10 text-blue-400 font-mono font-bold text-sm px-3 py-1 rounded-full mb-4">
                    STEP {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-slate-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Social Proof */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Real Transformations
            </h2>
            <p className="text-xl text-slate-400">
              Join hundreds of men who've leveled up their aesthetic
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Alex M.',
                age: 28,
                result: 'The facial analysis alone was worth $99. Learned so much about my features.',
                rating: 5
              },
              {
                name: 'Jordan T.',
                age: 32,
                result: 'Finally have a clear roadmap. Already implementing the grooming routine.',
                rating: 5
              },
              {
                name: 'Marcus K.',
                age: 25,
                result: 'Style recommendations were spot on. Getting way more attention now.',
                rating: 5
              },
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4 italic">&ldquo;{testimonial.result}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-slate-400">{testimonial.age} years old</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-12 text-center relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20" />

            <div className="relative z-10">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
                Ready to Transform?
              </h2>
              <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
                Get your personalized aesthetic blueprint and start your transformation today.
              </p>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 mb-8 inline-block">
                <div className="text-6xl font-bold text-white mb-2">$99</div>
                <div className="text-blue-50 mb-4">One-time payment • No subscription</div>
                <ul className="text-left space-y-2 mb-6">
                  {[
                    'Complete Facial Analysis',
                    'Personalized Style Guide',
                    'Grooming Protocol',
                    'Priority Action Plan',
                    '48-Hour Delivery',
                    'Lifetime Access',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-white">
                      <Check className="w-5 h-5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleGetStarted}
                  isLoading={isCheckoutLoading}
                  className="w-full bg-white text-blue-600 hover:bg-blue-50 text-lg py-6"
                >
                  Get Started Now <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <p className="text-blue-50 text-sm">
                🔒 Secure checkout powered by Stripe • 100% money-back guarantee
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AB</span>
              </div>
              <span className="text-slate-100 font-bold text-xl">
                The Aesthetic Blueprint
              </span>
            </div>

            <div className="flex items-center gap-8 text-slate-400 text-sm">
              <a href="mailto:ryanrezaei1@gmail.com" className="hover:text-blue-400 transition-colors">
                Contact
              </a>
              <span>© 2024 The Aesthetic Blueprint</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Mail, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';

function SuccessContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'there';
  const email = searchParams.get('email') || '';

  return (
    <div className="min-h-screen bg-[#0a0e27] text-slate-100 flex items-center justify-center px-4 py-12">
      <div className="grid-background" />

      <div className="relative z-10 max-w-3xl w-full">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
            <Check className="w-12 h-12 text-white" strokeWidth={3} />
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="text-center p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Blueprint Submitted!
            </h1>

            <p className="text-slate-400 text-lg mb-8">
              Thank you, <span className="text-blue-400 font-semibold">{name}</span>!
              Your submission has been received and is being processed.
            </p>

            {/* Submission Details */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8 text-left">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-400" />
                Submission Details
              </h2>

              <div className="space-y-3 text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-slate-400">Email</div>
                    <div>{email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-slate-400">Status</div>
                    <div>Payment confirmed • Form submitted</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-slate-400">Submission Date</div>
                    <div>{new Date().toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="bg-blue-950/30 border border-blue-800/30 rounded-xl p-6 mb-8 text-left">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                What Happens Next?
              </h2>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center font-mono font-bold text-sm">
                    1
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Analysis Begins</div>
                    <p className="text-slate-400 text-sm">
                      Our team will conduct a comprehensive evaluation of your facial features, proportions, and style compatibility.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center font-mono font-bold text-sm">
                    2
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Blueprint Creation</div>
                    <p className="text-slate-400 text-sm">
                      We'll create your personalized blueprint with detailed recommendations for grooming, style, and aesthetic improvements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-mono font-bold text-sm">
                    3
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Delivery (48 Hours)</div>
                    <p className="text-slate-400 text-sm">
                      You'll receive a comprehensive PDF blueprint via email within 48 hours with all your personalized recommendations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Confirmation */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 mb-8">
              <p className="text-slate-300 text-sm">
                A confirmation email has been sent to <span className="text-blue-400 font-mono">{email}</span>
              </p>
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <p className="text-slate-400 mb-2">Questions or concerns?</p>
              <a
                href="mailto:ryanrezaei1@gmail.com"
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                ryanrezaei1@gmail.com
              </a>
            </div>

            {/* Return Home Button */}
            <Link href="/">
              <Button variant="outline" size="lg" className="w-full md:w-auto">
                Return to Homepage <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>

            {/* Footer Note */}
            <p className="text-slate-500 text-sm mt-8 font-mono">
              {'</>'} The Aesthetic Blueprint © 2024 {'</>'}
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center">
        <div className="text-slate-400">Loading...</div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}

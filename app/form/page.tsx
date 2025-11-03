'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Upload, Check, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { UploadButton } from '@uploadthing/react';
import type { OurFileRouter } from '@/app/api/uploadthing/core';

function FormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [isVerifying, setIsVerifying] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    styleGoals: '',
    budgetRange: '',
    lifestyle: '',
    bodyType: '',
    concerns: '',
  });

  // Image upload state
  const [images, setImages] = useState({
    front: '',
    side: '',
    lifestyle: '',
  });

  // Verify Stripe session on mount
  useEffect(() => {
    const verifySession = async () => {
      if (!sessionId) {
        router.push('/');
        return;
      }

      try {
        const response = await fetch(`/api/verify-session?session_id=${sessionId}`);
        const data = await response.json();

        if (data.valid) {
          setIsValid(true);
          setFormData(prev => ({ ...prev, email: data.customerEmail }));
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error('Session verification failed:', error);
        router.push('/');
      } finally {
        setIsVerifying(false);
      }
    };

    verifySession();
  }, [sessionId, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate images
    if (!images.front || !images.side || !images.lifestyle) {
      setError('Please upload all 3 required photos');
      return;
    }

    // Validate form fields
    if (!formData.name || !formData.email || !formData.age || !formData.styleGoals || !formData.budgetRange || !formData.lifestyle) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          ...formData,
          frontImageUrl: images.front,
          sideImageUrl: images.side,
          lifestyleImageUrl: images.lifestyle,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(`/success?name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}`);
      } else {
        setError(data.error || 'Submission failed. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Verifying payment...</p>
        </div>
      </div>
    );
  }

  if (!isValid) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0a0e27] text-slate-100 py-12 px-4">
      <div className="grid-background" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold font-mono text-2xl">AB</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Submit Your Blueprint
          </h1>
          <p className="text-slate-400 text-lg font-mono">
            {'<'} Step 2 of 3: Complete your consultation form {'/>'}</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Uploads */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Photo Submission</h2>
            <p className="text-slate-400 mb-6">Upload 3 clear photos (max 10MB each). Required for accurate analysis.</p>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Front Photo */}
              <div>
                <label className="block text-sm font-semibold mb-3">Front View *</label>
                {images.front ? (
                  <div className="relative">
                    <img src={images.front} alt="Front view" className="w-full h-48 object-cover rounded-lg" />
                    <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                ) : (
                  <UploadButton<OurFileRouter, "imageUploader">
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => {
                      if (res && res[0]) {
                        setImages(prev => ({ ...prev, front: res[0].url }));
                      }
                    }}
                    onUploadError={(error: Error) => {
                      setError(`Upload failed: ${error.message}`);
                    }}
                    appearance={{
                      button: 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm w-full',
                      allowedContent: 'text-slate-400 text-xs'
                    }}
                  />
                )}
              </div>

              {/* Side Photo */}
              <div>
                <label className="block text-sm font-semibold mb-3">Side Profile *</label>
                {images.side ? (
                  <div className="relative">
                    <img src={images.side} alt="Side profile" className="w-full h-48 object-cover rounded-lg" />
                    <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                ) : (
                  <UploadButton<OurFileRouter, "imageUploader">
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => {
                      if (res && res[0]) {
                        setImages(prev => ({ ...prev, side: res[0].url }));
                      }
                    }}
                    onUploadError={(error: Error) => {
                      setError(`Upload failed: ${error.message}`);
                    }}
                    appearance={{
                      button: 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm w-full',
                      allowedContent: 'text-slate-400 text-xs'
                    }}
                  />
                )}
              </div>

              {/* Lifestyle Photo */}
              <div>
                <label className="block text-sm font-semibold mb-3">Casual/Lifestyle *</label>
                {images.lifestyle ? (
                  <div className="relative">
                    <img src={images.lifestyle} alt="Lifestyle" className="w-full h-48 object-cover rounded-lg" />
                    <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                ) : (
                  <UploadButton<OurFileRouter, "imageUploader">
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => {
                      if (res && res[0]) {
                        setImages(prev => ({ ...prev, lifestyle: res[0].url }));
                      }
                    }}
                    onUploadError={(error: Error) => {
                      setError(`Upload failed: ${error.message}`);
                    }}
                    appearance={{
                      button: 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm w-full',
                      allowedContent: 'text-slate-400 text-xs'
                    }}
                  />
                )}
              </div>
            </div>
          </Card>

          {/* Personal Information */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Age *</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  min="13"
                  max="120"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="25"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Budget Range *</label>
                <select
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select budget range</option>
                  <option value="Under $500">Under $500</option>
                  <option value="$500-$1000">$500-$1000</option>
                  <option value="$1000-$2500">$1000-$2500</option>
                  <option value="$2500+">$2500+</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">Body Type (Optional)</label>
                <select
                  name="bodyType"
                  value={formData.bodyType}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select body type</option>
                  <option value="Ectomorph">Ectomorph (Lean, difficult to gain weight)</option>
                  <option value="Mesomorph">Mesomorph (Athletic, muscular build)</option>
                  <option value="Endomorph">Endomorph (Larger frame, easier to gain weight)</option>
                  <option value="Unsure">Unsure</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Questionnaire */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Aesthetic Goals & Lifestyle</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Current Style Goals *</label>
                <p className="text-slate-400 text-sm mb-2">Describe your ideal aesthetic and what you want to achieve</p>
                <textarea
                  name="styleGoals"
                  value={formData.styleGoals}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="E.g., I want to look more professional for my corporate job while maintaining a modern edge. I'm interested in minimalist, well-fitted clothing that enhances my natural features..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Lifestyle *</label>
                <p className="text-slate-400 text-sm mb-2">Describe your work environment, social activities, daily routine</p>
                <textarea
                  name="lifestyle"
                  value={formData.lifestyle}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="E.g., I work in a business casual office, go to the gym 4x/week, attend networking events monthly, enjoy weekend brunches with friends..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Specific Concerns (Optional)</label>
                <p className="text-slate-400 text-sm mb-2">Facial features, skin concerns, style challenges, etc.</p>
                <textarea
                  name="concerns"
                  value={formData.concerns}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="E.g., I have asymmetrical eyebrows, acne-prone skin, struggle with finding clothes that fit my body type..."
                />
              </div>
            </div>
          </Card>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-lg p-4"
            >
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <p className="text-red-400">{error}</p>
            </motion.div>
          )}

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="px-12 py-6 text-xl glow-effect"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Blueprint'}
            </Button>

            <p className="text-slate-400 text-sm mt-4 font-mono">
              {'</>'} You'll receive your blueprint within 48 hours {'</>'}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function FormPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
      </div>
    }>
      <FormContent />
    </Suspense>
  );
}

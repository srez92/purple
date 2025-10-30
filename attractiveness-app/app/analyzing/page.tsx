'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Eye, Ruler, Droplet, Smile, Brain, Zap } from 'lucide-react';

const analysisSteps = [
  { icon: Brain, text: 'Loading facial recognition model...', duration: 1500 },
  { icon: Eye, text: 'Analyzing facial symmetry...', duration: 2000 },
  { icon: Ruler, text: 'Measuring facial proportions...', duration: 2000 },
  { icon: Droplet, text: 'Evaluating skin quality...', duration: 1800 },
  { icon: Smile, text: 'Assessing facial features...', duration: 2000 },
  { icon: Zap, text: 'Generating recommendations...', duration: 1500 }
];

export default function AnalyzingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate analysis progress
    const totalDuration = analysisSteps.reduce((sum, step) => sum + step.duration, 0);
    let elapsed = 0;

    const progressInterval = setInterval(() => {
      elapsed += 100;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      if (elapsed >= totalDuration) {
        clearInterval(progressInterval);
        // Navigate to results after analysis complete
        setTimeout(() => {
          router.push('/results');
        }, 500);
      }
    }, 100);

    return () => clearInterval(progressInterval);
  }, [router]);

  useEffect(() => {
    // Update current step based on progress
    let cumulativeDuration = 0;
    for (let i = 0; i < analysisSteps.length; i++) {
      cumulativeDuration += analysisSteps[i].duration;
      const stepProgress = (cumulativeDuration / analysisSteps.reduce((sum, s) => sum + s.duration, 0)) * 100;

      if (progress < stepProgress) {
        setCurrentStep(i);
        break;
      }
    }
  }, [progress]);

  const CurrentIcon = analysisSteps[currentStep]?.icon || Brain;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-700 to-blue-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <Sparkles className="w-10 h-10 text-white" />
          <span className="text-3xl font-bold text-white">
            AttractiveAI
          </span>
        </div>

        {/* Analysis Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          {/* Animated Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Outer pulse ring */}
              <div className="absolute inset-0 bg-white/30 rounded-full animate-ping"></div>
              {/* Main icon container */}
              <div className="relative w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center shadow-xl">
                <CurrentIcon className="w-12 h-12 text-white animate-pulse" />
              </div>
            </div>
          </div>

          {/* Status Text */}
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-4">
            Analyzing Your Features
          </h2>
          <p className="text-white/80 text-center mb-8 text-lg">
            {analysisSteps[currentStep]?.text}
          </p>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-white/60 text-sm">Processing...</span>
              <span className="text-white font-bold">{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Step Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {analysisSteps.map((step, index) => {
              const StepIcon = step.icon;
              const isComplete = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <div
                  key={index}
                  className={`
                    flex items-center gap-2 p-3 rounded-lg transition-all
                    ${isComplete ? 'bg-green-500/20 border border-green-400/30' : ''}
                    ${isCurrent ? 'bg-white/20 border border-white/30' : ''}
                    ${!isComplete && !isCurrent ? 'bg-white/5 border border-white/10' : ''}
                  `}
                >
                  <StepIcon className={`
                    w-5 h-5 flex-shrink-0
                    ${isComplete ? 'text-green-300' : ''}
                    ${isCurrent ? 'text-white' : ''}
                    ${!isComplete && !isCurrent ? 'text-white/40' : ''}
                  `} />
                  <span className={`
                    text-sm
                    ${isComplete ? 'text-green-200' : ''}
                    ${isCurrent ? 'text-white' : ''}
                    ${!isComplete && !isCurrent ? 'text-white/40' : ''}
                  `}>
                    {step.text.split('...')[0].replace('Loading ', '').replace('Analyzing ', '').replace('Measuring ', '').replace('Evaluating ', '').replace('Assessing ', '').replace('Generating ', '')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-white/60 text-center mt-8 text-sm">
          Using advanced AI and scientific beauty principles
        </p>
      </div>
    </div>
  );
}

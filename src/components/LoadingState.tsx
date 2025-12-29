'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const loadingSteps = [
  { icon: '🔍', text: 'Connecting to platforms...' },
  { icon: '📊', text: 'Fetching Instagram data...' },
  { icon: '📱', text: 'Analyzing Facebook page...' },
  { icon: '🎵', text: 'Processing TikTok metrics...' },
  { icon: '🧮', text: 'Calculating health scores...' },
  { icon: '🤖', text: 'Generating AI insights...' },
  { icon: '✨', text: 'Preparing your report...' },
];

export function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % loadingSteps.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center max-w-md px-4">
        {/* Animated Logo/Icon */}
        <motion.div
          className="mb-8 inline-flex"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-secondary p-1">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <svg
                className="w-10 h-10 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Analyzing Your Social Media
        </h2>
        <p className="text-gray-600 mb-8">
          This may take a few moments...
        </p>

        {/* Loading Steps */}
        <div className="space-y-3 mb-8">
          {loadingSteps.map((step, index) => (
            <motion.div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                index === currentStep
                  ? 'bg-primary-50 border border-primary-200'
                  : index < currentStep
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-gray-50 border border-gray-200'
              }`}
              initial={{ opacity: 0.5 }}
              animate={{
                opacity: index <= currentStep ? 1 : 0.5,
                scale: index === currentStep ? 1.02 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-xl">
                {index < currentStep ? '✅' : step.icon}
              </span>
              <span
                className={`text-sm ${
                  index === currentStep
                    ? 'text-primary font-medium'
                    : index < currentStep
                    ? 'text-green-700'
                    : 'text-gray-500'
                }`}
              >
                {step.text}
              </span>
              {index === currentStep && (
                <motion.div
                  className="ml-auto"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Step {currentStep + 1} of {loadingSteps.length}
        </p>
      </div>
    </div>
  );
}

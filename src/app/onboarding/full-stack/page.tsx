'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface OnboardingStep {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
  description: string;
}

export default function FullStackOnboardingPage() {
  const [steps, setSteps] = useState<OnboardingStep[]>([]);
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const onboardingSteps: OnboardingStep[] = [
      {
        id: 'document-upload',
        title: 'Document Verification',
        status: 'completed',
        description: 'Passport, educational certificates verified'
      },
      {
        id: 'skill-validation',
        title: 'Skill Assessment',
        status: 'completed', 
        description: 'Technical tests and validation completed'
      },
      {
        id: 'visa-processing',
        title: 'Visa Application',
        status: 'in-progress',
        description: 'Work visa and residency processing'
      },
      {
        id: 'interview-scheduling',
        title: 'Interview Schedule', 
        status: 'pending',
        description: 'Employer interviews coordination'
      },
      {
        id: 'relocation-planning',
        title: 'Relocation Planning',
        status: 'pending',
        description: 'Housing, transportation, settlement'
      }
    ];

    setSteps(onboardingSteps);

    // Simulate progress
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => router.push('/onboarding/final-eq'), 2000);
          return 100;
        }
        return prev + 10;
      });
    }, 400);

    return () => clearInterval(timer);
  }, [router]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✅';
      case 'in-progress': return '🔄';
      default: return '⏳';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Complete Onboarding Process</h1>
        <p className="text-gray-600 mb-8">Finalizing your professional mobility journey</p>

        {/* Progress Overview */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Onboarding Progress</h2>
              <p className="text-gray-600">Estimated completion: 2-3 weeks</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">{progress}%</div>
              <div className="text-sm text-gray-500">Overall Complete</div>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-green-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Onboarding Steps */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-6">Onboarding Steps</h3>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`border rounded-lg p-6 transition-all ${
                  step.status === 'in-progress' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-sm font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-lg font-semibold">{step.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(step.status)}`}>
                          {getStatusIcon(step.status)} {step.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completion Message */}
        {progress === 100 && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-semibold text-green-800 mb-2">Onboarding Complete!</h3>
            <p className="text-green-700">Proceeding to final employability quotient scoring...</p>
          </div>
        )}
      </div>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Gap {
  skill: string;
  currentLevel: number;
  requiredLevel: number;
  gap: number;
  priority: 'high' | 'medium' | 'low';
  improvementPlan: string[];
}

export default function GapAnalysisPage() {
  const [gaps, setGaps] = useState<Gap[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const analyzeGaps = async () => {
      // Simulate analysis time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const identifiedGaps: Gap[] = [
        {
          skill: 'Cloud Architecture',
          currentLevel: 45,
          requiredLevel: 80,
          gap: 35,
          priority: 'high',
          improvementPlan: [
            'Complete AWS Solutions Architect certification',
            'Build 2 cloud deployment projects',
            'Study microservices patterns'
          ]
        },
        {
          skill: 'DevOps Practices',
          currentLevel: 50,
          requiredLevel: 75,
          gap: 25,
          priority: 'high',
          improvementPlan: [
            'Learn Docker & Kubernetes fundamentals',
            'Implement CI/CD pipeline for personal projects',
            'Study infrastructure as code (Terraform)'
          ]
        },
        {
          skill: 'AI/ML Fundamentals',
          currentLevel: 30,
          requiredLevel: 60,
          gap: 30,
          priority: 'medium',
          improvementPlan: [
            'Complete Python for Data Science course',
            'Build basic prediction model',
            'Study ML deployment patterns'
          ]
        }
      ];

      setGaps(identifiedGaps);
      setIsAnalyzing(false);
      localStorage.setItem('gapAnalysis', JSON.stringify(identifiedGaps));
      
      // Auto-proceed after 4 seconds
      setTimeout(() => {
        router.push('/onboarding/full-stack');
      }, 4000);
    };

    analyzeGaps();
  }, [router]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Skill Gap Analysis</h1>
        <p className="text-gray-600 mb-8">Identifying areas for improvement to maximize your opportunities</p>

        {isAnalyzing ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">Analyzing Skill Gaps</h3>
            <p className="text-gray-600">Comparing your profile against market requirements...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Critical Gaps */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-red-600">
                🚨 Critical Gaps (Priority: High)
              </h3>
              <div className="space-y-4">
                {gaps.filter(gap => gap.priority === 'high').map((gap, index) => (
                  <div key={index} className="border border-red-200 rounded-lg p-4 bg-red-50">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-lg">{gap.skill}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(gap.priority)}`}>
                          {gap.priority.toUpperCase()} PRIORITY
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">-{gap.gap}%</div>
                        <div className="text-sm text-gray-500">
                          {gap.currentLevel}% → {gap.requiredLevel}% required
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Current Level</span>
                        <span>Required Level</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-red-500 h-3 rounded-full"
                          style={{ width: `${gap.currentLevel}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-2 text-sm">Improvement Plan:</h5>
                      <ul className="space-y-1">
                        {gap.improvementPlan.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start text-sm">
                            <span className="text-green-500 mr-2">✓</span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Auto-proceed notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <p className="text-blue-700">
                ✓ Gap analysis complete. Proceeding to full onboarding...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
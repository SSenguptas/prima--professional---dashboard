'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ScoreMetric {
  category: string;
  score: number;
  maxScore: number;
  description: string;
}

export default function ScoringPage() {
  const [overallScore, setOverallScore] = useState(0);
  const [metrics, setMetrics] = useState<ScoreMetric[]>([]);
  const [isCalculating, setIsCalculating] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const calculateScores = async () => {
      // Simulate progressive scoring calculation
      const newMetrics: ScoreMetric[] = [
        { category: 'Technical Skills', score: 0, maxScore: 100, description: 'Programming languages & frameworks' },
        { category: 'Experience', score: 0, maxScore: 100, description: 'Professional work history' },
        { category: 'Education', score: 0, maxScore: 100, description: 'Academic qualifications' },
        { category: 'Market Fit', score: 0, maxScore: 100, description: 'Industry demand alignment' }
      ];

      // Animate scores
      for (let i = 0; i <= 100; i += 2) {
        await new Promise(resolve => setTimeout(resolve, 30));
        setOverallScore(i);
        
        // Update individual metrics
        if (i % 25 === 0) {
          const metricIndex = Math.floor(i / 25);
          if (metricIndex < newMetrics.length) {
            newMetrics[metricIndex].score = [88, 82, 85, 78][metricIndex];
            setMetrics([...newMetrics]);
          }
        }
      }

      setIsCalculating(false);
      localStorage.setItem('scoringResults', JSON.stringify({ overallScore: 85, metrics: newMetrics }));
      
      // Auto-proceed after 3 seconds
      setTimeout(() => {
        router.push('/onboarding/gap-analysis');
      }, 3000);
    };

    calculateScores();
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Skills Assessment</h1>
        <p className="text-gray-600 mb-8">Calculating your employability score...</p>

        {/* Overall Score */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center mb-8">
          <h2 className="text-2xl font-bold mb-4">Your Employability Score</h2>
          <div className="relative inline-block">
            <div className="w-48 h-48 rounded-full border-8 border-blue-100 flex items-center justify-center">
              <span className="text-5xl font-bold text-blue-600">
                {overallScore}%
              </span>
            </div>
          </div>
          <p className="mt-4 text-lg text-gray-600">
            {overallScore >= 80 ? 'Excellent match!' : 
             overallScore >= 60 ? 'Strong potential' : 
             'Analyzing your profile...'}
          </p>
        </div>

        {/* Score Metrics */}
        {metrics.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-lg">{metric.category}</h3>
                  <span className="text-2xl font-bold text-gray-800">
                    {metric.score}%
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{metric.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${metric.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Auto-progress notice */}
        {!isCalculating && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <p className="text-blue-700">
              ✓ Scoring complete. Proceeding to gap analysis...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

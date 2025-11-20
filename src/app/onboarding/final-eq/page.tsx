'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface EQScore {
  category: string;
  score: number;
  weight: number;
  weightedScore: number;
  trend: 'up' | 'down' | 'stable';
}

export default function FinalEQPage() {
  const [eqScore, setEqScore] = useState(0);
  const [categoryScores, setCategoryScores] = useState<EQScore[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Animate final EQ score
    const scoreTimer = setInterval(() => {
      setEqScore(prev => {
        if (prev >= 92) {
          clearInterval(scoreTimer);
          setTimeout(() => setShowRecommendations(true), 1000);
          return 92;
        }
        return prev + 4;
      });
    }, 100);

    // Set category scores
    const categories: EQScore[] = [
      { category: 'Technical Skills', score: 88, weight: 30, weightedScore: 26.4, trend: 'up' },
      { category: 'Experience Depth', score: 82, weight: 25, weightedScore: 20.5, trend: 'stable' },
      { category: 'Market Alignment', score: 85, weight: 20, weightedScore: 17.0, trend: 'up' },
      { category: 'Documentation', score: 90, weight: 15, weightedScore: 13.5, trend: 'up' },
      { category: 'Destination Fit', score: 78, weight: 10, weightedScore: 7.8, trend: 'up' }
    ];
    setCategoryScores(categories);

    return () => clearInterval(scoreTimer);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      case 'stable': return '→';
      default: return '→';
    }
  };

  const exportProfile = () => {
    const profileData = {
      candidate: JSON.parse(localStorage.getItem('candidateData') || '{}'),
      finalEQ: eqScore,
      categoryScores: categoryScores,
      timestamp: new Date().toISOString(),
      recommendations: [
        'Consider AWS Professional certification to boost cloud architecture skills',
        'Build portfolio projects demonstrating full-stack capabilities', 
        'Network with professionals in target destination markets',
        'Complete advanced English certification for international roles'
      ]
    };
    
    // Create downloadable report
    const blob = new Blob([JSON.stringify(profileData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `professional-profile-${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Employability Quotient Analysis</h1>
          <p className="text-xl text-gray-600">Comprehensive assessment of your professional mobility potential</p>
        </div>

        {/* Final EQ Score */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Final Employability Quotient</h2>
          <div className="relative inline-block mb-4">
            <div className="w-64 h-64 rounded-full border-8 border-blue-100 flex items-center justify-center">
              <span className="text-6xl font-bold text-blue-600">
                {eqScore}%
              </span>
            </div>
            <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-blue-500 animate-spin"></div>
          </div>
          <p className="text-2xl font-semibold text-gray-800">
            {eqScore >= 90 ? 'EXCELLENT' : eqScore >= 80 ? 'STRONG' : 'GOOD'} PROFILE
          </p>
          <p className="text-gray-600 mt-2">Professional Mobility Readiness</p>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-semibold mb-6">Category Breakdown</h3>
          <div className="space-y-4">
            {categoryScores.map((category, index) => (
              <div key={index} className="border rounded-lg p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-lg font-semibold">{category.category}</h4>
                    <p className="text-gray-600 text-sm">Weight: {category.weight}%</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">{category.score}%</div>
                    <div className="text-sm text-gray-500">
                      {getTrendIcon(category.trend)} Contribution: {category.weightedScore.toFixed(1)}%
                    </div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${category.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        {showRecommendations && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h3 className="text-2xl font-semibold mb-6">Strategic Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded">
                <p className="text-gray-800">🎯 Focus on cloud architecture certification to increase score by 15%</p>
              </div>
              <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded">
                <p className="text-gray-800">💼 Build 1-2 portfolio projects demonstrating full-stack capabilities</p>
              </div>
              <div className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded">
                <p className="text-gray-800">🌍 Network with professionals in UAE and KSA markets</p>
              </div>
              <div className="border-l-4 border-orange-500 bg-orange-50 p-4 rounded">
                <p className="text-gray-800">📈 Complete advanced English certification for international roles</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={exportProfile}
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
          >
            📊 Export Profile Report
          </button>
          
          <button
            onClick={() => router.push('/onboarding/landing')}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            🔄 Start New Assessment
          </button>
        </div>

        {/* Completion Celebration */}
        {showRecommendations && (
          <div className="mt-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold mb-2">Professional Mobility Journey Complete!</h3>
            <p className="text-purple-100 text-lg">
              You've successfully completed all stages of the comprehensive assessment.
              Your profile is now ready for employer matching and international opportunities.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface CandidateData {
  name: string;
  email: string;
  country: string;
}

export default function ViewingPage() {
  const [candidate, setCandidate] = useState<CandidateData | null>(null);
  const [matches, setMatches] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    // Get candidate data from previous stage
    const data = localStorage.getItem('candidateData');
    if (data) {
      const candidateData = JSON.parse(data);
      setCandidate(candidateData);
      // Simulate API call for job matches
      fetchMatches(candidateData);
    } else {
      router.push('/onboarding/landing');
    }
  }, [router]);

  const fetchMatches = async (candidateData: CandidateData) => {
    // Simulate API response
    setTimeout(() => {
      setMatches([
        { title: 'Senior Software Engineer', location: 'Dubai', matchScore: 92 },
        { title: 'Tech Lead', location: 'Abu Dhabi', matchScore: 85 },
        { title: 'Full Stack Developer', location: 'Riyadh', matchScore: 78 }
      ]);
    }, 1000);
  };

  const proceedToResume = () => {
    router.push('/onboarding/resume-upload');
  };

  if (!candidate) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Welcome, {candidate.name}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {matches.map((job, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">{job.title}</h3>
            <p className="text-gray-600 mb-2">{job.location}</p>
            <div className="mt-4">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                {job.matchScore}% Match
              </span>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={proceedToResume}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Upload Resume & Continue
      </button>
    </div>
  );
}
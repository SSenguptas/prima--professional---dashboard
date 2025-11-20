'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ResumeUploadPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const router = useRouter();

  const handleUpload = async () => {
    setIsUploading(true);
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setUploadProgress(i);
    }
    
    localStorage.setItem('resumeUploaded', 'true');
    router.push('/onboarding/scoring');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-2">Upload Your Resume</h1>
      <p className="text-gray-600 mb-8">We'll analyze your skills and experience</p>
      
      <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-2xl mx-auto">
        <div className="text-6xl mb-4">📄</div>
        
        {!isUploading ? (
          <>
            <p className="text-xl mb-4">Drag & drop your resume here</p>
            <p className="text-gray-500 mb-6">Supports PDF, DOC, DOCX files</p>
            <button 
              onClick={handleUpload}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold"
            >
              Simulate Resume Upload
            </button>
          </>
        ) : (
          <>
            <p className="text-xl mb-4">Analyzing your resume...</p>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
              <div 
                className="bg-green-500 h-4 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-gray-600">{uploadProgress}% Complete</p>
          </>
        )}
      </div>
    </div>
  );
}
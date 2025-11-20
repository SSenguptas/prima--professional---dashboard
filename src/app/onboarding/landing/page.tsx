'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const [formData, setFormData] = useState({ name: '', email: '', country: '' });
  const [isValid, setIsValid] = useState(false);
  const router = useRouter();

  // Real-time validation
  const validateForm = (data: typeof formData) => {
    return data.name.length > 2 && 
           data.email.includes('@') && 
           data.country.length > 0;
  };

  const handleSubmit = () => {
    if (validateForm(formData)) {
      // Store data and progress to next stage
      localStorage.setItem('candidateData', JSON.stringify(formData));
      router.push('/onboarding/viewing');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Professional Mobility Program
        </h1>
        
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border border-gray-300 rounded-lg"
              onChange={(e) => {
                const newData = { ...formData, name: e.target.value };
                setFormData(newData);
                setIsValid(validateForm(newData));
              }}
            />
            
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border border-gray-300 rounded-lg"
              onChange={(e) => {
                const newData = { ...formData, email: e.target.value };
                setFormData(newData);
                setIsValid(validateForm(newData));
              }}
            />
            
            <select
              className="w-full p-3 border border-gray-300 rounded-lg"
              onChange={(e) => {
                const newData = { ...formData, country: e.target.value };
                setFormData(newData);
                setIsValid(validateForm(newData));
              }}
            >
              <option value="">Select Country</option>
              <option value="UAE">UAE</option>
              <option value="KSA">Saudi Arabia</option>
              <option value="Qatar">Qatar</option>
              <option value="Oman">Oman</option>
              <option value="Bahrain">Bahrain</option>
            </select>
            
            <button
              onClick={handleSubmit}
              disabled={!isValid}
              className={`w-full p-3 rounded-lg font-semibold ${
                isValid 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
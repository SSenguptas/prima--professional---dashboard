// src/app/recruiters/page.tsx
export default function RecruitersPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">
        Recruiter Console
      </h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">
          Welcome to the Professional Mobility Dashboard - Recruiter Console
        </p>
        <div className="mt-4 p-4 bg-blue-50 rounded">
          <h2 className="text-lg font-semibold mb-2">Next Steps:</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Step 1: Basic recruiter console ✓</li>
            <li>Step 2: Add sidebar navigation</li>
            <li>Step 3: Add candidate table</li>
            <li>Step 4: Add split view functionality</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
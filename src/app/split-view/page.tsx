export default function SplitViewPage() {
  const candidates = [
    { name: 'Sarah Rodriguez', role: 'Software Engineer', position: 'Senior Developer', status: 'Active', date: 'Today, 09:24 AM', email: 's.rodriguez@example.com', phone: '+1 (555) 123-4567', location: 'San Francisco, CA', experience: '5 years', skills: ['JavaScript', 'React', 'Node.js', 'Python'] },
    { name: 'Michael Johnson', role: 'Product Manager', position: 'Product Lead', status: 'Interview', date: 'Yesterday, 03:45 PM', email: 'm.johnson@example.com', phone: '+1 (555) 987-6543', location: 'New York, NY', experience: '7 years', skills: ['Product Strategy', 'UX Research', 'Agile', 'Roadmapping'] },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Interview': return 'bg-yellow-100 text-yellow-800';
      case 'Screening': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-800 text-white w-64 min-h-screen p-5 shadow-xl">
        <div className="flex items-center pb-5 mb-5 border-b border-white/10">
          <span className="text-2xl mr-3">👔</span>
          <h1 className="text-xl font-semibold">MobilityPro</h1>
        </div>
        <nav className="space-y-2">
          {['🏠 Dashboard', '👥 Candidates', '💼 Jobs', '📅 Calendar', '📊 Reports', '⚙️ Settings'].map((item) => (
            <div key={item} className="flex items-center px-3 py-3 rounded-lg hover:bg-white/10 cursor-pointer transition-all duration-200">
              <span className="text-lg mr-3">{item.split(' ')[0]}</span>
              <span className="font-medium">{item.split(' ').slice(1).join(' ')}</span>
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Split View Dashboard</h1>
          <div className="flex items-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-md">
              Add Candidate
            </button>
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
              JD
            </div>
          </div>
        </div>

        {/* Side-by-Side Container */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          
          {/* Left Panel - Professional View */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b border-gray-200 pb-4">
              👨‍💼 Professional View
            </h2>
            
            {/* Candidate Profile */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-800 font-bold text-2xl mx-auto mb-4">
                SR
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Sarah Rodriguez</h3>
              <p className="text-gray-600">Software Engineer</p>
              <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Active
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Email</span>
                <span className="font-medium">s.rodriguez@example.com</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Phone</span>
                <span className="font-medium">+1 (555) 123-4567</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Location</span>
                <span className="font-medium">San Francisco, CA</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Experience</span>
                <span className="font-medium">5 years</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold text-gray-800 mb-3">Skills</h4>
              <div className="flex flex-wrap gap-2">
                {candidates[0].skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Recruiter View */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b border-gray-200 pb-4">
              👥 Recruiter View
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left pb-4 text-gray-600 font-medium">Candidate</th>
                    <th className="text-left pb-4 text-gray-600 font-medium">Position</th>
                    <th className="text-left pb-4 text-gray-600 font-medium">Status</th>
                    <th className="text-left pb-4 text-gray-600 font-medium">Last Update</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.map((candidate, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-800 font-medium text-sm mr-3">
                            {candidate.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="font-medium text-gray-800">{candidate.name}</div>
                            <div className="text-sm text-gray-500">{candidate.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-gray-600">{candidate.position}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(candidate.status)}`}>
                          {candidate.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-500 text-sm">{candidate.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Success Banner */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 text-center shadow-lg mt-8">
          <h3 className="text-xl font-semibold mb-2">🎉 SIDE-BY-SIDE VIEW ACTIVATED!</h3>
          <p>Professional view (left) + Recruiter view (right) - Perfect for candidate reviews!</p>
        </div>
      </main>
    </div>
  );
}
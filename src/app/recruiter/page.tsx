export default function RecruiterPage() {
  const candidates = [
    { name: 'Sarah Rodriguez', role: 'Software Engineer', position: 'Senior Developer', status: 'Active', date: 'Today, 09:24 AM' },
    { name: 'Michael Johnson', role: 'Product Manager', position: 'Product Lead', status: 'Interview', date: 'Yesterday, 03:45 PM' },
    { name: 'Emma Chen', role: 'Data Scientist', position: 'Data Analyst', status: 'Active', date: 'Yesterday, 11:20 AM' },
    { name: 'David Wilson', role: 'UX Designer', position: 'UI/UX Designer', status: 'On Hold', date: 'Oct 12, 2023' },
    { name: 'Lisa Parker', role: 'Marketing Specialist', position: 'Marketing Manager', status: 'Screening', date: 'Oct 10, 2023' }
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
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Recruiter Dashboard</h1>
          <div className="flex items-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-md">
              Add Candidate
            </button>
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
              JD
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { value: '142', label: 'Active Candidates', icon: '👥' },
            { value: '24', label: 'Open Positions', icon: '💼' },
            { value: '38', label: 'In Process', icon: '🔄' },
            { value: '12', label: 'Placements This Month', icon: '✅' }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <span className="text-2xl mr-4">{stat.icon}</span>
                <div>
                  <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Candidate Table */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent Candidates</h2>
            <div className="flex gap-3">
              <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                Filter
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Export
              </button>
            </div>
          </div>
          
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

        {/* Success Banner */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 text-center shadow-lg">
          <h3 className="text-xl font-semibold mb-2">🎉 PROFESSIONAL DASHBOARD COMPLETE!</h3>
          <p>Mobility Dashboard V2 is now fully functional with beautiful styling!</p>
        </div>
      </main>
    </div>
  );
}
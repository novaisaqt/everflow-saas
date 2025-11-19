import React, { useState } from 'react';
import { Users, Briefcase, Calendar, Search, Plus, Mail, Phone, MapPin, DollarSign, Clock, CheckCircle, XCircle, Send, Star, Award, Zap, ThumbsUp, ThumbsDown, Target, AlertCircle, Download, Filter, TrendingUp } from 'lucide-react';

const RecruitmentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showScoringModal, setShowScoringModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const data = {
    stats: { totalCandidates: 247, openPositions: 12, hiredThisMonth: 8, avgTimeToHire: 18 },
    jobs: [
      { id: 1, title: 'Senior React Developer', department: 'Engineering', applicants: 45, salary: '$120k-150k', location: 'Remote' },
      { id: 2, title: 'Product Manager', department: 'Product', applicants: 38, salary: '$130k-160k', location: 'New York' },
      { id: 3, title: 'Sales Director', department: 'Sales', applicants: 29, salary: '$100k-140k', location: 'San Francisco' }
    ],
    candidates: [
      { id: 1, name: 'Sarah Johnson', job: 'Senior React Developer', stage: 'Interview', email: 'sarah.j@email.com', phone: '555-0101', rating: 4.5, aiMatch: 92 },
      { id: 2, name: 'Michael Chen', job: 'Product Manager', stage: 'Offer', email: 'mchen@email.com', phone: '555-0102', rating: 5, aiMatch: 95 },
      { id: 3, name: 'Emily Rodriguez', job: 'UX Designer', stage: 'Screening', email: 'emily.r@email.com', phone: '555-0103', rating: 4, aiMatch: 88 }
    ],
    pipeline: [
      { stage: 'Applied', count: 89 }, { stage: 'Screening', count: 34 }, { stage: 'Interview', count: 23 },
      { stage: 'Technical', count: 15 }, { stage: 'Offer', count: 8 }, { stage: 'Hired', count: 8 }
    ],
    analytics: {
      sources: [
        { source: 'LinkedIn', percentage: 36 }, { source: 'Indeed', percentage: 25 },
        { source: 'Referrals', percentage: 19 }, { source: 'Website', percentage: 13 }
      ],
      departments: [
        { dept: 'Engineering', timeToHire: 21, acceptRate: 85 },
        { dept: 'Sales', timeToHire: 16, acceptRate: 78 },
        { dept: 'Product', timeToHire: 19, acceptRate: 90 }
      ]
    }
  };

  const getStageColor = (stage) => {
    const colors = {
      'Applied': 'bg-blue-100 text-blue-800', 'Screening': 'bg-purple-100 text-purple-800',
      'Interview': 'bg-yellow-100 text-yellow-800', 'Technical': 'bg-orange-100 text-orange-800',
      'Offer': 'bg-green-100 text-green-800', 'Hired': 'bg-emerald-100 text-emerald-800'
    };
    return colors[stage] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold">Recruitment Dashboard</h1>
        </div>
      </div>

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-8">
            {['overview', 'candidates', 'jobs', 'analytics', 'communications'].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`py-4 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600'}`}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6 border">
                <Users className="w-8 h-8 text-blue-600 mb-2" />
                <p className="text-3xl font-bold">{data.stats.totalCandidates}</p>
                <p className="text-sm text-gray-600">Total Candidates</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 border">
                <Briefcase className="w-8 h-8 text-blue-600 mb-2" />
                <p className="text-3xl font-bold">{data.stats.openPositions}</p>
                <p className="text-sm text-gray-600">Open Positions</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 border">
                <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                <p className="text-3xl font-bold">{data.stats.hiredThisMonth}</p>
                <p className="text-sm text-gray-600">Hired This Month</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 border">
                <Clock className="w-8 h-8 text-purple-600 mb-2" />
                <p className="text-3xl font-bold">{data.stats.avgTimeToHire}</p>
                <p className="text-sm text-gray-600">Avg Days to Hire</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 border">
              <h3 className="text-lg font-bold mb-6">Pipeline</h3>
              <div className="flex items-end justify-between gap-4">
                {data.pipeline.map((s, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-blue-500 rounded-t-lg" style={{ height: `${(s.count/89)*200}px`, minHeight: '40px' }}>
                      <div className="text-white font-bold text-lg pt-2 text-center">{s.count}</div>
                    </div>
                    <p className="text-sm font-semibold mt-2">{s.stage}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6 border">
                <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-4 border-2 rounded-lg hover:border-blue-500 hover:bg-blue-50">
                    <Plus className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">New Job</p>
                  </button>
                  <button onClick={() => setShowEmailModal(true)} className="p-4 border-2 rounded-lg hover:border-blue-500 hover:bg-blue-50">
                    <Mail className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Send Email</p>
                  </button>
                  <button className="p-4 border-2 rounded-lg hover:border-blue-500 hover:bg-blue-50">
                    <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Schedule</p>
                  </button>
                  <button className="p-4 border-2 rounded-lg hover:border-blue-500 hover:bg-blue-50">
                    <Download className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Export</p>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border">
                <h3 className="text-lg font-bold mb-4">AI Insights</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
                    <Zap className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Top Match Alert</p>
                      <p className="text-xs text-blue-700">Michael Chen (95% match) ready for offer</p>
                    </div>
                  </div>
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <div>
                      <p className="text-sm font-medium text-yellow-900">Action Required</p>
                      <p className="text-xs text-yellow-700">3 candidates waiting response</p>
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex gap-3">
                    <Target className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-green-900">Pipeline Healthy</p>
                      <p className="text-xs text-green-700">On track for Q4 goals</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'candidates' && (
          <div className="space-y-6">
            <div className="flex justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type="text" placeholder="Search candidates..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
              </div>
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Filter className="w-5 h-5" />Filter
              </button>
            </div>

            <div className="grid gap-4">
              {data.candidates.map(c => (
                <div key={c.id} className="bg-white rounded-lg shadow p-6 border">
                  <div className="flex justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {c.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold">{c.name}</h3>
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-purple-100 rounded text-xs font-semibold text-purple-700">
                            <Zap className="w-3 h-3" />{c.aiMatch}%
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{c.job}</p>
                        <div className="flex gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />{c.email}
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />{c.phone}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStageColor(c.stage)}`}>{c.stage}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-sm ${i < c.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setSelectedCandidate(c); setShowScoringModal(true); }} className="p-2 border rounded-lg hover:bg-gray-50">
                        <Star className="w-5 h-5" />
                      </button>
                      <button onClick={() => { setSelectedCandidate(c); setShowEmailModal(true); }} className="p-2 border rounded-lg hover:bg-gray-50">
                        <Mail className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="space-y-6">
            <div className="flex justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type="text" placeholder="Search jobs..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
                <Plus className="w-5 h-5" />New Position
              </button>
            </div>

            <div className="bg-white rounded-lg shadow border overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Salary</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicants</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">{job.title}</td>
                      <td className="px-6 py-4 text-sm">{job.department}</td>
                      <td className="px-6 py-4 text-sm">{job.location}</td>
                      <td className="px-6 py-4 text-sm">{job.salary}</td>
                      <td className="px-6 py-4 font-semibold text-blue-600">{job.applicants}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Analytics & Insights</h2>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
                <p className="text-sm mb-1">Conversion Rate</p>
                <p className="text-3xl font-bold">32%</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow p-6 text-white">
                <p className="text-sm mb-1">Offer Accept</p>
                <p className="text-3xl font-bold">86%</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow p-6 text-white">
                <p className="text-sm mb-1">Quality Score</p>
                <p className="text-3xl font-bold">4.3/5</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow p-6 text-white">
                <p className="text-sm mb-1">Cost Per Hire</p>
                <p className="text-3xl font-bold">$3.2k</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6 border">
                <h3 className="text-lg font-bold mb-4">Candidate Sources</h3>
                {data.analytics.sources.map((s, i) => (
                  <div key={i} className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{s.source}</span>
                      <span className="text-sm font-semibold">{s.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${s.percentage}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-lg shadow p-6 border">
                <h3 className="text-lg font-bold mb-4">Department Metrics</h3>
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs text-gray-500">
                      <th className="pb-2">Department</th>
                      <th className="pb-2">Time to Hire</th>
                      <th className="pb-2">Accept Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.analytics.departments.map((d, i) => (
                      <tr key={i} className="border-t">
                        <td className="py-3 font-medium">{d.dept}</td>
                        <td className="py-3">{d.timeToHire} days</td>
                        <td className="py-3">{d.acceptRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'communications' && (
          <div className="bg-white rounded-lg shadow p-12 text-center border">
            <Mail className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Communications Hub</h3>
            <p className="text-gray-600">Email templates, auto-responders, and SMS integration available here.</p>
          </div>
        )}
      </div>

      {showEmailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b flex justify-between">
              <h3 className="text-xl font-bold">Send Email</h3>
              <button onClick={() => setShowEmailModal(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <input type="email" placeholder="To" className="w-full px-4 py-2 border rounded-lg" />
              <input type="text" placeholder="Subject" className="w-full px-4 py-2 border rounded-lg" />
              <textarea rows={8} placeholder="Message" className="w-full px-4 py-2 border rounded-lg"></textarea>
            </div>
            <div className="p-6 border-t flex gap-3">
              <button onClick={() => setShowEmailModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />Send
              </button>
            </div>
          </div>
        </div>
      )}

      {showScoringModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b flex justify-between">
              <h3 className="text-xl font-bold">Interview Scoring</h3>
              <button onClick={() => setShowScoringModal(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold">{selectedCandidate?.name}</h4>
                <p className="text-sm text-gray-600">{selectedCandidate?.job}</p>
              </div>
              {['Technical Skills', 'Communication', 'Problem Solving'].map((c, i) => (
                <div key={i}>
                  <label className="block text-sm font-medium mb-2">{c}</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(r => (
                      <button key={r} className="flex-1 py-2 border-2 rounded-lg hover:border-blue-500">{r}</button>
                    ))}
                  </div>
                </div>
              ))}
              <textarea rows={4} placeholder="Feedback notes..." className="w-full px-4 py-2 border rounded-lg"></textarea>
            </div>
            <div className="p-6 border-t flex gap-3">
              <button onClick={() => setShowScoringModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruitmentDashboard;
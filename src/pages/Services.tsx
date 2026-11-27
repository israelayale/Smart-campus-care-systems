import React, { useState } from 'react';
import { Wrench, ShieldAlert, GraduationCap, FileText, Search, Bell, PackageSearch, ArrowRight, CheckCircle2, Clock, Eye, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ServicesProps {
  openProblemModal: () => void;
  openComplaintModal: () => void;
  openClearanceModal: () => void;
  openDocumentModal: () => void;
  setCurrentPage: (page: string) => void;
}

export const Services: React.FC<ServicesProps> = ({
  openProblemModal,
  openComplaintModal,
  openClearanceModal,
  openDocumentModal,
  setCurrentPage
}) => {
  const { requests, announcements, lostFound, createLostFound } = useAuth();
  const [activeTab, setActiveTab] = useState<'all' | 'problems' | 'complaints' | 'clearance' | 'documents' | 'announcements' | 'lost_found'>('all');
  const [searchCode, setSearchCode] = useState('');
  const [trackedRequest, setTrackedRequest] = useState<any | null>(null);
  const [trackError, setTrackError] = useState('');
  const [lostFoundModalOpen, setLostFoundModalOpen] = useState(false);
  const [newLostItem, setNewLostItem] = useState({
    title: '',
    type: 'Lost' as 'Lost' | 'Found',
    category: 'Electronics',
    description: '',
    location: '',
    contactInfo: ''
  });

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    const found = requests.find(r => r.id.toLowerCase() === searchCode.trim().toLowerCase());
    if (found) {
      setTrackedRequest(found);
    } else {
      setTrackedRequest(null);
      setTrackError('No request found with this tracking ID. Please check and try again.');
    }
  };

  const handleLostFoundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createLostFound({
      ...newLostItem,
      status: 'Open',
      date: new Date().toISOString().substring(0, 10)
    });
    setLostFoundModalOpen(false);
    setNewLostItem({ title: '', type: 'Lost', category: 'Electronics', description: '', location: '', contactInfo: '' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Resolved':
      case 'Completed': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'In Progress':
      case 'Under Review':
      case 'Assigned': return 'bg-blue-100 text-[#155EEF] border-blue-200';
      case 'Rejected': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] pb-24">
      
      {/* Services Header */}
      <section className="bg-[#06245A] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1600" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Student Services Portal</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Explore comprehensive campus services, submit official requests, track status in real-time, and stay informed with announcements.
          </p>

          {/* Quick Tracking Search Bar in Header */}
          <form onSubmit={handleTrackSearch} className="max-w-xl mx-auto pt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Enter Tracking ID (e.g. CMP-2026-00125)..."
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFC928] shadow-xl"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-[#078B45] hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-xl transition-all"
            >
              Track
            </button>
          </form>
          {trackError && <p className="text-xs text-rose-300 font-bold">{trackError}</p>}
        </div>
      </section>

      {/* Tracked Request Result Modal / Card */}
      {trackedRequest && (
        <div className="max-w-4xl mx-auto px-4 -mt-6 relative z-30 mb-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#078B45] flex items-center justify-center font-bold font-mono">
                  ID
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#06245A]">Tracking Results: <span className="text-[#155EEF] font-mono">{trackedRequest.id}</span></h3>
                  <p className="text-xs text-slate-500">Submitted on {trackedRequest.createdAt} by {trackedRequest.userName}</p>
                </div>
              </div>
              <button
                onClick={() => setTrackedRequest(null)}
                className="text-xs font-bold text-slate-500 hover:text-slate-700 px-3 py-1 bg-slate-100 rounded-xl"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6">
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Request Type</p>
                <p className="text-sm font-bold text-slate-800 capitalize mt-1">{trackedRequest.type} ({trackedRequest.category || trackedRequest.clearanceType || trackedRequest.documentType})</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Current Status</p>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-extrabold border ${getStatusColor(trackedRequest.status)}`}>
                  {trackedRequest.status}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Assigned Office</p>
                <p className="text-sm font-bold text-slate-800 mt-1">{trackedRequest.assignedOffice || 'General Administration'}</p>
              </div>
            </div>

            {/* Visual Timeline */}
            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-bold uppercase text-slate-500 mb-4">Progress Timeline</p>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                  <p className="text-xs font-bold text-emerald-900">1. Submitted</p>
                  <p className="text-[10px] text-emerald-700">{trackedRequest.createdAt}</p>
                </div>
                <div className={`p-3 rounded-2xl text-center border ${['Under Review', 'Assigned', 'In Progress', 'Approved', 'Resolved', 'Completed'].includes(trackedRequest.status) ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                  <Clock className="w-5 h-5 mx-auto mb-1" />
                  <p className="text-xs font-bold">2. Under Review</p>
                </div>
                <div className={`p-3 rounded-2xl text-center border ${['In Progress', 'Assigned', 'Approved', 'Resolved', 'Completed'].includes(trackedRequest.status) ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                  <Wrench className="w-5 h-5 mx-auto mb-1" />
                  <p className="text-xs font-bold">3. In Progress</p>
                </div>
                <div className={`p-3 rounded-2xl text-center border ${['Approved', 'Resolved', 'Completed'].includes(trackedRequest.status) ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                  <CheckCircle2 className="w-5 h-5 mx-auto mb-1" />
                  <p className="text-xs font-bold">4. Resolved / Completed</p>
                </div>
              </div>
            </div>

            {trackedRequest.comments && trackedRequest.comments.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                <p className="text-xs font-bold uppercase text-slate-500">Staff Comments & Updates</p>
                {trackedRequest.comments.map((com: any) => (
                  <div key={com.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="flex justify-between font-bold text-slate-800 mb-1">
                      <span>{com.authorName} ({com.authorRole})</span>
                      <span className="text-slate-400">{com.timestamp}</span>
                    </div>
                    <p className="text-slate-600">{com.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'problems', label: 'Problem Reports' },
            { id: 'complaints', label: 'Complaints' },
            { id: 'clearance', label: 'Clearance' },
            { id: 'documents', label: 'Documents' },
            { id: 'announcements', label: 'Announcements' },
            { id: 'lost_found', label: 'Lost & Found' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#06245A] text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Service 1: Report Campus Problems */}
          {(activeTab === 'all' || activeTab === 'problems') && (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Report Campus Problems</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Report maintenance, electricity, plumbing, water supply, broken classroom projectors, or dormitory infrastructure issues.
                </p>
                <div className="space-y-2 text-xs font-semibold text-slate-600 mb-6">
                  <div className="flex items-center gap-2">✓ Shower & bathroom repairs</div>
                  <div className="flex items-center gap-2">✓ Electricity & Wi-Fi outages</div>
                  <div className="flex items-center gap-2">✓ Broken furniture & projectors</div>
                </div>
              </div>
              <button
                onClick={openProblemModal}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#078B45] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
              >
                Report a Problem <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Service 2: Submit a Complaint */}
          {(activeTab === 'all' || activeTab === 'complaints') && (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center mb-6">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Submit a Complaint</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Submit confidential student grievances concerning academic departments, registrar services, cafeteria, or dormitories.
                </p>
                <div className="space-y-2 text-xs font-semibold text-slate-600 mb-6">
                  <div className="flex items-center gap-2">✓ Academic & lecturer concerns</div>
                  <div className="flex items-center gap-2">✓ Confidential grievance protection</div>
                  <div className="flex items-center gap-2">✓ Direct Student Affairs review</div>
                </div>
              </div>
              <button
                onClick={openComplaintModal}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#155EEF] hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all"
              >
                Submit Complaint <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Service 3: Request Clearance */}
          {(activeTab === 'all' || activeTab === 'clearance') && (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-[#155EEF] flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Request Clearance</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Initiate graduation, semester transfer, or dorm checkout clearance across library, finance, housing, and department offices.
                </p>
                <div className="space-y-2 text-xs font-semibold text-slate-600 mb-6">
                  <div className="flex items-center gap-2">✓ Multi-office approval timeline</div>
                  <div className="flex items-center gap-2">✓ Instant status sign-off tracking</div>
                  <div className="flex items-center gap-2">✓ Official graduation sign-off</div>
                </div>
              </div>
              <button
                onClick={openClearanceModal}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#06245A] hover:bg-slate-800 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                Request Clearance <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Service 4: Request Documents */}
          {(activeTab === 'all' || activeTab === 'documents') && (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#078B45] flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Request Documents</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Order official academic transcripts, student confirmation letters, degree certificates, and recommendation letters.
                </p>
                <div className="space-y-2 text-xs font-semibold text-slate-600 mb-6">
                  <div className="flex items-center gap-2">✓ Official academic transcripts</div>
                  <div className="flex items-center gap-2">✓ Student confirmation letters</div>
                  <div className="flex items-center gap-2">✓ Digital verification & download</div>
                </div>
              </div>
              <button
                onClick={openDocumentModal}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#078B45] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
              >
                Request Document <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Service 5: Campus Announcements */}
          {(activeTab === 'all' || activeTab === 'announcements') && (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 flex items-center justify-center mb-6">
                  <Bell className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Campus Announcements</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Stay updated with official examination timetables, network maintenance notices, registration deadlines, and career events.
                </p>
                <div className="space-y-3 mb-6">
                  {announcements.slice(0, 2).map(a => (
                    <div key={a.id} className="p-3 rounded-2xl bg-slate-50 text-xs">
                      <span className="font-bold text-[#155EEF]">{a.category}:</span> {a.title}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById('announcements-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#06245A] font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                View All Notices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Service 6: Lost & Found */}
          {(activeTab === 'all' || activeTab === 'lost_found') && (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-700 flex items-center justify-center mb-6">
                  <PackageSearch className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Lost & Found Service</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Report misplaced valuables, electronics, or books, or check items turned in at campus security and department desks.
                </p>
                <div className="space-y-2 text-xs font-semibold text-slate-600 mb-6">
                  <div className="flex items-center gap-2">✓ Report lost student items</div>
                  <div className="flex items-center gap-2">✓ Browse found property posts</div>
                  <div className="flex items-center gap-2">✓ Secure campus security pickup</div>
                </div>
              </div>
              <button
                onClick={() => setLostFoundModalOpen(true)}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#06245A] hover:bg-slate-800 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                Report Lost / Found <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Announcements List Section */}
      <div id="announcements-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-2xl font-extrabold text-[#06245A]">All Campus Announcements</h3>
              <p className="text-xs text-slate-500">Official bulletins from university directorates and offices</p>
            </div>
            <span className="px-3 py-1 bg-blue-50 text-[#155EEF] rounded-xl text-xs font-bold">
              {announcements.length} Active Notices
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {announcements.map(ann => (
              <div key={ann.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-[#155EEF]/10 text-[#155EEF] uppercase">
                    {ann.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{ann.date}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900">{ann.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{ann.content}</p>
                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Author: {ann.author}</span>
                  {ann.isImportant && <span className="text-rose-600 font-bold">Priority Notice</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lost & Found Items List Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-2xl font-extrabold text-[#06245A]">Lost & Found Board</h3>
              <p className="text-xs text-slate-500">Items reported lost or found across campus buildings</p>
            </div>
            <button
              onClick={() => setLostFoundModalOpen(true)}
              className="px-4 py-2.5 bg-[#155EEF] text-white text-xs font-bold rounded-xl shadow-md"
            >
              + Post Item
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {lostFound.map(item => (
              <div key={item.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase ${
                    item.type === 'Lost' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {item.type}
                  </span>
                  <span className="text-xs font-bold text-slate-500">{item.date}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600">{item.description}</p>
                <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-200">
                  <p><span className="font-bold">Location:</span> {item.location}</p>
                  <p><span className="font-bold">Contact:</span> {item.contactInfo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lost & Found Modal */}
      {lostFoundModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#06245A] mb-4">Post Lost or Found Item</h3>
            <form onSubmit={handleLostFoundSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Status Type</label>
                <select
                  value={newLostItem.type}
                  onChange={(e) => setNewLostItem({ ...newLostItem, type: e.target.value as any })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium"
                >
                  <option>Lost</option>
                  <option>Found</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Item Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. iPhone 13 Black in Case"
                  value={newLostItem.title}
                  onChange={(e) => setNewLostItem({ ...newLostItem, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Main Library Floor 2"
                  value={newLostItem.location}
                  onChange={(e) => setNewLostItem({ ...newLostItem, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Contact Email / Office</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. student@campuscare.edu"
                  value={newLostItem.contactInfo}
                  onChange={(e) => setNewLostItem({ ...newLostItem, contactInfo: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Provide identifying marks or details..."
                  value={newLostItem.description}
                  onChange={(e) => setNewLostItem({ ...newLostItem, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setLostFoundModalOpen(false)}
                  className="w-1/2 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-[#155EEF] text-white font-bold rounded-xl text-sm shadow-md"
                >
                  Post Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { Shield, Users, FileText, CheckCircle2, Clock, Wrench, AlertCircle, Plus, Search, Eye, Send, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminDashboard: React.FC = () => {
  const { users, requests, announcements, updateRequestStatus, createAnnouncement, updateClearanceApproval } = useAuth();
  const [activeTab, setActiveTab] = useState<'requests' | 'users' | 'announcements' | 'statistics'>('requests');
  const [selectedReq, setSelectedReq] = useState<any | null>(null);
  const [statusUpdate, setStatusUpdate] = useState('In Progress');
  const [staffComment, setStaffComment] = useState('');
  const [assignedStaffName, setAssignedStaffName] = useState('Mark Miller');
  const [newAnnModal, setNewAnnModal] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<'Maintenance' | 'Exam' | 'Registration' | 'Deadline' | 'Event' | 'General'>('General');
  const [annContent, setAnnContent] = useState('');
  const [annImportant, setAnnImportant] = useState(false);

  const totalStudents = users.filter(u => u.role === 'student').length;
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(r => ['Submitted', 'Pending', 'Under Review', 'Assigned', 'In Progress'].includes(r.status)).length;
  const resolvedRequests = requests.filter(r => ['Approved', 'Resolved', 'Completed'].includes(r.status)).length;

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedReq) {
      updateRequestStatus(selectedReq.id, statusUpdate, assignedStaffName, staffComment);
      setSelectedReq(null);
      setStaffComment('');
    }
  };

  const handleAnnouncementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createAnnouncement({
      title: annTitle,
      category: annCategory,
      content: annContent,
      isImportant: annImportant
    });
    setNewAnnModal(false);
    setAnnTitle('');
    setAnnContent('');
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
      
      {/* Admin Header */}
      <section className="bg-[#06245A] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-[#155EEF] flex items-center justify-center text-white shadow-xl">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-purple-500 text-white uppercase tracking-wider mb-1">
                System Administration
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">Admin Control Center</h1>
              <p className="text-xs text-slate-300 mt-0.5">Manage students, review all campus requests, assign staff, and publish announcements.</p>
            </div>
          </div>
          <button
            onClick={() => setNewAnnModal(true)}
            className="px-5 py-3 bg-[#078B45] hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Post New Announcement
          </button>
        </div>
      </section>

      {/* Admin Stats Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
            <p className="text-xs font-bold uppercase text-slate-400">Total Students</p>
            <h3 className="text-3xl font-extrabold text-[#06245A] mt-1">{totalStudents}</h3>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
            <p className="text-xs font-bold uppercase text-slate-400">Total Requests</p>
            <h3 className="text-3xl font-extrabold text-[#155EEF] mt-1">{totalRequests}</h3>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
            <p className="text-xs font-bold uppercase text-slate-400">Pending Review</p>
            <h3 className="text-3xl font-extrabold text-amber-600 mt-1">{pendingRequests}</h3>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
            <p className="text-xs font-bold uppercase text-slate-400">Resolved</p>
            <h3 className="text-3xl font-extrabold text-[#078B45] mt-1">{resolvedRequests}</h3>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'requests', label: 'All Student Requests' },
            { id: 'users', label: 'Student Accounts & Staff' },
            { id: 'announcements', label: 'Announcements Manager' },
            { id: 'statistics', label: 'System Analytics' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#06245A] text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tab 1: Requests Management */}
      {activeTab === 'requests' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <h3 className="text-xl font-extrabold text-[#06245A]">All Campus Service Requests & Complaints</h3>
              <span className="text-xs font-bold text-slate-500">{requests.length} Total Records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="pb-3 px-4">ID</th>
                    <th className="pb-3 px-4">Student</th>
                    <th className="pb-3 px-4">Type & Subject</th>
                    <th className="pb-3 px-4">Office</th>
                    <th className="pb-3 px-4">Status</th>
                    <th className="pb-3 px-4 text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {requests.map(req => (
                    <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-[#155EEF]">{req.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-900">{req.userName}</div>
                        <div className="text-xs text-slate-500">{req.studentId} • {req.department}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-800 capitalize">{req.type}: {(req as any).title || (req as any).subject || (req as any).category || (req as any).clearanceType || (req as any).documentType}</div>
                        <div className="text-xs text-slate-500 truncate max-w-xs">{(req as any).description || (req as any).reason}</div>
                      </td>
                      <td className="py-4 px-4 text-xs font-medium text-slate-700">{req.assignedOffice || 'General Admin'}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold border ${getStatusColor(req.status)}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => { setSelectedReq(req); setStatusUpdate(req.status); }}
                          className="px-3.5 py-1.5 rounded-xl bg-[#06245A] hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                        >
                          <Eye className="w-3.5 h-3.5" /> Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Tab 2: Users Management */}
      {activeTab === 'users' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
            <h3 className="text-xl font-extrabold text-[#06245A] mb-6 pb-4 border-b border-slate-100">Registered Students & Staff Accounts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {users.map(u => (
                <div key={u.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex items-center gap-4">
                  <img src={u.avatar} alt="" className="w-12 h-12 rounded-full object-cover border" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 truncate">{u.name}</h4>
                    <p className="text-xs text-slate-500 truncate">{u.email}</p>
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-100 text-[#155EEF]">
                      {u.role.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tab 3: Announcements Manager */}
      {activeTab === 'announcements' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
              <h3 className="text-xl font-extrabold text-[#06245A]">Announcements Management</h3>
              <button
                onClick={() => setNewAnnModal(true)}
                className="px-4 py-2 bg-[#078B45] text-white text-xs font-bold rounded-xl"
              >
                + Post New Notice
              </button>
            </div>
            <div className="space-y-4">
              {announcements.map(ann => (
                <div key={ann.id} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-[#155EEF] uppercase">{ann.category}</span>
                      <span className="text-xs text-slate-400">{ann.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base">{ann.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{ann.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tab 4: System Analytics */}
      {activeTab === 'statistics' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
            <h3 className="text-xl font-extrabold text-[#06245A]">CampusCare System Performance & Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <h4 className="text-3xl font-extrabold text-emerald-700">99.4%</h4>
                <p className="text-xs font-bold text-emerald-900 uppercase mt-1">Resolution Success Rate</p>
              </div>
              <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 text-center">
                <h4 className="text-3xl font-extrabold text-[#155EEF]">18.4 hrs</h4>
                <p className="text-xs font-bold text-blue-900 uppercase mt-1">Average Turnaround Time</p>
              </div>
              <div className="p-6 rounded-2xl bg-purple-50 border border-purple-200 text-center">
                <h4 className="text-3xl font-extrabold text-purple-700">100%</h4>
                <p className="text-xs font-bold text-purple-900 uppercase mt-1">Student Data Encryption</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Admin Request Management Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-4 border-b pb-4">
              <div>
                <span className="font-mono font-bold text-sm text-[#155EEF]">{selectedReq.id}</span>
                <h3 className="text-lg font-bold text-[#06245A]">Manage Request</h3>
              </div>
              <button onClick={() => setSelectedReq(null)} className="p-2 hover:bg-slate-100 rounded-full">✕</button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Student</p>
                <p className="font-bold text-slate-900">{selectedReq.userName} ({selectedReq.studentId}) - {selectedReq.department}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Request Details</p>
                <p className="text-slate-700 font-semibold">{selectedReq.title || selectedReq.category || selectedReq.clearanceType || selectedReq.documentType}</p>
                <p className="text-xs text-slate-500 mt-1 bg-slate-50 p-3 rounded-xl">{selectedReq.description || selectedReq.reason}</p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Update Status</label>
                <select
                  value={statusUpdate}
                  onChange={(e) => setStatusUpdate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold"
                >
                  <option>Submitted</option>
                  <option>Under Review</option>
                  <option>Assigned</option>
                  <option>In Progress</option>
                  <option>Approved</option>
                  <option>Resolved</option>
                  <option>Completed</option>
                  <option>Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Assign Staff Member</label>
                <input
                  type="text"
                  value={assignedStaffName}
                  onChange={(e) => setAssignedStaffName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Add Staff Comment / Update</label>
                <textarea
                  rows={3}
                  placeholder="Enter notes or explanation for student..."
                  value={staffComment}
                  onChange={(e) => setStaffComment(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 font-medium"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedReq(null)}
                  className="w-1/2 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-[#06245A] text-white font-bold rounded-xl shadow-md"
                >
                  Save Updates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Post Announcement Modal */}
      {newAnnModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#06245A] mb-4">Post Campus Announcement</h3>
            <form onSubmit={handleAnnouncementSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Library extended hours during exams"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 font-medium text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Category</label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as any)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 font-medium text-sm"
                >
                  <option>Maintenance</option>
                  <option>Exam</option>
                  <option>Registration</option>
                  <option>Deadline</option>
                  <option>Event</option>
                  <option>General</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Content</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Announcement details..."
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 font-medium text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="imp"
                  checked={annImportant}
                  onChange={(e) => setAnnImportant(e.target.checked)}
                  className="w-4 h-4 text-[#155EEF] rounded"
                />
                <label htmlFor="imp" className="text-xs font-bold text-slate-700">Mark as Important Priority Notice</label>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewAnnModal(false)}
                  className="w-1/2 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-[#078B45] text-white font-bold rounded-xl text-sm shadow-md"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { Wrench, ShieldAlert, GraduationCap, FileText, CheckCircle2, Clock, Plus, ArrowRight, Eye, User, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SupportRequest } from '../types';

interface StudentDashboardProps {
  openProblemModal: () => void;
  openComplaintModal: () => void;
  openClearanceModal: () => void;
  openDocumentModal: () => void;
  setCurrentPage: (page: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  openProblemModal,
  openComplaintModal,
  openClearanceModal,
  openDocumentModal,
  setCurrentPage
}) => {
  const { currentUser, requests, announcements } = useAuth();
  const [selectedRequest, setSelectedRequest] = useState<SupportRequest | null>(null);

  // Filter requests for current student
  const studentRequests = requests.filter(r => r.userId === currentUser?.id || r.studentId === currentUser?.studentId);
  const totalCount = studentRequests.length;
  const pendingCount = studentRequests.filter(r => ['Submitted', 'Pending', 'Under Review', 'Assigned', 'In Progress'].includes(r.status)).length;
  const resolvedCount = studentRequests.filter(r => ['Approved', 'Resolved', 'Completed'].includes(r.status)).length;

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
      
      {/* Dashboard Banner */}
      <section className="bg-[#06245A] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"}
              alt=""
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-xl"
            />
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-[#078B45] text-white uppercase tracking-wider mb-1">
                Student Portal
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome back, {currentUser?.name || 'Alex'}!</h1>
              <p className="text-xs text-slate-300 mt-0.5">
                Student ID: <span className="font-mono text-white font-bold">{currentUser?.studentId || 'STU-2026-0042'}</span> • {currentUser?.department || 'Computer Science'} ({currentUser?.yearOfStudy || '3rd Year'})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-5 py-3 bg-[#155EEF] hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">Total Requests</p>
              <h3 className="text-3xl font-extrabold text-[#06245A] mt-1">{totalCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#155EEF] flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">Pending / In Progress</p>
              <h3 className="text-3xl font-extrabold text-amber-600 mt-1">{pendingCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">Resolved / Completed</p>
              <h3 className="text-3xl font-extrabold text-[#078B45] mt-1">{resolvedCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#078B45] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Buttons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
          <h3 className="text-lg font-bold text-[#06245A] mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button
              onClick={openProblemModal}
              className="p-5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-left transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
                <Wrench className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-amber-900">Report Problem</h4>
              <p className="text-[11px] text-amber-700 mt-0.5">Maintenance & facilities</p>
            </button>

            <button
              onClick={openComplaintModal}
              className="p-5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-left transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-rose-900">Submit Complaint</h4>
              <p className="text-[11px] text-rose-700 mt-0.5">Confidential grievance</p>
            </button>

            <button
              onClick={openClearanceModal}
              className="p-5 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-left transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#155EEF] text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-blue-900">Request Clearance</h4>
              <p className="text-[11px] text-blue-700 mt-0.5">Multi-office approval</p>
            </button>

            <button
              onClick={openDocumentModal}
              className="p-5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-left transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#078B45] text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-emerald-900">Request Document</h4>
              <p className="text-[11px] text-emerald-700 mt-0.5">Transcripts & letters</p>
            </button>
          </div>
        </div>
      </section>

      {/* My Requests Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-extrabold text-[#06245A]">My Service Requests</h3>
              <p className="text-xs text-slate-500">Track all your submitted problem reports, complaints, clearance, and documents</p>
            </div>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold">
              {studentRequests.length} Total
            </span>
          </div>

          {studentRequests.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-800">No requests submitted yet</h4>
              <p className="text-xs text-slate-500">Use the quick action buttons above to submit your first request.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="pb-3 px-4">Tracking ID</th>
                    <th className="pb-3 px-4">Type & Title</th>
                    <th className="pb-3 px-4">Submitted Date</th>
                    <th className="pb-3 px-4">Assigned Office</th>
                    <th className="pb-3 px-4">Status</th>
                    <th className="pb-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {studentRequests.map(req => (
                    <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-[#155EEF]">{req.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-900 capitalize">{req.type}: {(req as any).title || (req as any).subject || (req as any).category || (req as any).clearanceType || (req as any).documentType}</div>
                        <div className="text-xs text-slate-500 truncate max-w-xs">{(req as any).description || (req as any).reason}</div>
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-600">{req.createdAt}</td>
                      <td className="py-4 px-4 text-xs font-medium text-slate-700">{req.assignedOffice || 'General Admin'}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold border ${getStatusColor(req.status)}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => setSelectedRequest(req)}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" /> Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Request Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <span className="font-mono font-bold text-sm text-[#155EEF]">{selectedRequest.id}</span>
                <h3 className="text-xl font-extrabold text-[#06245A] capitalize">{selectedRequest.type} Details</h3>
              </div>
              <button onClick={() => setSelectedRequest(null)} className="p-2 rounded-full hover:bg-slate-100 text-slate-400">
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-400">Status</span>
                  <p><span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(selectedRequest.status)}`}>{selectedRequest.status}</span></p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-slate-400">Assigned Office</span>
                  <p className="font-bold text-slate-800 mt-1">{selectedRequest.assignedOffice || 'General Administration'}</p>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Title / Category</span>
                <p className="font-bold text-slate-900">{(selectedRequest as any).title || (selectedRequest as any).subject || (selectedRequest as any).category || (selectedRequest as any).clearanceType || (selectedRequest as any).documentType}</p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Description / Reason</span>
                <p className="text-slate-600 bg-slate-50 p-3 rounded-xl">{(selectedRequest as any).description || (selectedRequest as any).reason}</p>
              </div>

              {selectedRequest.type === 'clearance' && selectedRequest.approvals && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Office Clearance Approvals</span>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedRequest.approvals.map((app: any, idx: number) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                        <div className="font-bold text-slate-900">{app.officeName}</div>
                        <div className={`mt-1 font-bold ${app.status === 'Approved' ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {app.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedRequest.comments && selectedRequest.comments.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Staff Comments</span>
                  {selectedRequest.comments.map((com: any) => (
                    <div key={com.id} className="p-3 rounded-xl bg-blue-50/50 border border-blue-100 text-xs">
                      <div className="font-bold text-slate-900">{com.authorName} ({com.authorRole})</div>
                      <p className="text-slate-600 mt-1">{com.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedRequest(null)}
              className="w-full mt-6 py-3 bg-[#06245A] text-white font-bold rounded-xl text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

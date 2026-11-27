import React, { useState } from 'react';
import { Wrench, CheckCircle2, Clock, UserCheck, Eye, Send, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const StaffDashboard: React.FC = () => {
  const { currentUser, requests, updateRequestStatus, updateClearanceApproval } = useAuth();
  const [selectedReq, setSelectedReq] = useState<any | null>(null);
  const [statusUpdate, setStatusUpdate] = useState('In Progress');
  const [staffComment, setStaffComment] = useState('');
  const [clearanceStatus, setClearanceStatus] = useState<'Approved' | 'Rejected'>('Approved');
  const [clearanceComment, setClearanceComment] = useState('Cleared successfully.');

  const roleNameMap: Record<string, string> = {
    maintenance_staff: 'Campus Facilities & Maintenance',
    library_officer: 'University Library',
    finance_officer: 'Bursar & Finance Office',
    dormitory_officer: 'Student Housing & Dormitories',
    department_officer: 'Department Office',
    student_affairs: 'Student Affairs'
  };

  const assignedOfficeName = roleNameMap[currentUser?.role || ''] || 'Campus Facilities & Maintenance';
  
  // Filter requests assigned to this office or clearance requests
  const officeRequests = requests.filter(r => 
    r.assignedOffice === assignedOfficeName || 
    r.type === 'clearance' || 
    r.assignedOffice === 'General Administration'
  );

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedReq) {
      if (selectedReq.type === 'clearance') {
        const officeKeyMap: Record<string, string> = {
          library_officer: 'library',
          dormitory_officer: 'dorm',
          finance_officer: 'finance',
          department_officer: 'department'
        };
        const officeKey = officeKeyMap[currentUser?.role || ''] || 'library';
        updateClearanceApproval(selectedReq.id, officeKey, clearanceStatus, clearanceComment);
      } else {
        updateRequestStatus(selectedReq.id, statusUpdate, currentUser?.name, staffComment);
      }
      setSelectedReq(null);
      setStaffComment('');
    }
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
      
      {/* Staff Banner */}
      <section className="bg-[#06245A] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={currentUser?.avatar} alt="" className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-xl" />
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-[#078B45] text-white uppercase tracking-wider mb-1">
                {currentUser?.role?.replace('_', ' ').toUpperCase()} PORTAL
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome, {currentUser?.name}</h1>
              <p className="text-xs text-slate-300 mt-0.5">Office: <span className="text-white font-bold">{assignedOfficeName}</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Requests Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
            <h3 className="text-xl font-extrabold text-[#06245A]">Assigned Student Requests & Clearance</h3>
            <span className="text-xs font-bold text-slate-500">{officeRequests.length} Records</span>
          </div>

          {officeRequests.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <FileText className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p className="text-sm font-bold">No requests currently assigned to your office.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="pb-3 px-4">ID</th>
                    <th className="pb-3 px-4">Student</th>
                    <th className="pb-3 px-4">Type & Details</th>
                    <th className="pb-3 px-4">Date</th>
                    <th className="pb-3 px-4">Status</th>
                    <th className="pb-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {officeRequests.map(req => (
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
                      <td className="py-4 px-4 text-xs text-slate-600">{req.createdAt}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold border ${getStatusColor(req.status)}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => { setSelectedReq(req); setStatusUpdate(req.status); }}
                          className="px-3.5 py-1.5 rounded-xl bg-[#078B45] hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                        >
                          <Eye className="w-3.5 h-3.5" /> Review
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

      {/* Staff Review Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4 border-b pb-4">
              <div>
                <span className="font-mono font-bold text-sm text-[#155EEF]">{selectedReq.id}</span>
                <h3 className="text-lg font-bold text-[#06245A]">Review & Update Request</h3>
              </div>
              <button onClick={() => setSelectedReq(null)} className="p-2 hover:bg-slate-100 rounded-full">✕</button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Student</p>
                <p className="font-bold text-slate-900">{selectedReq.userName} ({selectedReq.studentId})</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Details</p>
                <p className="text-slate-700 font-semibold">{selectedReq.title || selectedReq.category || selectedReq.clearanceType || selectedReq.documentType}</p>
                <p className="text-xs text-slate-500 mt-1 bg-slate-50 p-3 rounded-xl">{selectedReq.description || selectedReq.reason}</p>
              </div>

              {selectedReq.type === 'clearance' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Clearance Sign-off</label>
                    <select
                      value={clearanceStatus}
                      onChange={(e) => setClearanceStatus(e.target.value as any)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold"
                    >
                      <option value="Approved">Approve Clearance</option>
                      <option value="Rejected">Reject Clearance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Office Comments</label>
                    <input
                      type="text"
                      value={clearanceComment}
                      onChange={(e) => setClearanceComment(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Update Status</label>
                    <select
                      value={statusUpdate}
                      onChange={(e) => setStatusUpdate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold"
                    >
                      <option>Under Review</option>
                      <option>Assigned</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                      <option>Completed</option>
                      <option>Rejected</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Staff Note / Comment</label>
                    <textarea
                      rows={3}
                      placeholder="Add update notes for the student..."
                      value={staffComment}
                      onChange={(e) => setStaffComment(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200"
                    />
                  </div>
                </>
              )}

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
                  className="w-1/2 py-3 bg-[#078B45] text-white font-bold rounded-xl shadow-md"
                >
                  Confirm Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { X, AlertCircle, Send, CheckCircle2, FileText, Wrench, ShieldAlert, GraduationCap, Building } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessMessage: (msg: string) => void;
}

export const ProblemReportModal: React.FC<ModalProps> = ({ isOpen, onClose, onSuccessMessage }) => {
  const { createRequest, currentUser } = useAuth();
  const [formData, setFormData] = useState({
    type: 'problem' as const,
    category: 'Electricity problems',
    title: '',
    description: '',
    location: 'Science Building',
    building: 'Science Block B',
    roomNumber: 'Room 204',
    priority: 'Medium' as const
  });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = createRequest({
      ...formData,
      userName: currentUser?.name || 'Alex Johnson',
      studentId: currentUser?.studentId || 'STU-2026-0042',
      department: currentUser?.department || 'Computer Science'
    });
    setSubmittedId(id);
    onSuccessMessage(`Problem report submitted successfully! Tracking ID: ${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 my-8">
        <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#06245A]">Report Campus Problem</h3>
              <p className="text-xs text-slate-500">Maintenance, facility, or infrastructure issue</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedId ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#06245A]">Report Submitted Successfully!</h4>
            <p className="text-sm text-slate-600">
              Your unique tracking reference is <span className="font-mono font-bold text-[#155EEF]">{submittedId}</span>. Facilities team has been notified.
            </p>
            <button
              onClick={() => { setSubmittedId(null); onClose(); }}
              className="mt-4 px-6 py-3 bg-[#06245A] text-white font-bold rounded-xl text-sm shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Problem Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
              >
                <option>Electricity problems</option>
                <option>Water supply problems</option>
                <option>Bathroom / Shower not working</option>
                <option>Broken classroom projector</option>
                <option>Broken chairs or desks</option>
                <option>Dormitory maintenance</option>
                <option>Internet / Wi-Fi problems</option>
                <option>Cleaning problems</option>
                <option>Other campus infrastructure issues</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Problem Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Projector bulb burned out in lecture hall 3"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Building / Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Science Block A"
                  value={formData.building}
                  onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Room / Area Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Room 302"
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Priority Level</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Detailed Description</label>
              <textarea
                rows={3}
                required
                placeholder="Describe the issue clearly so maintenance can resolve it quickly..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold bg-[#078B45] hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const ComplaintModal: React.FC<ModalProps> = ({ isOpen, onClose, onSuccessMessage }) => {
  const { createRequest, currentUser } = useAuth();
  const [formData, setFormData] = useState({
    type: 'complaint' as const,
    category: 'Academic problems',
    subject: '',
    description: '',
    relatedOffice: 'Registrar Office',
    isConfidential: true
  });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = createRequest({
      ...formData,
      userName: currentUser?.name || 'Alex Johnson',
      studentId: currentUser?.studentId || 'STU-2026-0042',
      department: currentUser?.department || 'Computer Science'
    });
    setSubmittedId(id);
    onSuccessMessage(`Complaint submitted successfully! Tracking ID: ${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 my-8">
        <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#06245A]">Submit a Complaint</h3>
              <p className="text-xs text-slate-500">Secure & confidential student grievance handling</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedId ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#06245A]">Complaint Registered Securely</h4>
            <p className="text-sm text-slate-600">
              Your tracking ID is <span className="font-mono font-bold text-[#155EEF]">{submittedId}</span>. Handled with strict privacy.
            </p>
            <button
              onClick={() => { setSubmittedId(null); onClose(); }}
              className="mt-4 px-6 py-3 bg-[#06245A] text-white font-bold rounded-xl text-sm shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Complaint Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
              >
                <option>Academic problems</option>
                <option>Lecturer-related concerns</option>
                <option>Department services</option>
                <option>Registrar services</option>
                <option>Dormitory services</option>
                <option>Cafeteria services</option>
                <option>Unfair treatment</option>
                <option>Student service problems</option>
                <option>Other concerns</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Related Office</label>
              <select
                value={formData.relatedOffice}
                onChange={(e) => setFormData({ ...formData, relatedOffice: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
              >
                <option>Registrar Office</option>
                <option>Student Affairs</option>
                <option>Department Head</option>
                <option>Housing & Dormitories</option>
                <option>Finance & Bursar</option>
                <option>University Administration</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Subject / Summary</label>
              <input
                type="text"
                required
                placeholder="e.g. Discrepancy in grade record for CS301"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Detailed Description</label>
              <textarea
                rows={4}
                required
                placeholder="Provide details regarding the incident or grievance..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <input
                type="checkbox"
                id="confidential"
                checked={formData.isConfidential}
                onChange={(e) => setFormData({ ...formData, isConfidential: e.target.checked })}
                className="w-4 h-4 text-[#155EEF] rounded focus:ring-[#155EEF]"
              />
              <label htmlFor="confidential" className="text-xs font-bold text-slate-700 cursor-pointer">
                Keep complaint confidential (Visible to senior Student Affairs officers only)
              </label>
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold bg-[#155EEF] hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Complaint
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const ClearanceModal: React.FC<ModalProps> = ({ isOpen, onClose, onSuccessMessage }) => {
  const { createRequest, currentUser } = useAuth();
  const [formData, setFormData] = useState({
    type: 'clearance' as const,
    clearanceType: 'Graduation' as const,
    reason: 'Completing graduation requirements for Class of 2026',
    yearOfStudy: '4th Year'
  });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = createRequest({
      ...formData,
      userName: currentUser?.name || 'Alex Johnson',
      studentId: currentUser?.studentId || 'STU-2026-0042',
      department: currentUser?.department || 'Computer Science'
    });
    setSubmittedId(id);
    onSuccessMessage(`Clearance request initiated! Tracking ID: ${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 my-8">
        <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#155EEF] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#06245A]">Request Clearance</h3>
              <p className="text-xs text-slate-500">Multi-office clearance & sign-off workflow</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedId ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#06245A]">Clearance Request Initiated</h4>
            <p className="text-sm text-slate-600">
              Tracking ID: <span className="font-mono font-bold text-[#155EEF]">{submittedId}</span>. You can now track approvals from Library, Dormitory, Finance, and Department offices.
            </p>
            <button
              onClick={() => { setSubmittedId(null); onClose(); }}
              className="mt-4 px-6 py-3 bg-[#06245A] text-white font-bold rounded-xl text-sm shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Clearance Type</label>
              <select
                value={formData.clearanceType}
                onChange={(e) => setFormData({ ...formData, clearanceType: e.target.value as any })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
              >
                <option>Graduation</option>
                <option>Semester Transfer</option>
                <option>Withdrawal</option>
                <option>Dorm Checkout</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Year of Study</label>
              <input
                type="text"
                required
                value={formData.yearOfStudy}
                onChange={(e) => setFormData({ ...formData, yearOfStudy: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Reason / Purpose</label>
              <textarea
                rows={3}
                required
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 text-xs text-blue-800 space-y-1">
              <p className="font-bold">Required Office Sign-offs:</p>
              <p>• University Library • Dormitory Housing • Bursar & Finance • Department Head</p>
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold bg-[#155EEF] hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Clearance Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const DocumentModal: React.FC<ModalProps> = ({ isOpen, onClose, onSuccessMessage }) => {
  const { createRequest, currentUser } = useAuth();
  const [formData, setFormData] = useState({
    type: 'document' as const,
    documentType: 'Student Confirmation Letter' as const,
    reason: 'Required for official scholarship application',
    additionalNotes: 'Please include university seal.'
  });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = createRequest({
      ...formData,
      userName: currentUser?.name || 'Alex Johnson',
      studentId: currentUser?.studentId || 'STU-2026-0042',
      department: currentUser?.department || 'Computer Science'
    });
    setSubmittedId(id);
    onSuccessMessage(`Document request submitted successfully! Tracking ID: ${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 my-8">
        <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-[#078B45] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#06245A]">Request Official Document</h3>
              <p className="text-xs text-slate-500">Transcripts, confirmation letters & certificates</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedId ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#06245A]">Document Request Submitted</h4>
            <p className="text-sm text-slate-600">
              Tracking ID: <span className="font-mono font-bold text-[#155EEF]">{submittedId}</span>. Registrar office will process your document within 2-3 business days.
            </p>
            <button
              onClick={() => { setSubmittedId(null); onClose(); }}
              className="mt-4 px-6 py-3 bg-[#06245A] text-white font-bold rounded-xl text-sm shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Document Type</label>
              <select
                value={formData.documentType}
                onChange={(e) => setFormData({ ...formData, documentType: e.target.value as any })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
              >
                <option>Student Confirmation Letter</option>
                <option>Official Academic Transcript</option>
                <option>Degree Certificate</option>
                <option>Enrollment Verification</option>
                <option>Recommendation Letter</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Reason for Request</label>
              <textarea
                rows={3}
                required
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Additional Notes (Optional)</label>
              <input
                type="text"
                value={formData.additionalNotes}
                onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium"
              />
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold bg-[#078B45] hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Request Document
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

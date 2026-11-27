import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Auth } from './pages/Auth';
import { StudentDashboard } from './pages/StudentDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { StaffDashboard } from './pages/StaffDashboard';
import { ProblemReportModal, ComplaintModal, ClearanceModal, DocumentModal } from './components/Modals';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [problemModalOpen, setProblemModalOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [clearanceModalOpen, setClearanceModalOpen] = useState(false);
  const [documentModalOpen, setDocumentModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col md:flex-row bg-[#F5F8FC] font-sans text-slate-900 selection:bg-[#155EEF] selection:text-white">
        
        {/* Global Toast Notification */}
        {toastMessage && (
          <div className="fixed top-6 right-6 z-50 bg-[#06245A] text-white px-6 py-4 rounded-2xl shadow-2xl border border-emerald-400 flex items-center gap-3 animate-in slide-in-from-top-5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-sm font-bold">{toastMessage}</p>
          </div>
        )}

        {/* Left Column Sidebar */}
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

        {/* Right Content & Footer Container */}
        <div className="flex-1 flex flex-col min-w-0">
          <main className="flex-1">
            {currentPage === 'home' && (
              <Home
                setCurrentPage={setCurrentPage}
                openProblemModal={() => setProblemModalOpen(true)}
              />
            )}
            {currentPage === 'services' && (
              <Services
                setCurrentPage={setCurrentPage}
                openProblemModal={() => setProblemModalOpen(true)}
                openComplaintModal={() => setComplaintModalOpen(true)}
                openClearanceModal={() => setClearanceModalOpen(true)}
                openDocumentModal={() => setDocumentModalOpen(true)}
              />
            )}
            {currentPage === 'about' && <About />}
            {currentPage === 'contact' && <Contact />}
            {currentPage === 'auth' && <Auth setCurrentPage={setCurrentPage} />}
            {currentPage === 'student_dashboard' && (
              <StudentDashboard
                setCurrentPage={setCurrentPage}
                openProblemModal={() => setProblemModalOpen(true)}
                openComplaintModal={() => setComplaintModalOpen(true)}
                openClearanceModal={() => setClearanceModalOpen(true)}
                openDocumentModal={() => setDocumentModalOpen(true)}
              />
            )}
            {currentPage === 'admin_dashboard' && <AdminDashboard />}
            {currentPage === 'staff_dashboard' && <StaffDashboard />}
          </main>

          {/* Footer */}
          <Footer setCurrentPage={setCurrentPage} />
        </div>

        {/* Modals */}
        <ProblemReportModal
          isOpen={problemModalOpen}
          onClose={() => setProblemModalOpen(false)}
          onSuccessMessage={showToast}
        />
        <ComplaintModal
          isOpen={complaintModalOpen}
          onClose={() => setComplaintModalOpen(false)}
          onSuccessMessage={showToast}
        />
        <ClearanceModal
          isOpen={clearanceModalOpen}
          onClose={() => setClearanceModalOpen(false)}
          onSuccessMessage={showToast}
        />
        <DocumentModal
          isOpen={documentModalOpen}
          onClose={() => setDocumentModalOpen(false)}
          onSuccessMessage={showToast}
        />

      </div>
    </AuthProvider>
  );
}

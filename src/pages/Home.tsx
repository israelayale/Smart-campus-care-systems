import React from 'react';
import { ArrowRight, Megaphone, Compass, CheckCircle2, ChevronRight, Bell, Calendar, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HomeProps {
  setCurrentPage: (page: string) => void;
  openProblemModal: () => void;
}

export const Home: React.FC<HomeProps> = ({ setCurrentPage, openProblemModal }) => {
  const { announcements, requests, currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      
      {/* 5.1 Hero Section */}
      <section className="relative overflow-hidden bg-[#06245A] text-white pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 opacity-25 mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600"
            alt="University Campus"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Decorative Gradients & Shapes */}
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#155EEF]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#078B45]/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" /> Official University Student Support Portal
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Welcome to Campus<span className="text-[#078B45]">Care</span>
              </h1>

              <p className="text-lg sm:text-xl font-bold text-[#FFC928] tracking-wide">
                Report Problems • Request Services • Get Support
              </p>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Your one-stop platform for campus support, maintenance requests, official document ordering, multi-office graduation clearance, and confidential student grievance handling.
              </p>

              {/* Hero Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={openProblemModal}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#078B45] hover:bg-emerald-600 text-white font-extrabold text-base shadow-xl shadow-emerald-900/30 transition-all hover:scale-105 flex items-center justify-center gap-3 group"
                >
                  <Megaphone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Report a Problem
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-[#06245A] font-extrabold text-base shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-3 border border-white/20"
                >
                  <Compass className="w-5 h-5 text-[#155EEF]" />
                  Explore Services
                </button>
              </div>

              {/* Quick Trust Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-extrabold text-white">99.4%</div>
                  <div className="text-xs text-slate-300 font-medium">Resolution Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#FFC928]">&lt; 24h</div>
                  <div className="text-xs text-slate-300 font-medium">Avg Response Time</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-emerald-400">12,500+</div>
                  <div className="text-xs text-slate-300 font-medium">Students Supported</div>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-2">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
                  alt="Students on Campus"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-inner"
                />
                
                {/* Floating Notification Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#06245A]/90 backdrop-blur-md p-4 rounded-2xl border border-white/15 shadow-xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#078B45] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-emerald-400 font-bold uppercase">Active Tracker</p>
                    <p className="text-sm font-bold text-white truncate">Clearance & Document Hub Live</p>
                  </div>
                  <button
                    onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Curved Wave Shape */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#F5F8FC]" style={{ clipPath: 'ellipse(70% 100% at 50% 100%)' }} />
      </section>

      {/* 5.2 Feature Section — FOUR TEXT-ONLY CARDS (NO ICONS, NO EMOJIS, NO SYMBOLS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-1 transition-all duration-300 group">
            <h3 className="text-xl font-extrabold text-[#06245A] mb-2 group-hover:text-[#155EEF] transition-colors">
              Campus Services
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              Maintenance & Support
            </p>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Quick reporting and tracking for classroom facilities, electrical repairs, water supply, and dormitory infrastructure.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-1 transition-all duration-300 group">
            <h3 className="text-xl font-extrabold text-[#06245A] mb-2 group-hover:text-[#078B45] transition-colors">
              Safe Campus
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              A Better Environment
            </p>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Secure grievance redressal and student welfare advocacy ensuring a safe, clean, and inclusive campus community.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-1 transition-all duration-300 group">
            <h3 className="text-xl font-extrabold text-[#06245A] mb-2 group-hover:text-[#155EEF] transition-colors">
              Student Support
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              Always Here for You
            </p>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Dedicated administrative assistance for academic inquiries, registrar documents, and graduation clearance sign-offs.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-1 transition-all duration-300 group">
            <h3 className="text-xl font-extrabold text-[#06245A] mb-2 group-hover:text-[#078B45] transition-colors">
              Progress Together
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              Building a Better Campus
            </p>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Transparent collaboration between students, faculty offices, and maintenance teams for continuous institutional excellence.
            </p>
          </div>

        </div>
      </section>

      {/* Announcements & Quick Actions Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Latest Announcements */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#155EEF]/10 text-[#155EEF] flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#06245A]">Campus Announcements</h3>
                  <p className="text-xs text-slate-500">Latest notices and administrative updates</p>
                </div>
              </div>
              <button
                onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-xs font-bold text-[#155EEF] hover:underline flex items-center gap-1"
              >
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {announcements.slice(0, 3).map((ann) => (
                <div key={ann.id} className="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/60 transition-all flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center shrink-0 shadow-sm">
                    <Calendar className="w-4 h-4 text-[#155EEF] mb-0.5" />
                    <span className="text-[10px] font-bold text-slate-600">{ann.date.substring(5)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#155EEF]/10 text-[#155EEF] uppercase">
                        {ann.category}
                      </span>
                      {ann.isImportant && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-700 uppercase">
                          Important
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 truncate">{ann.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{ann.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portal Quick Links Card */}
          <div className="bg-gradient-to-br from-[#06245A] to-[#155EEF] rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md">
                <Compass className="w-6 h-6 text-[#FFC928]" />
              </div>
              <h3 className="text-xl font-extrabold mb-2">Student Portal Access</h3>
              <p className="text-xs text-slate-200 leading-relaxed mb-6">
                Logged in as <span className="font-bold text-[#FFC928]">{currentUser?.name || 'Guest Student'}</span>. Access your personal tracking dashboard or submit new requests instantly.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => { setCurrentPage(currentUser ? 'student_dashboard' : 'auth'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#078B45] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg flex items-center justify-between transition-all"
                >
                  <span>My Request Tracker</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="w-full py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-md flex items-center justify-between transition-all"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 mt-6 text-xs text-slate-300">
              Need immediate assistance? Call Campus Security at ext. 911.
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

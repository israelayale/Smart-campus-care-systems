import React from 'react';
import { GraduationCap, Target, Eye, CheckCircle2, Award, Users, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F8FC] pb-24">
      
      {/* About Header */}
      <section className="bg-[#06245A] text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-emerald-400">
            About CampusCare
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Empowering Students & Campus Excellence</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            The centralized student support platform connecting students with university administration, maintenance facilities, and academic departments.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Mission */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#078B45] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To make campus services more accessible, improve communication, and provide students with a simple and reliable way to receive timely support and resolution.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-bold text-[#078B45]">
              Accessible Support for All Students
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-[#155EEF] flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To create a better campus environment where every student can seamlessly report problems, access services, track requests transparently, and thrive academically.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-bold text-[#155EEF]">
              Building a Connected Academic Community
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#06245A] mb-3">Security & Trust</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Strict adherence to confidentiality, data privacy, and prompt accountability across all university administrative offices.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-bold text-amber-700">
              Encrypted Student Records
            </div>
          </div>

        </div>
      </section>

      {/* Our Goals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h2 className="text-3xl font-extrabold text-[#06245A]">Our Strategic Goals</h2>
            <p className="text-sm text-slate-500">
              CampusCare is built around core institutional objectives designed to elevate student satisfaction and operational efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Improve Service Delivery', desc: 'Streamline maintenance and document requests with automated staff routing.' },
              { title: 'Simplify Problem Reporting', desc: 'Enable instant photo and location-based facility issue reporting.' },
              { title: 'Bridge Communication', desc: 'Foster transparent dialogue between students, department heads, and campus administration.' },
              { title: 'Promote Accountability', desc: 'Track request resolution times and maintain rigorous office performance logs.' },
              { title: 'Safe Campus Environment', desc: 'Protect student welfare through confidential grievance and complaint handling.' },
              { title: 'Reduce Response Delays', desc: 'Achieve average request turnaround times under 24 business hours.' }
            ].map((goal, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#06245A] text-white flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                  <h4 className="text-base font-bold text-[#06245A]">{goal.title}</h4>
                </div>
                <p className="text-xs text-slate-600 pl-11">{goal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

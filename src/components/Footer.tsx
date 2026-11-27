import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Globe, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-[#06245A] text-white relative overflow-hidden pt-16 pb-12">
      {/* Decorative Wave / Accent Top Line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#078B45] via-[#FFC928] to-[#155EEF]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#155EEF] to-[#078B45] flex items-center justify-center text-white shadow-lg">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="text-xl font-extrabold tracking-tight">
                <span>Campus</span>
                <span className="text-[#FFC928]">Care</span>
              </div>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Student Support Portal
            </p>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Together for a Better Campus. Your centralized gateway for seamless issue reporting, service requests, clearance tracking, and student support.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#155EEF] transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="#twitter" aria-label="Twitter" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#155EEF] transition-colors">
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#078B45] transition-colors">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#155EEF] transition-colors">
                <Linkedin className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFC928]" />
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-300 hover:text-white hover:translate-x-1 transition-all flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-[#FFC928]" /> Home
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-300 hover:text-white hover:translate-x-1 transition-all flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-[#FFC928]" /> Services & Tracking
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-300 hover:text-white hover:translate-x-1 transition-all flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-[#FFC928]" /> About Us & Mission
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-300 hover:text-white hover:translate-x-1 transition-all flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-[#FFC928]" /> Contact Support Desk
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('auth'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-300 hover:text-white hover:translate-x-1 transition-all flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-[#FFC928]" /> Student / Staff Login
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#078B45]" />
              Campus Support Desk
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FFC928] shrink-0 mt-0.5" />
                <span>University Central Administration Building, Suite 402, Campus Plaza</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#FFC928] shrink-0" />
                <span>support@campuscare.edu</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FFC928] shrink-0" />
                <span>+1 (800) 555-CAMPUS / Ext. 4020</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#FFC928] shrink-0" />
                <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Portal Newsletter / Status */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#155EEF]" />
              Service Status
            </h4>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">System Status</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> All Systems Operational
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Average request resolution time currently under 24 business hours.
              </p>
            </div>
            <div className="text-xs text-slate-400 pt-2">
              Secure 256-bit SSL encrypted student portal.
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} CampusCare — Student Support Portal. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#accessibility" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

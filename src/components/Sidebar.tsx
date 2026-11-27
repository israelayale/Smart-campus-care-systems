import React, { useState } from 'react';
import { GraduationCap, Home, Compass, Info, Mail, User as UserIcon, LogOut, Shield, Wrench, Menu, X, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const { currentUser, logout, users, switchUser } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home', icon: Home },
    { name: 'Services & Tracking', id: 'services', icon: Compass },
    { name: 'About Us', id: 'about', icon: Info },
    { name: 'Contact Us', id: 'contact', icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getDashboardPage = (role: UserRole) => {
    if (role === 'admin') return 'admin_dashboard';
    if (role === 'student') return 'student_dashboard';
    return 'staff_dashboard';
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700';
      case 'student': return 'bg-blue-100 text-[#155EEF]';
      case 'maintenance_staff': return 'bg-amber-100 text-amber-800';
      default: return 'bg-emerald-100 text-emerald-800';
    }
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#06245A] to-[#155EEF] flex items-center justify-center text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-extrabold text-[#06245A]">Campus<span className="text-[#078B45]">Care</span></div>
            <div className="text-[10px] text-slate-500 uppercase">Student Support Portal</div>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex">
          <div className="w-72 bg-white h-full shadow-2xl flex flex-col justify-between p-6 animate-in slide-in-from-left">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#06245A] text-white flex items-center justify-center">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#06245A]">Campus<span className="text-[#078B45]">Care</span></div>
                    <div className="text-[10px] text-slate-500 uppercase">Support Portal</div>
                  </div>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-full hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {navItems.map(item => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                        isActive ? 'bg-[#155EEF] text-white shadow-lg shadow-blue-500/20' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              {currentUser ? (
                <>
                  <div className="p-3 bg-slate-50 rounded-2xl flex items-center gap-3">
                    <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-slate-900 truncate">{currentUser.name}</div>
                      <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${getRoleBadgeColor(currentUser.role)}`}>
                        {currentUser.role.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => { handleNavClick(getDashboardPage(currentUser.role)); setMobileOpen(false); }}
                    className="w-full py-2.5 bg-blue-50 text-[#155EEF] font-bold text-xs rounded-xl"
                  >
                    My Dashboard
                  </button>
                  <button
                    onClick={() => { setRoleSwitcherOpen(true); setMobileOpen(false); }}
                    className="w-full py-2.5 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl"
                  >
                    Switch Demo Role
                  </button>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); setCurrentPage('home'); }}
                    className="w-full py-2.5 bg-rose-50 text-rose-600 font-bold text-xs rounded-xl"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => { handleNavClick('auth'); setMobileOpen(false); }}
                    className="py-3 bg-slate-100 text-[#06245A] font-bold text-xs rounded-xl text-center"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { handleNavClick('auth'); setMobileOpen(false); }}
                    className="py-3 bg-[#155EEF] text-white font-bold text-xs rounded-xl text-center shadow-md"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Left Column Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-200 h-screen sticky top-0 z-45 shrink-0 shadow-sm">
        {/* Top Branding */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#06245A] to-[#155EEF] flex items-center justify-center text-white shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform shrink-0">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div className="min-w-0">
            <div className="text-xl font-extrabold tracking-tight flex items-center">
              <span className="text-[#06245A]">Campus</span>
              <span className="text-[#078B45]">Care</span>
            </div>
            <div className="text-[11px] font-bold text-slate-400 tracking-wide uppercase truncate">
              Student Support Portal
            </div>
          </div>
        </div>

        {/* Navigation Menu (Vertical Left Column) */}
        <div className="flex-1 p-6 space-y-2 overflow-y-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3 px-3">Main Navigation</p>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-extrabold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#155EEF] text-white shadow-lg shadow-blue-500/25 translate-x-1'
                    : 'text-slate-600 hover:text-[#06245A] hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.name}
              </button>
            );
          })}

          {currentUser && (
            <div className="pt-6">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3 px-3">Account & Portal</p>
              <button
                onClick={() => handleNavClick(getDashboardPage(currentUser.role))}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-extrabold transition-all duration-200 ${
                  currentPage === getDashboardPage(currentUser.role)
                    ? 'bg-[#06245A] text-white shadow-lg'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <UserIcon className="w-5 h-5 text-[#078B45]" />
                My Dashboard
              </button>
            </div>
          )}
        </div>

        {/* Bottom User / Auth Section */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
          {currentUser ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
                <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover border" />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs text-slate-900 truncate">{currentUser.name}</div>
                  <span className={`inline-block mt-0.5 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${getRoleBadgeColor(currentUser.role)}`}>
                    {currentUser.role.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setRoleSwitcherOpen(true)}
                className="w-full py-2.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <UserCheck className="w-4 h-4 text-emerald-600" /> Switch Demo Role
              </button>

              <button
                onClick={() => { logout(); setCurrentPage('home'); }}
                className="w-full py-2.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                onClick={() => handleNavClick('auth')}
                className="w-full py-3.5 bg-[#06245A] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                Sign In / Login
              </button>
              <button
                onClick={() => handleNavClick('auth')}
                className="w-full py-3.5 bg-white hover:bg-slate-100 text-[#155EEF] border border-slate-200 font-bold text-xs rounded-xl transition-colors"
              >
                Create Account
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Role Switcher Modal */}
      {roleSwitcherOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#06245A]">Switch Demo User Role</h3>
              <button onClick={() => setRoleSwitcherOpen(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {users.map(u => (
                <div
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                    setRoleSwitcherOpen(false);
                    setCurrentPage(getDashboardPage(u.role));
                  }}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    currentUser?.id === u.id ? 'border-[#155EEF] bg-blue-50/50' : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{u.name}</div>
                      <div className="text-xs text-slate-500">{u.email}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${getRoleBadgeColor(u.role)}`}>
                    {u.role.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

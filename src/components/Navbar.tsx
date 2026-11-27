import React, { useState } from 'react';
import { GraduationCap, Menu, X, User as UserIcon, LogOut, Shield, Wrench, BookOpen, Building2, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const { currentUser, logout, users, switchUser } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact Us', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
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
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left Side: Branding & Navigation Menu */}
          <div className="flex items-center gap-8">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#06245A] to-[#155EEF] flex items-center justify-center text-white shadow-md shadow-blue-900/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl font-extrabold tracking-tight flex items-center">
                  <span className="text-[#06245A]">Campus</span>
                  <span className="text-[#078B45]">Care</span>
                </div>
                <div className="text-xs font-medium text-slate-500 tracking-wide uppercase">
                  Student Support Portal
                </div>
              </div>
            </div>

            {/* Navigation Menu (Desktop) */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#155EEF]/10 text-[#155EEF]'
                        : 'text-slate-600 hover:text-[#06245A] hover:bg-slate-100'
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Auth / User Profile */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-3 py-1.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all"
                >
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-300"
                  />
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-800 line-clamp-1">{currentUser.name}</div>
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getRoleBadgeColor(currentUser.role)}`}>
                      {currentUser.role.replace('_', ' ')}
                    </span>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-xs text-slate-500">Signed in as</p>
                      <p className="text-sm font-bold text-slate-900 truncate">{currentUser.email}</p>
                      {currentUser.studentId && (
                        <p className="text-xs text-[#155EEF] font-medium mt-0.5">ID: {currentUser.studentId}</p>
                      )}
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setCurrentPage(getDashboardPage(currentUser.role));
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <UserIcon className="w-4 h-4 text-[#155EEF]" />
                        My Dashboard
                      </button>
                      <button
                        onClick={() => {
                          setRoleSwitcherOpen(true);
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <UserCheck className="w-4 h-4 text-[#078B45]" />
                        Switch Demo Role ({users.length} available)
                      </button>
                    </div>

                    <div className="border-t border-slate-100 pt-1">
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                          setCurrentPage('home');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage('auth')}
                  className="px-4 py-2 rounded-xl text-sm font-bold text-[#06245A] hover:bg-slate-100 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => setCurrentPage('auth')}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#155EEF] hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center gap-2">
            {currentUser && (
              <button
                onClick={() => setCurrentPage(getDashboardPage(currentUser.role))}
                className="px-3 py-1.5 bg-[#155EEF]/10 text-[#155EEF] text-xs font-bold rounded-lg"
              >
                Dashboard
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                currentPage === link.id
                  ? 'bg-[#155EEF]/10 text-[#155EEF]'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </button>
          ))}

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            {currentUser ? (
              <>
                <div className="px-4 py-2 bg-slate-50 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={currentUser.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-sm text-slate-900">{currentUser.name}</div>
                      <div className="text-xs text-slate-500 uppercase font-semibold">{currentUser.role.replace('_', ' ')}</div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setRoleSwitcherOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center font-bold text-xs bg-emerald-50 text-emerald-700 rounded-xl"
                >
                  Switch Demo User Role
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    setCurrentPage('home');
                  }}
                  className="w-full py-2.5 text-center font-bold text-xs bg-rose-50 text-rose-600 rounded-xl"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => { setCurrentPage('auth'); setMobileMenuOpen(false); }}
                  className="w-full py-3 text-center text-sm font-bold text-[#06245A] bg-slate-100 rounded-xl"
                >
                  Login
                </button>
                <button
                  onClick={() => { setCurrentPage('auth'); setMobileMenuOpen(false); }}
                  className="w-full py-3 text-center text-sm font-bold text-white bg-[#155EEF] rounded-xl shadow-md"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Role Switcher Modal for Easy Demo Testing */}
      {roleSwitcherOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#06245A]">Switch Demo User Role</h3>
              <button 
                onClick={() => setRoleSwitcherOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Select any university persona below to instantly experience CampusCare as a student, system admin, maintenance technician, or department officer.
            </p>
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {users.map(u => (
                <div
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                    setRoleSwitcherOpen(false);
                    setCurrentPage(getDashboardPage(u.role));
                  }}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    currentUser?.id === u.id 
                      ? 'border-[#155EEF] bg-blue-50/50 shadow-sm' 
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{u.name}</div>
                      <div className="text-xs text-slate-500">{u.email}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-extrabold uppercase ${getRoleBadgeColor(u.role)}`}>
                    {u.role.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setRoleSwitcherOpen(false)}
              className="w-full mt-5 py-3 bg-[#06245A] hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

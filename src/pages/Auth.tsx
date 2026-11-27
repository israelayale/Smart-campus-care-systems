import React, { useState } from 'react';
import { GraduationCap, Lock, Mail, User, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface AuthProps {
  setCurrentPage: (page: string) => void;
}

export const Auth: React.FC<AuthProps> = ({ setCurrentPage }) => {
  const { login, signup, users, switchUser } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  // Login state
  const [loginEmail, setLoginEmail] = useState('student@campuscare.edu');
  const [loginPassword, setLoginPassword] = useState('password123');

  // Signup state
  const [signupData, setSignupData] = useState({
    name: '',
    studentId: '',
    email: '',
    department: 'Computer Science',
    yearOfStudy: '3rd Year',
    password: '',
    confirmPassword: ''
  });

  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const success = login(loginEmail);
    if (success) {
      // route based on user
      const logged = users.find(u => u.email.toLowerCase() === loginEmail.toLowerCase());
      if (logged?.role === 'admin') {
        setCurrentPage('admin_dashboard');
      } else if (logged && logged.role !== 'student') {
        setCurrentPage('staff_dashboard');
      } else {
        setCurrentPage('student_dashboard');
      }
    } else {
      setErrorMsg('Invalid credentials. Please try again or use demo accounts.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (signupData.password !== signupData.confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    const success = signup({
      name: signupData.name,
      email: signupData.email,
      role: 'student',
      studentId: signupData.studentId || `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      department: signupData.department,
      yearOfStudy: signupData.yearOfStudy
    });
    if (success) {
      setCurrentPage('student_dashboard');
    } else {
      setErrorMsg('Email already registered. Please log in.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden">
      
      {/* Decorative Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#155EEF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#078B45]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full relative z-10 space-y-8">
        
        {/* Branding Header */}
        <div className="text-center space-y-3">
          <div 
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br from-[#06245A] to-[#155EEF] text-white shadow-xl cursor-pointer hover:scale-105 transition-transform"
          >
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#06245A]">
            Campus<span className="text-[#078B45]">Care</span> Portal
          </h2>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">
            University Student Support System
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100">
          
          {/* Tab Switcher */}
          <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
            <button
              onClick={() => { setIsLogin(true); setErrorMsg(''); }}
              className={`flex-1 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                isLogin ? 'bg-[#06245A] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setIsLogin(false); setErrorMsg(''); }}
              className={`flex-1 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                !isLogin ? 'bg-[#06245A] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
              {errorMsg}
            </div>
          )}

          {isLogin ? (
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email or Student ID</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@campuscare.edu"
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Password</label>
                  <a href="#forgot" className="text-xs font-bold text-[#155EEF] hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input type="checkbox" id="remember" className="w-4 h-4 text-[#155EEF] rounded border-slate-300" />
                <label htmlFor="remember" className="ml-2 text-xs font-bold text-slate-600">Remember this device</label>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#078B45] hover:bg-emerald-600 text-white font-extrabold text-sm shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                Sign In to Portal <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Johnson"
                  value={signupData.name}
                  onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Student ID</label>
                  <input
                    type="text"
                    required
                    placeholder="STU-2026-0099"
                    value={signupData.studentId}
                    onChange={(e) => setSignupData({ ...signupData, studentId: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Year of Study</label>
                  <select
                    value={signupData.yearOfStudy}
                    onChange={(e) => setSignupData({ ...signupData, yearOfStudy: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                    <option>Graduate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Department</label>
                <input
                  type="text"
                  required
                  placeholder="Computer Science"
                  value={signupData.department}
                  onChange={(e) => setSignupData({ ...signupData, department: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="student@campuscare.edu"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Confirm</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={signupData.confirmPassword}
                    onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#155EEF] hover:bg-blue-700 text-white font-extrabold text-sm shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] mt-2"
              >
                Create Student Account <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Quick Demo Role Logins */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs font-bold text-center text-slate-400 uppercase tracking-wider mb-4">Quick Demo Logins</p>
            <div className="grid grid-cols-2 gap-2">
              {users.map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                    if (u.role === 'admin') setCurrentPage('admin_dashboard');
                    else if (u.role !== 'student') setCurrentPage('staff_dashboard');
                    else setCurrentPage('student_dashboard');
                  }}
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left text-xs transition-colors"
                >
                  <div className="font-bold text-slate-900 truncate">{u.name}</div>
                  <div className="text-[10px] text-slate-500 uppercase">{u.role.replace('_', ' ')}</div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Contact: React.FC = () => {
  const { submitContact } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact(formData);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] pb-24">
      
      {/* Contact Header */}
      <section className="bg-[#06245A] text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-emerald-400">
            Get in Touch
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">We Are Here to Help</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Have a question, suggestion, or need assistance? Contact the CampusCare support desk and administration team.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
              <h3 className="text-xl font-extrabold text-[#06245A]">Contact Information</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Reach out via our official campus support channels or visit our central administration helpdesk during operating hours.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-[#06245A] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#FFC928]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Campus Address</h4>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">University Central Administration Building, Suite 402, Campus Plaza</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-[#06245A] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#FFC928]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Email Address</h4>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">support@campuscare.edu</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-[#06245A] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#FFC928]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Phone Number</h4>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">+1 (800) 555-CAMPUS / Ext. 4020</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-[#06245A] text-white flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-[#FFC928]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Office Hours</h4>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">Monday – Friday: 8:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100">
              {submitted ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#06245A]">Message Sent Successfully!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for contacting CampusCare. Our support team will review your message and respond to your email shortly.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', studentId: '', email: '', subject: '', message: '' }); }}
                    className="mt-4 px-8 py-3.5 bg-[#06245A] text-white font-bold rounded-2xl text-sm shadow-lg"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#06245A] mb-1">Send Us a Message</h3>
                    <p className="text-xs text-slate-500">Fill out the form below and we'll get back to you within 24 hours.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Johnson"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Student ID (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. STU-2026-0042"
                        value={formData.studentId}
                        onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. student@campuscare.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Inquiry regarding clearance approval timeline"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Type your message or inquiry here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] text-sm font-medium bg-slate-50"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-[#155EEF] hover:bg-blue-700 text-white font-extrabold text-sm shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageSquare, Building, ExternalLink } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-[#0E0E14] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact OpenLabs Ghana Foundation
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            Have questions about student admissions, CSR partnerships, volunteering, or mobile solar lab visits to your community? Reach out to our team in Accra.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Contact Information Cards Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Details Box */}
            <div className="bg-[#13131C] border border-gray-800 p-6 rounded-2xl space-y-4 shadow-xl">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-orange-400" />
                <span>Headquarters & Regional Hubs</span>
              </h3>

              <div className="space-y-3 text-xs text-gray-300">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#181824] border border-gray-800">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Accra National Headquarters</div>
                    <div className="text-gray-400 mt-0.5">OpenLabs Innovation Tower, Ring Road Central, Accra, Ghana</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#181824] border border-gray-800">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Phone Support (Ghana)</div>
                    <div className="text-gray-400 mt-0.5">+233 24 123 4567 / +233 30 298 7654</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#181824] border border-gray-800">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Official Email Addresses</div>
                    <div className="text-gray-400 mt-0.5">info@openlabsghana.org / admissions@openlabsghana.org</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#181824] border border-gray-800">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Office Hours (GMT)</div>
                    <div className="text-gray-400 mt-0.5">Monday – Friday: 8:00 AM – 5:00 PM GMT</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Accra Map Simulation Placeholder */}
            <div className="bg-[#13131C] border border-gray-800 rounded-2xl overflow-hidden shadow-xl p-4 relative">
              <div className="text-xs font-bold text-white mb-2 flex items-center justify-between">
                <span>Accra Innovation Center Location</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                  Open for Visits
                </span>
              </div>

              <div className="relative h-48 bg-[#1A1A28] rounded-xl overflow-hidden border border-gray-800 flex items-center justify-center text-center p-4">
                <div className="absolute inset-0 bg-[radial-gradient(#2d3748_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
                <div className="relative z-10 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500 text-orange-400 flex items-center justify-center mx-auto">
                    <MapPin className="w-5 h-5 animate-bounce" />
                  </div>
                  <div className="text-xs font-bold text-white">Ring Road Central, Accra</div>
                  <p className="text-[11px] text-gray-400">Near Kwame Nkrumah Interchange, Greater Accra Region</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7 bg-[#13131C] border border-gray-800 p-6 sm:p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold text-white mb-1">Send Us a Message</h3>
            <p className="text-xs text-gray-400 mb-6">
              Complete the form below and an OpenLabs representative will respond within 24 hours.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-gray-300 max-w-md mx-auto">
                  Thank you for contacting OpenLabs Ghana Foundation. We have sent a copy of your inquiry to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-300 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kwame Mensah"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-gray-300 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. kwame@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-300 block mb-1">Phone Number (Ghana) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+233 24 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-gray-300 block mb-1">Subject *</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Student Bootcamp Admission">Student Bootcamp Admission</option>
                      <option value="CSR & Corporate Sponsorship">CSR & Corporate Sponsorship</option>
                      <option value="Volunteer / Mentor Application">Volunteer / Mentor Application</option>
                      <option value="Mobile Solar Van Request">Mobile Solar Van Request</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us how we can help you or collaborate..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/20 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

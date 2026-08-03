import React, { useState } from 'react';
import { programmesData } from '../data/mockData';
import { Programme } from '../types';
import { BookOpen, Clock, MapPin, Users, CheckCircle, ArrowRight, Filter, Sparkles, X, Send } from 'lucide-react';

export const ProgrammesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProg, setActiveModalProg] = useState<Programme | null>(null);
  const [enrollSubmitted, setEnrollSubmitted] = useState(false);

  const categories = ['All', 'Coding & AI', 'STEM Education', 'Women in Tech', 'Rural Access', 'Entrepreneurship'];

  const filteredProgrammes = selectedCategory === 'All'
    ? programmesData
    : programmesData.filter(p => p.category === selectedCategory);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrollSubmitted(true);
    setTimeout(() => {
      setEnrollSubmitted(false);
      setActiveModalProg(null);
    }, 2500);
  };

  return (
    <section id="programmes" className="py-20 bg-[#0E0E14] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Educational Initiatives & Training</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Key Programmes in Ghana
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            Free, practical, and accredited technology courses designed to bridge skills gaps and nurture Ghanaian innovators from basic school through employment.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                  : 'bg-[#14141F] border border-gray-800 text-gray-300 hover:text-white hover:border-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programmes Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProgrammes.map((prog) => (
            <div
              key={prog.id}
              className="bg-[#13131C] border border-gray-800 hover:border-orange-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 shadow-xl group"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13131C] via-transparent to-transparent opacity-90"></div>
                  
                  <span className="absolute top-3 left-3 bg-[#0D0D12]/90 border border-gray-700 text-orange-400 text-[11px] font-bold px-2.5 py-1 rounded-md">
                    {prog.category}
                  </span>

                  <span className="absolute bottom-3 right-3 bg-emerald-950/90 border border-emerald-500/40 text-emerald-400 text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{prog.impactCount}</span>
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed mb-4 line-clamp-3">
                    {prog.description}
                  </p>

                  <div className="space-y-2 border-t border-gray-800/80 pt-3 text-xs text-gray-400 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>{prog.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{prog.location}</span>
                    </div>
                  </div>

                  {/* Curriculum Preview Badges */}
                  <div className="space-y-1.5 mb-2">
                    <div className="text-[11px] font-semibold text-gray-400">Key Modules Covered:</div>
                    {prog.curriculum.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px] text-gray-300">
                        <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setActiveModalProg(prog)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-[#1A1A26] border border-gray-700 hover:border-orange-500 hover:bg-orange-500 transition-colors"
                >
                  <span>View Details & Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Programme Enrollment Modal */}
      {activeModalProg && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#12121A] border border-gray-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl my-8">
            <button
              onClick={() => setActiveModalProg(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#181824] text-gray-400 hover:text-white border border-gray-700"
            >
              <X className="w-5 h-5" />
            </button>

            {enrollSubmitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Application Received!</h3>
                <p className="text-sm text-gray-300 mt-2 max-w-md mx-auto">
                  Thank you for applying to <span className="text-orange-400 font-semibold">{activeModalProg.title}</span>. Our Ghanaian admissions coordinator will contact you via email/SMS within 48 hours.
                </p>
              </div>
            ) : (
              <div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider bg-orange-950/40 border border-orange-500/30 px-2.5 py-1 rounded-md">
                  {activeModalProg.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-2">{activeModalProg.title}</h3>
                
                <p className="text-xs text-gray-300 mt-3 leading-relaxed">
                  {activeModalProg.fullDetails}
                </p>

                <div className="my-5 p-4 rounded-xl bg-[#181824] border border-gray-800 space-y-2 text-xs">
                  <div className="font-bold text-gray-200">Full Curriculum Breakdown:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeModalProg.curriculum.map((m, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleEnrollSubmit} className="space-y-3 border-t border-gray-800 pt-4">
                  <div className="text-sm font-bold text-white mb-2">Submit Quick Student Application (Free)</div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      className="bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      required
                      placeholder="Ghana Phone No (e.g. 024 123 4567)"
                      className="bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                    />
                    <select
                      required
                      className="bg-[#181824] border border-gray-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="">Select Preferred Region/Hub</option>
                      <option value="Accra">Greater Accra Hub</option>
                      <option value="Kumasi">Kumasi Ashanti Hub</option>
                      <option value="Tamale">Tamale Northern Hub</option>
                      <option value="Takoradi">Takoradi Western Hub</option>
                      <option value="Ho">Ho Volta Hub</option>
                      <option value="Online">Online / Remote</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Free Application</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </section>
  );
};

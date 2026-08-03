import React, { useState } from 'react';
import { ArrowRight, Play, Heart, Users, Laptop, Award, ShieldCheck, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import heroTechImg from '../assets/images/hero_ghana_tech_1785643154632.jpg';

interface HeroProps {
  onOpenDonation: () => void;
  onOpenVideo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDonation, onOpenVideo }) => {
  const [activeRole, setActiveRole] = useState<'student' | 'volunteer' | 'donor'>('student');

  const roleDetails = {
    student: {
      title: 'For Ghanaian Youth & Students',
      description: 'Access free 12-week coding bootcamps, AI workshops, and accredited STEM certifications across 5 regional hubs in Ghana.',
      ctaText: 'Apply For Free Bootcamps',
      badge: 'Zero Tuition Fees',
      features: ['Laptops Provided', 'Mentorship Program', 'Internship Matching']
    },
    volunteer: {
      title: 'For Educators & Tech Mentors',
      description: 'Join over 250 Ghanaian software developers and educators sharing knowledge with youth in urban and rural communities.',
      ctaText: 'Become a Mentor',
      badge: 'Community Volunteer',
      features: ['Flexible Hours', 'Teach in Accra/Kumasi/Tamale', 'Certificate of Impact']
    },
    donor: {
      title: 'For Donors & CSR Partners',
      description: 'Sponsor solar mobile labs, ICT hardware, and internet bundles for students in underserved Ghanaian communities.',
      ctaText: 'Sponsor a Student (GH₵ 100/mo)',
      badge: 'Transparent NGO',
      features: ['100% Direct Impact', 'MTN MoMo Integration', 'Tax Deductible Receipt']
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#0A0A0E]">
      {/* Background Grid Pattern & Radial Glows (Matching Uploaded Image Canvas) */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f293d_1px,transparent_1px)] [background-size:28px_28px] opacity-40"></div>
      
      {/* Subtle Color Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-orange-600/15 via-blue-600/10 to-emerald-600/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-10 right-10 w-72 h-72 bg-orange-500/10 blur-[90px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Announcement Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161622] border border-orange-500/30 shadow-lg shadow-orange-500/5">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping"></span>
            <span className="text-xs font-semibold text-orange-400">2026 Admissions Open:</span>
            <span className="text-xs text-gray-300">Cohort 8 Free Coding & AI Bootcamps in Ghana</span>
            <ArrowRight className="w-3.5 h-3.5 text-orange-400 ml-1" />
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            OpenLabs Ghana Foundation
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-gray-300 font-normal max-w-3xl mx-auto leading-relaxed">
            Empowering Ghana's Youth Through Digital Skills, Innovation, and Community Development.
          </p>
          <p className="mt-3 text-sm text-gray-400 max-w-2xl mx-auto">
            Bridging the digital divide across Greater Accra, Ashanti, Northern, Western, and Volta regions with hands-on ICT education, coding bootcamps, and STEM innovation hubs.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#programmes"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenDonation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-emerald-400 bg-[#14141F] border border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-950/20 transition-all shadow-lg"
            >
              <Heart className="w-4 h-4 fill-emerald-400 text-emerald-400" />
              <span>Donate (MTN MoMo / Card)</span>
            </button>

            <button
              onClick={onOpenVideo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-gray-300 bg-[#14141E]/80 border border-gray-800 hover:border-gray-700 hover:text-white transition-all"
            >
              <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              <span>Watch Ghana Tech Documentary</span>
            </button>
          </div>
        </div>

        {/* Hero Card & Interactive Role Switcher Container (Directly Matching Uploaded Aesthetic) */}
        <div className="mt-12 max-w-5xl mx-auto bg-[#12121A]/90 border border-gray-800 rounded-2xl p-4 sm:p-6 lg:p-8 backdrop-blur-xl shadow-2xl relative">
          
          {/* Main Visual Showcase Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Column: Image with Live Stats Badge */}
            <div className="lg:col-span-7 relative group rounded-xl overflow-hidden border border-gray-800/80">
              <img
                src={heroTechImg}
                alt="Ghanaian students coding in Accra classroom"
                className="w-full h-64 sm:h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-transparent to-transparent opacity-80"></div>

              {/* Top Corner Location Tag */}
              <div className="absolute top-3 left-3 bg-[#0D0D12]/80 backdrop-blur-md px-3 py-1 rounded-lg border border-gray-700/60 flex items-center gap-1.5 text-xs text-white">
                <MapPin className="w-3.5 h-3.5 text-orange-400" />
                <span>Accra Innovation Hub, Ghana</span>
              </div>

              {/* Bottom Play Video Trigger */}
              <button
                onClick={onOpenVideo}
                className="absolute bottom-3 left-3 right-3 bg-[#12121B]/90 hover:bg-[#1A1A26] border border-gray-700/80 p-2.5 rounded-lg text-xs text-gray-200 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center text-white">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                  <span className="font-medium text-left">Live Ghanaian Student ICT Session</span>
                </div>
                <span className="text-orange-400 font-semibold text-[11px]">2:45 Min</span>
              </button>
            </div>

            {/* Right Column: Quick Role Profile Selector (Inspired by Uploaded Screenshot) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Choose Your Engagement Role</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {roleDetails[activeRole].title}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed mb-4">
                  {roleDetails[activeRole].description}
                </p>

                {/* Role Specific Feature Checklist */}
                <div className="space-y-1.5 mb-5">
                  {roleDetails[activeRole].features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Role Switcher Selector Buttons */}
              <div className="border-t border-gray-800 pt-4">
                <div className="text-[11px] text-gray-400 mb-2">
                  Select a role profile to customize your experience:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setActiveRole('student')}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-all border ${
                      activeRole === 'student'
                        ? 'bg-orange-500/20 border-orange-500 text-orange-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Laptop className="w-4 h-4" />
                    <span>Student</span>
                  </button>

                  <button
                    onClick={() => setActiveRole('volunteer')}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-all border ${
                      activeRole === 'volunteer'
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    <span>Volunteer</span>
                  </button>

                  <button
                    onClick={() => setActiveRole('donor')}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-all border ${
                      activeRole === 'donor'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Donor</span>
                  </button>
                </div>

                <a
                  href={activeRole === 'donor' ? '#donors' : '#programmes'}
                  onClick={activeRole === 'donor' ? (e) => { e.preventDefault(); onOpenDonation(); } : undefined}
                  className="mt-3 w-full block text-center py-2.5 rounded-xl text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors shadow-md"
                >
                  {roleDetails[activeRole].ctaText}
                </a>
              </div>
            </div>

          </div>

          {/* Key Impact Stats Counter Strip */}
          <div className="mt-8 pt-6 border-t border-gray-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-[#181824]/60 border border-gray-800/60 p-3 rounded-xl">
              <div className="text-2xl font-black text-orange-400">12,500+</div>
              <div className="text-[11px] text-gray-400 mt-0.5">Youth Trained in Ghana</div>
            </div>
            <div className="bg-[#181824]/60 border border-gray-800/60 p-3 rounded-xl">
              <div className="text-2xl font-black text-blue-400">45+</div>
              <div className="text-[11px] text-gray-400 mt-0.5">Community STEM Hubs</div>
            </div>
            <div className="bg-[#181824]/60 border border-gray-800/60 p-3 rounded-xl">
              <div className="text-2xl font-black text-emerald-400">88%</div>
              <div className="text-[11px] text-gray-400 mt-0.5">Employment & Higher Ed</div>
            </div>
            <div className="bg-[#181824]/60 border border-gray-800/60 p-3 rounded-xl">
              <div className="text-2xl font-black text-amber-400">500+</div>
              <div className="text-[11px] text-gray-400 mt-0.5">Laptops & Kits Deployed</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

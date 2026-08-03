import React from 'react';
import { donorTestimonialsData } from '../data/mockData';
import { Heart, ShieldCheck, Sparkles, PhoneCall, Wallet, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface DonorSectionProps {
  onOpenDonation: () => void;
}

export const DonorSection: React.FC<DonorSectionProps> = ({ onOpenDonation }) => {
  const tiers = [
    {
      amountGhc: 'GH₵ 50',
      amountUsd: '$5',
      title: 'Internet & Learning Pass',
      impact: 'Provides 1 Ghanaian student with high-speed internet data and online lab access for a full month.',
      popular: false
    },
    {
      amountGhc: 'GH₵ 200',
      amountUsd: '$20',
      title: 'Sponsor a Student’s Kit',
      impact: 'Funds a micro:bit STEM hardware kit, learning materials, and certified teacher tutoring for a JHS student.',
      popular: true
    },
    {
      amountGhc: 'GH₵ 500',
      amountUsd: '$50',
      title: 'Solar Tablet for Rural Vans',
      impact: 'Deploys a solar-charged rugged tablet with pre-loaded offline coding software to remote hinterlands.',
      popular: false
    }
  ];

  return (
    <section id="donors" className="py-20 bg-[#0A0A0E] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Official Donor Wall & Partner Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Donor Wall & Partner Showcase
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            We extend our profound gratitude to our lead partners, philanthropic foundations, and community donors powering youth technology education across Ghana.
          </p>
        </div>

        {/* Featured SALDAN FOUNDATION Donor Wall Banner */}
        {donorTestimonialsData.find(d => d.id === 'donor-saldan') && (
          <div className="mt-10 bg-gradient-to-r from-[#161B22] via-[#1A222C] to-[#121820] border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              {/* Ghanaian Donor Avatar Image */}
              <div className="relative shrink-0">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-emerald-400/80 shadow-2xl">
                  <img
                    src={donorTestimonialsData.find(d => d.id === 'donor-saldan')?.avatar}
                    alt="SALDAN FOUNDATION"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-black p-1.5 rounded-full border-2 border-[#121820] shadow-lg">
                  <Award className="w-5 h-5 fill-current" />
                </div>
              </div>

              {/* Donor Content & Message */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Featured Gold Patron • Donor Wall
                  </span>
                  <span className="bg-orange-500/20 text-orange-300 border border-orange-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                    GH₵ 250,000 Major Tech & Laptop Grant
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  SALDAN FOUNDATION
                </h3>
                <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                  Salley Danladi • Founder & Lead Patron
                </p>

                <div className="mt-4 p-4 rounded-xl bg-black/40 border border-emerald-500/20 relative">
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed italic">
                    "{donorTestimonialsData.find(d => d.id === 'donor-saldan')?.comment}"
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-gray-300">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4" /> 100+ Laptops Donated
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4" /> 3 Solar Labs Funded
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4" /> 50 Full Merit Scholarships
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Supporter Testimonials */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {donorTestimonialsData.filter(d => d.id !== 'donor-saldan').map((item) => (
            <div
              key={item.id}
              className="bg-[#13131C] border border-gray-800 hover:border-emerald-500/30 p-6 rounded-2xl flex flex-col justify-between shadow-xl transition-all hover:-translate-y-1"
            >
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-1 rounded-md">
                  {item.type}
                </span>

                <p className="text-xs text-gray-300 leading-relaxed mt-4 italic">
                  "{item.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-emerald-500/40"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{item.name}</h4>
                  <div className="text-[11px] text-gray-400">{item.organization}</div>
                  <div className="text-[10px] text-emerald-400 font-medium mt-0.5">{item.contribution}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Donation Impact Tiers CTA Box */}
        <div className="mt-16 bg-gradient-to-br from-[#12121C] via-[#161626] to-[#12121C] border border-orange-500/30 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-bold text-white">Sponsor Ghanaian Youth Technology Education</h3>
            <p className="text-xs text-gray-300 mt-1">
              Supports MTN Mobile Money (MoMo), Telecel Cash, AT Money, and Visa / Mastercard
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier, idx) => (
              <div
                key={idx}
                className={`bg-[#181824] border p-6 rounded-2xl flex flex-col justify-between relative transition-all ${
                  tier.popular
                    ? 'border-orange-500 shadow-xl shadow-orange-500/10'
                    : 'border-gray-800'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white font-black text-[10px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md">
                    Most Popular Impact
                  </span>
                )}

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-black text-white">{tier.amountGhc}</span>
                    <span className="text-xs text-gray-400">({tier.amountUsd})</span>
                  </div>
                  <h4 className="text-sm font-bold text-orange-400 mt-1">{tier.title}</h4>
                  <p className="text-xs text-gray-300 mt-3 leading-relaxed">{tier.impact}</p>
                </div>

                <button
                  onClick={onOpenDonation}
                  className={`mt-6 w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/25'
                      : 'bg-[#20202E] text-gray-200 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>Donate {tier.amountGhc}</span>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Tax Deductible Official NGO Receipt Issued Immediately</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-[#181824] px-2.5 py-1 rounded border border-gray-800 font-mono text-emerald-400 text-[11px]">
                MTN MoMo: 024 123 4567
              </span>
              <button
                onClick={onOpenDonation}
                className="text-orange-400 hover:underline font-bold flex items-center gap-1"
              >
                <span>Custom Amount / Bank Transfer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

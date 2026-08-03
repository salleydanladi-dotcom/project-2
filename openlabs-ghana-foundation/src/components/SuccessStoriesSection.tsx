import React, { useState } from 'react';
import { storiesData } from '../data/mockData';
import { Story } from '../types';
import { Quote, MapPin, Award, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const SuccessStoriesSection: React.FC = () => {
  const [activeStoryIdx, setActiveStoryIdx] = useState<number>(0);
  const currentStory = storiesData[activeStoryIdx];

  const handleNext = () => {
    setActiveStoryIdx((prev) => (prev + 1) % storiesData.length);
  };

  const handlePrev = () => {
    setActiveStoryIdx((prev) => (prev === 0 ? storiesData.length - 1 : prev - 1));
  };

  return (
    <section id="stories" className="py-20 bg-[#0E0E14] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Empowerment Outcomes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ghanaian Alumni Success Stories
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            Real youth whose lives, careers, and local communities were transformed through OpenLabs Ghana Foundation's free digital skills bootcamps.
          </p>
        </div>

        {/* Featured Story Showcase Box */}
        <div className="mt-12 max-w-5xl mx-auto bg-[#13131C] border border-gray-800 rounded-2xl p-6 sm:p-10 relative shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Story Avatar Column */}
            <div className="lg:col-span-5 text-center sm:text-left">
              <div className="relative inline-block lg:block">
                <img
                  src={currentStory.image}
                  alt={currentStory.name}
                  className="w-48 h-48 sm:w-64 sm:h-64 rounded-2xl object-cover mx-auto border-2 border-orange-500/40 shadow-xl"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 right-2 sm:right-6 bg-emerald-500 text-black font-black text-xs px-3 py-1 rounded-lg shadow-lg">
                  {currentStory.year}
                </span>
              </div>
            </div>

            {/* Story Details Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <Quote className="w-10 h-10 text-orange-500/40 mb-2" />
                <p className="text-lg sm:text-xl font-bold text-white italic leading-snug">
                  "{currentStory.quote}"
                </p>

                <p className="mt-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {currentStory.fullStory}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-extrabold text-white">{currentStory.name}</h4>
                  <p className="text-xs text-orange-400 font-medium">{currentStory.role}</p>
                  <div className="flex items-center gap-3 text-[11px] text-gray-400 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-400" />
                      <span>{currentStory.region}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3 h-3 text-emerald-400" />
                      <span>{currentStory.program}</span>
                    </span>
                  </div>
                </div>

                {/* Carousel controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-xl bg-[#181824] border border-gray-700 text-gray-300 hover:text-white hover:border-orange-500 transition-colors"
                    aria-label="Previous story"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-xl bg-[#181824] border border-gray-700 text-gray-300 hover:text-white hover:border-orange-500 transition-colors"
                    aria-label="Next story"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Small Alumni Cards Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {storiesData.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveStoryIdx(idx)}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                idx === activeStoryIdx
                  ? 'bg-orange-500/15 border-orange-500 text-white ring-1 ring-orange-500/50 shadow-lg'
                  : 'bg-[#13131C] border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-gray-700"
                  referrerPolicy="no-referrer"
                />
                <div className="truncate min-w-0 flex-1">
                  <div className="text-xs font-bold text-white truncate">{s.name}</div>
                  <div className="text-[11px] text-orange-400 truncate">{s.role}</div>
                  <div className="text-[10px] text-gray-500 truncate mt-0.5">{s.region}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

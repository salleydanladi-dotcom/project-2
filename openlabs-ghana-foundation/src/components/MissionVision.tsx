import React, { useState } from 'react';
import { Target, Eye, MapPin, Building2, Users, Compass, ChevronRight, Laptop } from 'lucide-react';
import { regionalHubsData } from '../data/mockData';

export const MissionVision: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState(regionalHubsData[0]);

  return (
    <section id="mission" className="py-20 bg-[#0A0A0E] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mission & Vision Header Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-[#12121C] to-[#161626] border border-orange-500/30 p-8 rounded-2xl relative overflow-hidden shadow-xl group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all"></div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">Our Mission</span>
                <h3 className="text-2xl font-black text-white">Equipping Ghana's Next Generation</h3>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed">
              To democratize technology education across Ghana by providing world-class, practical digital training, hardware access, and innovation mentorship to young people regardless of economic background or geographic location.
            </p>

            <div className="mt-6 pt-4 border-t border-gray-800/80 grid grid-cols-2 gap-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                <span>Practical Industry Skills</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                <span>Free Hardware Support</span>
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-[#12121C] to-[#141A28] border border-blue-500/30 p-8 rounded-2xl relative overflow-hidden shadow-xl group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Our Vision</span>
                <h3 className="text-2xl font-black text-white">A Digitally Empowered Ghana</h3>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed">
              A thriving Ghana where every youth possesses the coding, analytical, and entrepreneurial tools needed to solve local challenges, create sustainable technology ventures, and lead West Africa's digital economy.
            </p>

            <div className="mt-6 pt-4 border-t border-gray-800/80 grid grid-cols-2 gap-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                <span>Gender Inclusion 50:50</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                <span>Sustainable Local Growth</span>
              </div>
            </div>
          </div>

        </div>

        {/* Interactive Regional Presence Map Section */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>National Footprint in Ghana</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              5 Regional Innovation Hubs Across Ghana
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Select a regional center to explore local student training stats, active labs, and hub leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#12121A] border border-gray-800 p-6 rounded-2xl">
            
            {/* Hub Selector List */}
            <div className="lg:col-span-5 space-y-2">
              {regionalHubsData.map((hub) => (
                <button
                  key={hub.id}
                  onClick={() => setSelectedHub(hub)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedHub.id === hub.id
                      ? 'bg-orange-500/15 border-orange-500/60 text-white shadow-lg'
                      : 'bg-[#181824] border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700'
                  }`}
                >
                  <div>
                    <div className="text-xs text-orange-400 font-bold uppercase tracking-wider">{hub.region}</div>
                    <div className="text-sm font-bold text-white mt-0.5">{hub.name}</div>
                    <div className="text-[11px] text-gray-400 mt-1">{hub.studentsTrained.toLocaleString()}+ Students Reached</div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform ${selectedHub.id === hub.id ? 'text-orange-400 translate-x-1' : 'text-gray-600'}`} />
                </button>
              ))}
            </div>

            {/* Active Selected Hub Detail Panel */}
            <div className="lg:col-span-7 bg-[#171724] border border-gray-700/80 p-6 sm:p-8 rounded-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-1 rounded-md">
                    {selectedHub.region}
                  </span>
                  <h4 className="text-xl font-black text-white mt-2">{selectedHub.name}</h4>
                </div>
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-[#12121B] p-4 rounded-xl border border-gray-800">
                  <div className="text-xs text-gray-400 flex items-center gap-1.5 mb-1">
                    <Users className="w-3.5 h-3.5 text-orange-400" />
                    <span>Total Students Trained</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white">{selectedHub.studentsTrained.toLocaleString()}</div>
                </div>

                <div className="bg-[#12121B] p-4 rounded-xl border border-gray-800">
                  <div className="text-xs text-gray-400 flex items-center gap-1.5 mb-1">
                    <Laptop className="w-3.5 h-3.5 text-blue-400" />
                    <span>Active Computer Labs</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white">{selectedHub.activeLabs} Labs</div>
                </div>
              </div>

              <div className="space-y-3 text-xs text-gray-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-200">Address: </span>
                    <span>{selectedHub.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-200">Hub Coordinators: </span>
                    <span>{selectedHub.leads}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center text-xs">
                <span className="text-gray-400">Open for youth walk-ins & school visits</span>
                <a href="#contact" className="text-orange-400 hover:underline font-bold flex items-center gap-1">
                  <span>Visit {selectedHub.region} Hub</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

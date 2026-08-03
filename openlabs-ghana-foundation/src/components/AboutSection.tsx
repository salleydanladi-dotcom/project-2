import React from 'react';
import { Cpu, Shield, Globe2, Lightbulb, Users, GraduationCap, Code2, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { teamMembersData } from '../data/mockData';
import stemLabImg from '../assets/images/ghana_stem_lab_1785643166975.jpg';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: <Code2 className="w-6 h-6 text-orange-400" />,
      title: 'Digital Skills Training',
      desc: 'Practical, project-based software development, web engineering, and digital literacy tailored to local Ghanaian job market needs.'
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-blue-400" />,
      title: 'ICT & STEM Education',
      desc: 'Collaborating with public basic and senior high schools to equip students with hands-on robotics, circuits, and problem-solving.'
    },
    {
      icon: <Users className="w-6 h-6 text-emerald-400" />,
      title: 'Youth Empowerment',
      desc: 'Building confidence, soft skills, and professional networks so young Ghanaians transition seamlessly into employment or university.'
    },
    {
      icon: <Globe2 className="w-6 h-6 text-amber-400" />,
      title: 'Community Development',
      desc: 'Deploying solar-powered mobile laptop vans to reach remote hinterland towns in the Northern, Volta, and Western regions.'
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-orange-400" />,
      title: 'Innovation & Incubator',
      desc: 'Providing seed capital, cloud tools, and legal guidance for young inventors building tech solutions for Ghanaian agriculture and health.'
    },
    {
      icon: <Cpu className="w-6 h-6 text-blue-400" />,
      title: 'Coding & AI Awareness',
      desc: 'Demystifying machine learning and generative AI for Ghanaian students to responsibly leverage AI tools for productivity.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#0E0E14] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <span>About OpenLabs Ghana Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Building West Africa's Digital Generation
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            Founded in Accra, OpenLabs Ghana Foundation is a non-profit organization registered in Ghana, dedicated to transforming lives through technology, community innovation, and equal opportunity.
          </p>
        </div>

        {/* Story & Visual Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
              <img
                src={stemLabImg}
                alt="Ghanaian students learning technology in STEM lab"
                className="w-full h-[380px] sm:h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E14] via-transparent to-transparent opacity-90"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-[#14141F]/90 backdrop-blur-md p-4 rounded-xl border border-gray-700/80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Community-First Ethos</h4>
                    <p className="text-xs text-gray-300">100% locally operated by Ghanaian technology professionals and educators.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Highlight Box */}
            <div className="hidden sm:flex absolute -bottom-5 -right-5 bg-[#181824] border border-orange-500/30 p-4 rounded-2xl shadow-2xl items-center gap-3 max-w-xs">
              <div className="text-3xl font-black text-orange-400">8+</div>
              <div className="text-xs text-gray-300">
                Years of continuous impact across Ghanaian communities
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-2xl font-bold text-white">
              Bridging the Digital Divide with Practical Solutions
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              In Ghana today, millions of bright young minds possess immense potential, yet lack access to functional computers, reliable internet, or industry-relevant technical mentorship.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              OpenLabs Ghana Foundation steps into this gap. We establish solar-powered innovation labs, provide free high-level coding bootcamps, train basic school teachers, and deliver mobile laptop vans directly to rural farming communities across West Africa.
            </p>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5 bg-[#14141E] p-3 rounded-xl border border-gray-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-white">Equal Access</h5>
                  <p className="text-[11px] text-gray-400">Targeting 50% female participation in all coding programs.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-[#14141E] p-3 rounded-xl border border-gray-800">
                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-white">Local Relevance</h5>
                  <p className="text-[11px] text-gray-400">Curriculum tailored to local African business challenges.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 6 Core Focus Area Pillars Grid */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-white">Our Strategic Focus Areas</h3>
            <p className="text-xs text-gray-400 mt-1">Holistic technical and social empowerment programs across Ghana</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-[#13131C] border border-gray-800/80 hover:border-orange-500/30 p-6 rounded-2xl transition-all hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1A1A26] border border-gray-700/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h4 className="text-base font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ghanaian Leadership & Educators Section */}
        <div className="mt-20 pt-16 border-t border-gray-800/80">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-white">Our Ghanaian Leadership Team</h3>
            <p className="text-xs text-gray-400 mt-1">Experienced technology professionals, educators, and community advocates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembersData.map((member) => (
              <div key={member.id} className="bg-[#13131C] border border-gray-800 rounded-2xl p-5 text-center group hover:border-gray-700 transition-colors">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-orange-500/40 group-hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <h4 className="mt-4 text-base font-bold text-white">{member.name}</h4>
                <div className="text-xs text-orange-400 font-medium mt-0.5">{member.role}</div>
                <p className="mt-3 text-xs text-gray-300 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

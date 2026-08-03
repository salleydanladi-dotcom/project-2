import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import heroTechImg from '../assets/images/hero_ghana_tech_1785643154632.jpg';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-3xl w-full bg-[#12121A] border border-gray-700 rounded-2xl overflow-hidden shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#181824] text-gray-300 hover:text-white border border-gray-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Screen Container */}
        <div className="relative h-72 sm:h-96 bg-black flex items-center justify-center overflow-hidden">
          <img
            src={heroTechImg}
            alt="Ghanaian youth technology training session"
            className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'scale-105 filter brightness-90' : 'filter brightness-50'}`}
            referrerPolicy="no-referrer"
          />

          {/* Playing Simulation Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

          {/* Top Banner Tag */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0D0D12]/80 backdrop-blur-md px-3 py-1 rounded-lg border border-gray-700 text-xs text-white">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            <span className="font-bold text-orange-400">DOCUMENTARY:</span>
            <span>Ghana Youth Digital Transformation</span>
          </div>

          {/* Center Play/Pause button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="z-10 w-16 h-16 rounded-full bg-orange-500/90 hover:bg-orange-500 text-white flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-current" />
            ) : (
              <Play className="w-8 h-8 fill-current ml-1" />
            )}
          </button>

          {/* Video Bottom Player Bar */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              <span>Accra Innovation Hub & Mobile Solar Lab Visits, Ghana</span>
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded bg-black/60 text-gray-300 hover:text-white"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Video Description & Call to Action */}
        <div className="p-5 bg-[#12121A] border-t border-gray-800 space-y-2">
          <h3 className="text-base font-bold text-white">
            Inside OpenLabs Ghana Foundation's Youth ICT & AI Academy
          </h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            Witness how young Ghanaians in Accra, Kumasi, and remote farming communities gain hands-on access to laptops, AI prompting skills, and software engineering mentorship to solve local challenges.
          </p>
          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-orange-500 hover:bg-orange-600"
            >
              Close Video & Return to App
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

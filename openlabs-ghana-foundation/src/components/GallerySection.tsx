import React, { useState, useEffect } from 'react';
import { galleryData } from '../data/mockData';
import { GalleryItem } from '../types';
import { Camera, MapPin, Calendar, Maximize2, X, ChevronLeft, ChevronRight, Play, Pause, Film, Sparkles, Volume2, VolumeX, FastForward, RotateCcw, Music } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFrameIdx, setActiveFrameIdx] = useState<number>(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const categories = ['All', 'Videos', 'Classrooms', 'Outreach', 'Hackathons', 'Graduation'];

  const filteredGallery = activeCategory === 'All'
    ? galleryData
    : activeCategory === 'Videos'
    ? galleryData.filter(item => item.isVideo)
    : galleryData.filter(item => item.category === activeCategory);

  const currentItem = lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  // Sound and auto-slide effect for video frames when modal is open
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentItem?.isVideo && currentItem.videoFrames && currentItem.videoFrames.length > 0 && isPlayingVideo) {
      // Start unique background soundtrack for this video if not muted
      if (!isMuted) {
        soundEngine.setMuted(false);
        soundEngine.startAmbientLoop(currentItem.id);
      }

      interval = setInterval(() => {
        setActiveFrameIdx((prev) => {
          const totalFrames = currentItem.videoFrames?.length || 1;
          if (prev + 1 >= totalFrames) {
            // Reached the end of the video: stop playback and play completion jingle
            setIsPlayingVideo(false);
            soundEngine.stopAmbientLoop();
            if (!isMuted) {
              soundEngine.playCompletionJingle();
            }
            return prev; // Stay on final frame
          }
          
          // Move to next frame
          if (!isMuted) {
            soundEngine.playTransitionChime();
          }
          return prev + 1;
        });
      }, 6000); // Slower, relaxed 6-second frame display
    } else {
      soundEngine.stopAmbientLoop();
    }

    return () => {
      clearInterval(interval);
      soundEngine.stopAmbientLoop();
    };
  }, [currentItem, isPlayingVideo, isMuted]);

  // Handle mute toggle
  const toggleMute = () => {
    const newMuteState = !isMuted;
    setIsMuted(newMuteState);
    soundEngine.setMuted(newMuteState);
  };

  // Reset frame index when switching gallery items
  const handleOpenLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setActiveFrameIdx(0);
    setIsPlayingVideo(true);
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredGallery.length - 1 : lightboxIndex - 1);
      setActiveFrameIdx(0);
      setIsPlayingVideo(true);
      if (!isMuted) soundEngine.playTransitionChime();
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredGallery.length - 1 ? 0 : lightboxIndex + 1);
      setActiveFrameIdx(0);
      setIsPlayingVideo(true);
      if (!isMuted) soundEngine.playTransitionChime();
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#0A0A0E] text-gray-200 relative border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Authentic Ghanaian Media & Video Clips</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Impact in Action Across Ghana
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            Explore animated video story reels and high-resolution media captured directly from our innovation hubs, high school STEM workshops, hackathons, and rural mobile solar outreach.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25 ring-1 ring-orange-400'
                  : 'bg-[#13131C] border border-gray-800 text-gray-300 hover:text-white hover:border-gray-700'
              }`}
            >
              {cat === 'Videos' && <Film className="w-3.5 h-3.5 text-orange-300 animate-pulse" />}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(idx)}
              className="group relative bg-[#13131C] border border-gray-800 rounded-2xl overflow-hidden cursor-pointer shadow-xl hover:border-orange-500/50 transition-all transform hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                    item.isVideo ? 'group-hover:brightness-90' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0E] via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                {/* Top Corner Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-[#0D0D12]/90 border border-gray-700 text-orange-400 text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {item.category}
                  </span>
                  {item.isVideo && (
                    <span className="bg-red-600/90 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md uppercase tracking-wider animate-pulse">
                      <Film className="w-3 h-3" /> ANIMATED VIDEO
                    </span>
                  )}
                </div>

                {/* Center Play Button for Video Items */}
                {item.isVideo ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-orange-500/90 text-white flex items-center justify-center shadow-xl border-2 border-white/80 group-hover:scale-110 group-hover:bg-orange-600 transition-all">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>
                ) : (
                  <button className="absolute top-3 right-3 p-2 rounded-lg bg-[#0D0D12]/80 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </button>
                )}

                {/* Bottom Overlay Information */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors flex items-center gap-2">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-gray-300 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-400" />
                      <span>{item.location}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-400" />
                      <span>{item.date}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / Video Story Reel Modal */}
      {currentItem && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="relative max-w-4xl w-full bg-[#12121A] border border-gray-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-40 p-2 rounded-full bg-[#181824]/90 text-gray-300 hover:text-white border border-gray-700 shadow-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-[#181824]/90 hover:bg-[#181824] text-white border border-gray-700 shadow-2xl"
              title="Previous Story"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-[#181824]/90 hover:bg-[#181824] text-white border border-gray-700 shadow-2xl"
              title="Next Story"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Media Area */}
            <div className="max-h-[70vh] min-h-[380px] sm:min-h-[460px] overflow-hidden flex items-center justify-center bg-gray-950 relative">
              {currentItem.isVideo && currentItem.videoFrames && currentItem.videoFrames.length > 0 ? (
                <div className="w-full h-full relative flex items-center justify-center bg-gray-950">
                  
                  {/* Segmented Story Auto-Slide Progress Bars */}
                  <div className="absolute top-3 left-4 right-16 z-30 flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                    {currentItem.videoFrames.map((_, fIdx) => (
                      <div
                        key={fIdx}
                        onClick={() => {
                          setActiveFrameIdx(fIdx);
                          setIsPlayingVideo(true);
                        }}
                        className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden cursor-pointer"
                      >
                        <div
                          className={`h-full bg-orange-500 transition-all duration-300 ${
                            fIdx < activeFrameIdx
                              ? 'w-full'
                              : fIdx === activeFrameIdx
                              ? isPlayingVideo
                                ? 'w-full transition-[width] duration-[6000ms] ease-linear'
                                : 'w-1/2'
                              : 'w-0'
                          }`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Active Animated Image Frame */}
                  <div className="relative w-full h-[380px] sm:h-[460px] overflow-hidden">
                    <img
                      key={activeFrameIdx}
                      src={currentItem.videoFrames[activeFrameIdx].image}
                      alt={currentItem.videoFrames[activeFrameIdx].caption}
                      className={`w-full h-full object-cover transition-all duration-1000 ease-out transform ${
                        isPlayingVideo ? 'scale-105 brightness-105' : 'scale-100 brightness-90'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20"></div>
                  </div>

                  {/* Live Animated Audio & Voiceover Indicator */}
                  <div className="absolute top-12 left-6 z-30 flex items-center gap-2.5 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-orange-500/40 shadow-lg">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-[11px] font-bold text-white tracking-wide uppercase">
                      Animated Slide Reel • Frame {activeFrameIdx + 1} of {currentItem.videoFrames.length}
                    </span>
                    {isPlayingVideo && (
                      <div className="flex items-end gap-0.5 h-3 ml-1">
                        <span className="w-1 bg-orange-400 animate-[bounce_1s_infinite_100ms] h-full rounded-full"></span>
                        <span className="w-1 bg-orange-400 animate-[bounce_1s_infinite_300ms] h-2/3 rounded-full"></span>
                        <span className="w-1 bg-orange-400 animate-[bounce_1s_infinite_200ms] h-3/4 rounded-full"></span>
                      </div>
                    )}
                  </div>

                  {/* Mute/Unmute Audio Button */}
                  <button
                    onClick={toggleMute}
                    className="absolute top-12 right-16 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-white border border-gray-700 hover:border-orange-500 transition-all shadow-xl"
                    title={isMuted ? 'Unmute Highlife & Chime Audio' : 'Mute Sound'}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4 text-gray-400" />
                        <span className="text-[10px] font-semibold text-gray-400">Sound Off</span>
                      </>
                    ) : (
                      <>
                        <Music className="w-4 h-4 text-orange-400 animate-bounce" />
                        <span className="text-[10px] font-bold text-orange-300">Sound On</span>
                      </>
                    )}
                  </button>

                  {/* Play / Pause / Replay Center Button */}
                  <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                    <button
                      onClick={() => {
                        const isAtEnd = activeFrameIdx >= (currentItem.videoFrames?.length || 1) - 1;
                        if (isAtEnd && !isPlayingVideo) {
                          // Restart from frame 0
                          setActiveFrameIdx(0);
                          setIsPlayingVideo(true);
                        } else {
                          setIsPlayingVideo(!isPlayingVideo);
                        }
                      }}
                      className="pointer-events-auto w-16 h-16 rounded-full bg-orange-500/90 hover:bg-orange-600 text-white flex items-center justify-center shadow-2xl border-2 border-white/90 transition-all transform hover:scale-110 active:scale-95"
                      title={
                        activeFrameIdx >= (currentItem.videoFrames?.length || 1) - 1 && !isPlayingVideo
                          ? 'Replay Video'
                          : isPlayingVideo
                          ? 'Pause'
                          : 'Play'
                      }
                    >
                      {activeFrameIdx >= (currentItem.videoFrames?.length || 1) - 1 && !isPlayingVideo ? (
                        <RotateCcw className="w-7 h-7" />
                      ) : isPlayingVideo ? (
                        <Pause className="w-7 h-7 fill-white" />
                      ) : (
                        <Play className="w-7 h-7 fill-white ml-0.5" />
                      )}
                    </button>
                  </div>

                  {/* Frame Caption Banner Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-30 bg-black/80 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-gray-800 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-spin" />
                      <span className="text-[11px] font-bold uppercase text-orange-400 tracking-wider">
                        {currentItem.title} — Highlight Scene
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-white font-medium">
                      {currentItem.videoFrames[activeFrameIdx].caption}
                    </p>
                  </div>

                </div>
              ) : (
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            {/* Modal Footer Info */}
            <div className="p-5 sm:p-6 bg-[#12121A] border-t border-gray-800">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider bg-orange-950/40 border border-orange-500/30 px-2.5 py-0.5 rounded-md">
                    {currentItem.category}
                  </span>
                  {currentItem.isVideo && (
                    <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                      <Film className="w-3.5 h-3.5" /> Auto-Sliding Animated Video Reel
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    <span>{currentItem.location}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{currentItem.date}</span>
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                {currentItem.title}
              </h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">{currentItem.description}</p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};



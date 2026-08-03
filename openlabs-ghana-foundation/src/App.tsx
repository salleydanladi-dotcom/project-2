import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MissionVision } from './components/MissionVision';
import { ProgrammesSection } from './components/ProgrammesSection';
import { GallerySection } from './components/GallerySection';
import { SuccessStoriesSection } from './components/SuccessStoriesSection';
import { DonorSection } from './components/DonorSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DonationModal } from './components/DonationModal';
import { VideoModal } from './components/VideoModal';
import { Heart } from 'lucide-react';

export default function App() {
  const [donationModalOpen, setDonationModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'mission', 'programmes', 'gallery', 'stories', 'donors', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0E] text-gray-100 font-sans selection:bg-orange-500 selection:text-white relative">
      {/* Navbar */}
      <Header
        onOpenDonation={() => setDonationModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Sections */}
      <main>
        <Hero
          onOpenDonation={() => setDonationModalOpen(true)}
          onOpenVideo={() => setVideoModalOpen(true)}
        />
        <AboutSection />
        <MissionVision />
        <ProgrammesSection />
        <GallerySection />
        <SuccessStoriesSection />
        <DonorSection onOpenDonation={() => setDonationModalOpen(true)} />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenDonation={() => setDonationModalOpen(true)} />

      {/* Mobile Floating Sticky Donation Button */}
      <div className="sm:hidden fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setDonationModalOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full text-xs font-black text-white bg-gradient-to-r from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/50 border border-orange-400/50 animate-bounce"
        >
          <Heart className="w-4 h-4 fill-white text-white" />
          <span>Donate (MoMo)</span>
        </button>
      </div>

      {/* Modals */}
      <DonationModal
        isOpen={donationModalOpen}
        onClose={() => setDonationModalOpen(false)}
      />

      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />
    </div>
  );
}

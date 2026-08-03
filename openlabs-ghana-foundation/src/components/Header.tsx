import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, Phone, Mail, MapPin, ChevronRight, Globe, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenDonation: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDonation, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Mission & Vision', href: '#mission' },
    { name: 'Programmes', href: '#programmes' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Success Stories', href: '#stories' },
    { name: 'Donor Wall', href: '#donors' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Info Bar */}
      <div className="bg-[#09090D] border-b border-gray-800/60 text-xs text-gray-400 py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              <span>+233 24 123 4567</span>
            </span>
            <span className="hidden md:inline text-gray-700">|</span>
            <span className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>info@openlabsghana.org</span>
            </span>
            <span className="hidden lg:inline text-gray-700">|</span>
            <span className="hidden lg:flex items-center gap-1.5 text-gray-400">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Accra • Kumasi • Tamale • Takoradi • Ho</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              🇬🇭 Registered Ghanaian NGO
            </span>
            <span className="text-gray-500 text-[11px] hidden sm:inline">NGO Reg: GHA-89241</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0D0D12]/95 backdrop-blur-md border-b border-gray-800/80 py-3 shadow-2xl'
            : 'bg-[#0D0D12]/80 backdrop-blur-sm border-b border-gray-800/40 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Matching Uploaded Aesthetic */}
          <a href="#home" className="flex items-center gap-1.5 group">
            <div className="flex items-baseline font-bold text-2xl tracking-tight">
              <span className="text-orange-500 font-extrabold group-hover:text-orange-400 transition-colors">
                Open
              </span>
              <span className="text-orange-500 mx-1 text-lg font-black tracking-tighter">
                &gt;&gt;
              </span>
              <span className="text-white font-bold group-hover:text-gray-200 transition-colors">
                Labs
              </span>
            </div>
            <div className="h-5 w-[1px] bg-gray-700 mx-1.5"></div>
            <span className="text-[11px] font-black text-orange-400 tracking-widest uppercase bg-orange-950/40 border border-orange-500/30 px-1.5 py-0.5 rounded">
              GHANA
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1 bg-[#13131C]/80 border border-gray-800/80 p-1.5 rounded-full">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-500 text-white font-semibold shadow-lg shadow-orange-500/25'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenDonation}
              className="relative inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all transform active:scale-95"
            >
              <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
              <span>Donate Now</span>
              <span className="bg-white/20 text-[10px] px-1.5 py-0.5 rounded font-mono">
                MoMo/Card
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenDonation}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-orange-500 shadow-md"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Donate</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-300 hover:text-white bg-[#181824] border border-gray-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-orange-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0D0D12]/98 border-b border-gray-800 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-gray-200 bg-[#14141E] border border-gray-800 hover:border-orange-500/40 hover:text-orange-400 transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-gray-800/80 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Donate via MTN MoMo / Telecel / Card</span>
            </button>
            <p className="text-center text-[11px] text-gray-400 mt-1">
              Supports local Ghanaian Mobile Money & international cards
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

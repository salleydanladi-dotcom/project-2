import React, { useState } from 'react';
import { Heart, Mail, Phone, MapPin, Send, CheckCircle2, Globe, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenDonation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDonation }) => {
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3500);
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07070A] text-gray-400 text-xs border-t border-gray-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center gap-1.5 group">
              <div className="flex items-baseline font-bold text-2xl tracking-tight">
                <span className="text-orange-500 font-extrabold">Open</span>
                <span className="text-orange-500 mx-1 text-lg font-black tracking-tighter">&gt;&gt;</span>
                <span className="text-white font-bold">Labs</span>
              </div>
              <div className="h-5 w-[1px] bg-gray-700 mx-1.5"></div>
              <span className="text-[11px] font-black text-orange-400 tracking-widest uppercase bg-orange-950/40 border border-orange-500/30 px-1.5 py-0.5 rounded">
                GHANA
              </span>
            </a>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Empowering Ghana's youth through practical digital skills, ICT education, coding bootcamps, and community STEM innovation hubs across 5 regions.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onOpenDonation}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Donate via MoMo / Card</span>
              </button>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-orange-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#mission" className="hover:text-orange-400 transition-colors">Mission & Vision</a></li>
              <li><a href="#programmes" className="hover:text-orange-400 transition-colors">Our Programmes</a></li>
              <li><a href="#gallery" className="hover:text-orange-400 transition-colors">Ghana Gallery</a></li>
              <li><a href="#stories" className="hover:text-orange-400 transition-colors">Success Stories</a></li>
              <li><a href="#donors" className="hover:text-orange-400 transition-colors">Donor Wall</a></li>
              <li><a href="#contact" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Ghana Offices Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Ghana Regional Hubs</h4>
            <div className="space-y-2 text-gray-400">
              <div>
                <strong className="text-gray-200 block">Accra Main Center:</strong>
                Ring Road Central, Accra
              </div>
              <div>
                <strong className="text-gray-200 block">Kumasi STEM Lab:</strong>
                Adum, Ashanti Region
              </div>
              <div>
                <strong className="text-gray-200 block">Tamale Digital Hub:</strong>
                Education Ridge, Northern Region
              </div>
              <div className="text-orange-400 font-medium">
                Helpline: +233 24 123 4567
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Ghana Impact Newsletter</h4>
            <p className="text-gray-400 text-xs">
              Subscribe for quarterly updates on rural laptop van deployments and bootcamp graduation dates.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed! Medaase (Thank you).</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-[#13131C] border border-gray-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-orange-500 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Subscribe to Updates</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[11px]">
          <div>
            © 2026 OpenLabs Ghana Foundation. Registered NGO in Ghana (GHA-89241). All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-gray-400">Social:</span>
            <span className="text-gray-300 hover:text-orange-400 cursor-pointer">X (Twitter)</span>
            <span className="text-gray-300 hover:text-orange-400 cursor-pointer">LinkedIn</span>
            <span className="text-gray-300 hover:text-orange-400 cursor-pointer">Facebook</span>
            <span className="text-gray-300 hover:text-orange-400 cursor-pointer">YouTube</span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-[#14141F] hover:bg-gray-800 text-gray-300 border border-gray-800 ml-2"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

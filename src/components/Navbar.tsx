import React, { useEffect, useState } from 'react';
import { Phone, CalendarHeart, Menu, X } from 'lucide-react';
import { AyurSpaLogo } from './AyurSpaLogo';
import { SPA_CONTACT } from '../data/spaContent';

interface NavbarProps {
  onNavigate: (id: string) => void;
  onOpenBooking: (treatmentId?: string) => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'rituals', label: 'Treatments' },
  { id: 'sanctuary', label: 'Gallery' },
  { id: 'journal', label: 'Journal & FAQ' },
  { id: 'visit', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenBooking,
  activeSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF7F1]/92 backdrop-blur-md border-b border-[#0F4A1E]/12 py-2.5 shadow-[0_8px_30px_rgba(24,33,26,0.06)]'
          : 'bg-[#FAF7F1]/75 backdrop-blur-sm border-b border-[#0F4A1E]/5 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleLink('hero')}
          className="focus:outline-none text-left group cursor-pointer"
          aria-label="Coorg Ayur Spa Home"
        >
          <AyurSpaLogo
            variant="horizontal"
            size="sm"
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        {/* Calm Light Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLink(link.id)}
                className={`relative text-[11px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer py-1 ${
                  isActive
                    ? 'text-[#0F4A1E]'
                    : 'text-[#4A574D] hover:text-[#0F4A1E]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F4A1E] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={SPA_CONTACT.phoneMobileHref}
            className="hidden xl:inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#18211A] hover:text-[#0F4A1E] transition-colors pr-1 font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#0F4A1E]" />
            <span>{SPA_CONTACT.phoneMobileDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#0F4A1E] hover:bg-[#18602A] text-white text-[11px] tracking-[0.2em] uppercase font-medium transition-all duration-300 shadow-[0_6px_18px_rgba(15,74,30,0.22)] cursor-pointer"
          >
            <CalendarHeart className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Book Now</span>
            <span className="sm:hidden">Book</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2 rounded-full border border-[#0F4A1E]/20 text-[#0F4A1E] bg-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2.5 mx-4 rounded-2xl bg-white/98 backdrop-blur-xl border border-[#0F4A1E]/15 p-5 shadow-xl">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLink(link.id)}
                className="text-left py-2 text-xs tracking-[0.22em] uppercase text-[#18211A] border-b border-[#0F4A1E]/10 last:border-0 font-medium"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 flex items-center justify-between text-xs text-[#0F4A1E] font-medium">
              <a href={SPA_CONTACT.phoneMobileHref} className="inline-flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" />
                {SPA_CONTACT.phoneMobileDisplay}
              </a>
              <span className="text-[10px] tracking-[0.14em] uppercase text-[#4A574D]">
                8 AM – 8 PM
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

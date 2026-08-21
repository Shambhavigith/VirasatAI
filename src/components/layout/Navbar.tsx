import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Sparkles, Search, Mic, Upload, BarChart3, Menu, X, Landmark } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { LanguageSelector } from './LanguageSelector';

interface NavbarProps {
  currentLanguage?: string;
  onLanguageChange?: (lang: any) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAiConnected, setIsAiConnected] = useState<boolean | null>(null);
  const location = useLocation();
  const { t, languageInfo } = useLanguage();

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setIsAiConnected(Boolean(data.isAiConnected)))
      .catch(() => setIsAiConnected(false));
  }, []);

  const navLinks = [
    { path: '/', labelKey: 'nav.home', defaultLabel: 'Home', icon: Landmark },
    { path: '/explore', labelKey: 'nav.explore', defaultLabel: 'Explore India', icon: Compass },
    { path: '/ai-guide', labelKey: 'nav.aiGuide', defaultLabel: 'AI Heritage Guide', icon: Sparkles, badge: 'AI' },
    { path: '/search', labelKey: 'nav.search', defaultLabel: 'Heritage Search', icon: Search },
    { path: '/oral-history', labelKey: 'nav.oralHistory', defaultLabel: 'Oral History', icon: Mic },
    { path: '/contribute', labelKey: 'nav.contribute', defaultLabel: 'Contribute', icon: Upload },
    { path: '/dashboard', labelKey: 'nav.dashboard', defaultLabel: 'Dashboard', icon: BarChart3 },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#D4C5B0] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center gap-3 group" id="navbar-brand-logo">
            <div className="w-10 h-10 rounded-xl bg-[#7A1C28] flex items-center justify-center text-[#D4AF37] shadow-sm ring-1 ring-[#D4AF37]/30 transition-transform group-hover:scale-105">
              <span className="font-heading text-xl font-bold tracking-wider">वि</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-lg sm:text-xl font-bold text-[#7A1C28] tracking-tight">
                  Virasat AI
                </span>
                <span className="text-[10px] font-sans uppercase font-bold tracking-wider bg-[#D4AF37]/20 text-[#7A1C28] px-1.5 py-0.5 rounded">
                  SIH
                </span>
              </div>
              <span className="text-[10px] font-serif-body text-[#57534E] -mt-0.5 hidden sm:block">
                Digital Heritage Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navLinks.map(link => {
              const Icon = link.icon;
              const active = isActive(link.path);
              const label = t(link.labelKey, link.defaultLabel);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#7A1C28] text-[#FAF7F2] shadow-xs'
                      : 'text-[#292524] hover:text-[#7A1C28] hover:bg-[#EADBCE]/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#D4AF37]' : 'text-[#7A1C28]'}`} />
                  <span>{label}</span>
                  {link.badge && (
                    <span
                      className={`text-[9px] font-mono px-1 py-0.2 rounded-full ${
                        active
                          ? 'bg-[#D4AF37] text-[#1C1917] font-bold'
                          : 'bg-[#7A1C28]/10 text-[#7A1C28] font-bold'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Section: Language Selector, AI Status & Primary Button */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* AI Connectivity Badge */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border border-[#D4C5B0] bg-white/70 shadow-2xs"
              title={
                isAiConnected
                  ? 'Gemini 3.7 Flash Active (Server-side API Connected)'
                  : 'Virasat AI Grounded Local Engine Active'
              }
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isAiConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                }`}
              />
              <span className="text-[#44403C] font-medium hidden md:inline">
                {isAiConnected ? t('messages.aiConnected', 'AI Connected') : t('messages.demoEngine', 'Demo Engine')}
              </span>
            </div>

            {/* Indian Language Switcher Popover */}
            <LanguageSelector />

            {/* Primary Action Button */}
            <Link
              to="/explore"
              id="nav-explore-heritage-btn"
              className="px-3.5 py-2 bg-[#7A1C28] hover:bg-[#5A121D] text-[#FAF7F2] text-xs font-bold rounded-xl shadow-sm border border-[#D4AF37]/30 transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              {t('buttons.exploreHeritage', 'Explore Heritage')}
            </Link>
          </div>

          {/* Mobile Menu Toggle & Compact Language Switcher */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageSelector compact />

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-[#7A1C28] hover:bg-[#EADBCE]/60"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-b border-[#D4C5B0] bg-[#FAF7F2] px-4 pt-2 pb-6 space-y-2 shadow-lg animate-in fade-in duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-[#D4C5B0]/60 mb-2">
            <div className="flex items-center gap-1.5 text-xs font-mono">
              <span
                className={`w-2 h-2 rounded-full ${
                  isAiConnected ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              <span>{isAiConnected ? '🟢 AI Connected' : '🟡 Demo Engine'}</span>
            </div>
            <Link
              to="/ai-guide"
              onClick={() => setIsOpen(false)}
              className="text-xs font-bold text-[#7A1C28] underline"
            >
              {t('buttons.askAiGuide', 'Ask AI Guide')} →
            </Link>
          </div>

          {navLinks.map(link => {
            const Icon = link.icon;
            const active = isActive(link.path);
            const label = t(link.labelKey, link.defaultLabel);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold ${
                  active
                    ? 'bg-[#7A1C28] text-white'
                    : 'text-[#292524] hover:bg-[#EADBCE]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${active ? 'text-[#D4AF37]' : 'text-[#7A1C28]'}`} />
                  <span>{label}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#D4AF37] text-black font-bold">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-2">
            <Link
              to="/explore"
              onClick={() => setIsOpen(false)}
              className="w-full block text-center py-2.5 bg-[#7A1C28] text-white font-bold text-sm rounded-xl shadow-xs"
            >
              {t('buttons.exploreHeritage', 'Explore Heritage')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

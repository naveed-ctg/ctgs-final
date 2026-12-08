import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight,
  Globe,
  TrendingUp,
  Briefcase,
  Building2,
  Users2
} from 'lucide-react';
import { PageId } from '../types';
import { getRoutePath } from '../seoConfig';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const handleNav = (page: PageId, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey)) {
      return; // allow opening in new tab
    }
    if (e) {
      e.preventDefault();
    }
    onNavigate(page);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#071B35] border-b border-[#031426] shadow-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Title */}
          <a
            href="/"
            onClick={(e) => handleNav('home', e)}
            className="flex items-center space-x-3.5 group text-left cursor-pointer focus:outline-none"
            aria-label="CTrustGlobal Home"
          >
            <div className="w-12 h-12 rounded-[6px] overflow-hidden bg-white/5 border border-white/10 p-1 flex items-center justify-center group-hover:border-[#C9A15A]/60 transition-colors">
              <img
                src="/assets/CTG-Investments-Logo-Final1.png"
                alt="CTrustGlobal Logo"
                className="w-full h-full object-contain filter brightness-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-serif text-xl sm:text-2xl text-white tracking-wide font-normal">
                  CTrustGlobal
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-300 tracking-wider font-sans font-light hidden sm:block">
                International Strategy | Investment | Economic Development
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-xs font-medium text-slate-200">
            
            {/* Home */}
            <a
              href="/"
              onClick={(e) => handleNav('home', e)}
              id="nav-link-home"
              className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'text-[#C9A15A] font-semibold'
                  : 'text-slate-200 hover:text-[#C9A15A]'
              }`}
            >
              Home
            </a>

            {/* About Us */}
            <a
              href="/about"
              onClick={(e) => handleNav('about', e)}
              id="nav-link-about"
              className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer ${
                currentPage === 'about'
                  ? 'text-[#C9A15A] font-semibold'
                  : 'text-slate-200 hover:text-[#C9A15A]'
              }`}
            >
              About Us
            </a>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                onMouseEnter={() => setServicesDropdownOpen(true)}
                id="nav-link-services"
                className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer flex items-center space-x-1 ${
                  currentPage === 'services' || currentPage === 'invest'
                    ? 'text-[#C9A15A] font-semibold'
                    : 'text-slate-200 hover:text-[#C9A15A]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#C9A15A] transition-transform" />
              </button>

              {/* Dropdown Menu */}
              <div 
                onMouseLeave={() => setServicesDropdownOpen(false)}
                className={`absolute left-0 top-full mt-1 w-64 bg-[#031426] border border-[#182334] rounded-[6px] shadow-2xl py-2 transition-all duration-200 ${
                  servicesDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                }`}
              >
                <a
                  href="/services"
                  onClick={(e) => handleNav('services', e)}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#071B35] text-slate-200 hover:text-[#C9A15A] text-xs flex items-center space-x-2.5 transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#C9A15A]" />
                  <span>Strategic Advisory</span>
                </a>
                <a
                  href="/invest"
                  onClick={(e) => handleNav('invest', e)}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#071B35] text-slate-200 hover:text-[#C9A15A] text-xs flex items-center space-x-2.5 transition-colors cursor-pointer"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-[#C9A15A]" />
                  <span>Investment & Development</span>
                </a>
                <a
                  href="/services"
                  onClick={(e) => handleNav('services', e)}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#071B35] text-slate-200 hover:text-[#C9A15A] text-xs flex items-center space-x-2.5 transition-colors cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#C9A15A]" />
                  <span>International Business</span>
                </a>
                <a
                  href="/services"
                  onClick={(e) => handleNav('services', e)}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#071B35] text-slate-200 hover:text-[#C9A15A] text-xs flex items-center space-x-2.5 transition-colors cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#C9A15A]" />
                  <span>Economic Development</span>
                </a>
                <a
                  href="/services"
                  onClick={(e) => handleNav('services', e)}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#071B35] text-slate-200 hover:text-[#C9A15A] text-xs flex items-center space-x-2.5 transition-colors cursor-pointer"
                >
                  <Users2 className="w-3.5 h-3.5 text-[#C9A15A]" />
                  <span>Global Partnerships</span>
                </a>
              </div>
            </div>

            {/* Global Mobility */}
            <a
              href="/mobility"
              onClick={(e) => handleNav('mobility', e)}
              id="nav-link-mobility"
              className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer ${
                currentPage === 'mobility'
                  ? 'text-[#C9A15A] font-semibold'
                  : 'text-slate-200 hover:text-[#C9A15A]'
              }`}
            >
              Global Mobility
            </a>

            {/* Meet CEO */}
            <a
              href="/ceo"
              onClick={(e) => handleNav('ceo', e)}
              id="nav-link-ceo"
              className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer ${
                currentPage === 'ceo'
                  ? 'text-[#C9A15A] font-semibold'
                  : 'text-slate-200 hover:text-[#C9A15A]'
              }`}
            >
              Meet CEO
            </a>

            {/* Insights */}
            <a
              href="/insights"
              onClick={(e) => handleNav('insights', e)}
              id="nav-link-insights"
              className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer ${
                currentPage === 'insights'
                  ? 'text-[#C9A15A] font-semibold'
                  : 'text-slate-200 hover:text-[#C9A15A]'
              }`}
            >
              Insights
            </a>

            {/* Contact Us */}
            <a
              href="/contact"
              onClick={(e) => handleNav('contact', e)}
              id="nav-link-contact"
              className={`px-3 py-2 rounded-[4px] transition-colors cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-[#C9A15A] font-semibold'
                  : 'text-slate-200 hover:text-[#C9A15A]'
              }`}
            >
              Contact Us
            </a>
          </nav>

          {/* Action CTA Button: "Talk to an Expert ->" */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => onOpenConsultation('Executive Inquiry')}
              id="nav-talk-to-expert-btn"
              className="px-5 py-2.5 border border-[#C9A15A] hover:bg-[#C9A15A] text-white hover:text-[#071B35] rounded-[4px] text-xs font-medium tracking-wide transition-all duration-200 flex items-center space-x-2 group cursor-pointer shadow-sm"
            >
              <span>Talk to an Expert</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A] group-hover:text-[#071B35] group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-nav-toggle-btn"
              className="p-2 rounded-[6px] text-slate-300 hover:text-white hover:bg-[#031426] focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#031426] border-b border-[#182334] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200">
          <a
            href="/"
            onClick={(e) => handleNav('home', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'home' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Home
          </a>
          <a
            href="/about"
            onClick={(e) => handleNav('about', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'about' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            About Us
          </a>
          <a
            href="/services"
            onClick={(e) => handleNav('services', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'services' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Strategic Advisory
          </a>
          <a
            href="/invest"
            onClick={(e) => handleNav('invest', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'invest' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Investment & Development
          </a>
          <a
            href="/mobility"
            onClick={(e) => handleNav('mobility', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'mobility' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Global Mobility
          </a>
          <a
            href="/ceo"
            onClick={(e) => handleNav('ceo', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'ceo' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Meet CEO (Dr. Aly El Dakroury)
          </a>
          <a
            href="/insights"
            onClick={(e) => handleNav('insights', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'insights' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Insights
          </a>
          <a
            href="/contact"
            onClick={(e) => handleNav('contact', e)}
            className={`block w-full text-left px-3 py-2 rounded-[4px] text-sm ${currentPage === 'contact' ? 'text-[#C9A15A] font-semibold bg-[#071B35]' : 'text-slate-200'}`}
          >
            Contact Us
          </a>

          <div className="pt-4 border-t border-[#182334]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('Mobile Menu Inquiry');
              }}
              className="w-full py-3 bg-[#C9A15A] hover:bg-[#D9B873] text-white font-medium rounded-[4px] text-xs flex items-center justify-center space-x-2"
            >
              <span>Talk to an Expert</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

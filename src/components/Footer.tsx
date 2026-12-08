import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Linkedin, 
  Twitter, 
  Youtube, 
  Instagram,
  ArrowUp
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
  onOpenLegalModal: (type: 'privacy' | 'terms' | 'aml' | 'cookies') => void;
  onOpenCeoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenLegalModal,
  onOpenCeoModal
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#031426] border-t border-[#182334] text-slate-300 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        {/* Main 6-Column Grid matching the mockup */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6 text-left mb-16">
          
          {/* Col 1: Brand & Socials */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/assets/CTG-Investments-Logo-Final1.png" 
                alt="CTrustGlobal Investments Official Seal" 
                className="w-10 h-10 object-contain filter drop-shadow-md"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif text-lg text-white tracking-wide">
                CTrustGlobal
              </span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              International Strategy | Investment | Economic Development | Global Partnerships | Global Mobility
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="LinkedIn"
                className="w-7 h-7 rounded-full bg-[#071B35] border border-[#182334] flex items-center justify-center text-slate-400 hover:text-[#C9A15A] hover:border-[#C9A15A]/40 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://x.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="X (Twitter)"
                className="w-7 h-7 rounded-full bg-[#071B35] border border-[#182334] flex items-center justify-center text-slate-400 hover:text-[#C9A15A] hover:border-[#C9A15A]/40 transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="YouTube"
                className="w-7 h-7 rounded-full bg-[#071B35] border border-[#182334] flex items-center justify-center text-slate-400 hover:text-[#C9A15A] hover:border-[#C9A15A]/40 transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Instagram"
                className="w-7 h-7 rounded-full bg-[#071B35] border border-[#182334] flex items-center justify-center text-slate-400 hover:text-[#C9A15A] hover:border-[#C9A15A]/40 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: COMPANY */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li>
                <a 
                  href="/about" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('about'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="/ceo" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('ceo'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Meet CEO
                </a>
              </li>
              <li>
                <a 
                  href="/insights" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('insights'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Insights
                </a>
              </li>
              <li>
                <a 
                  href="/contact" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('contact'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SERVICES */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li>
                <a 
                  href="/services" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('services'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Strategic Advisory
                </a>
              </li>
              <li>
                <a 
                  href="/invest" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('invest'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Investments & Development
                </a>
              </li>
              <li>
                <a 
                  href="/services" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('services'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  International Business
                </a>
              </li>
              <li>
                <a 
                  href="/services" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('services'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Economic Development
                </a>
              </li>
              <li>
                <a 
                  href="/services" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('services'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Global Partnerships
                </a>
              </li>
              <li>
                <a 
                  href="/mobility" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('mobility'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Global Mobility
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: GLOBAL MOBILITY */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">
              Global Mobility
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li>
                <a 
                  href="/mobility" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('mobility'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Citizenship by Investment
                </a>
              </li>
              <li>
                <a 
                  href="/mobility" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('mobility'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Residency by Investment
                </a>
              </li>
              <li>
                <a 
                  href="/mobility" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('mobility'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Golden Visa Programs
                </a>
              </li>
              <li>
                <a 
                  href="/mobility" 
                  onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onNavigate('mobility'); } }} 
                  className="hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Global Mobility Advisory
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: LEGAL */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">
              Legal
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li>
                <button onClick={() => onOpenLegalModal('privacy')} className="hover:text-[#C9A15A] transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('terms')} className="hover:text-[#C9A15A] transition-colors cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('cookies')} className="hover:text-[#C9A15A] transition-colors cursor-pointer">
                  Cookie Notice
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('aml')} className="hover:text-[#C9A15A] transition-colors cursor-pointer">
                  AML / KYC Disclosure
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('terms')} className="hover:text-[#C9A15A] transition-colors cursor-pointer">
                  Legal Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Col 6: CONTACT */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <div className="space-y-2 text-[11px] text-slate-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C9A15A] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.contacts.uae.city}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                <a href={`tel:${COMPANY_INFO.contacts.uae.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#C9A15A] transition-colors">
                  {COMPANY_INFO.contacts.uae.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.contacts.uae.email}`} className="hover:text-[#C9A15A] transition-colors">
                  {COMPANY_INFO.contacts.uae.email}
                </a>
              </div>
              <div className="pt-2 border-t border-[#182334] text-[10px] text-slate-400">
                <p className="text-white font-medium">Canada Corporate:</p>
                <p>{COMPANY_INFO.contacts.canada.address}</p>
                <p>{COMPANY_INFO.contacts.canada.phone}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar matching mockup */}
        <div className="pt-8 border-t border-[#182334] flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 space-y-4 sm:space-y-0">
          <div>
            © 2026 CTrustGlobal. All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <span className="font-semibold text-slate-300">CTGS.ca</span>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1.5 text-slate-400 hover:text-[#C9A15A] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

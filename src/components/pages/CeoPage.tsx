import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Award, 
  Globe2, 
  Building2, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink, 
  Quote, 
  ShieldCheck, 
  Compass, 
  Sparkles,
  Layers,
  Calendar,
  Share2,
  Mic,
  Briefcase
} from 'lucide-react';
import { COMPANY_INFO, CEO_BOOKS } from '../../data/companyData';
import { PageId, BookItem } from '../../types';

interface CeoPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectBook: (book: BookItem) => void;
}

export const CeoPage: React.FC<CeoPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectBook
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<'all' | 'English' | 'Arabic'>('all');
  const [copiedLink, setCopiedLink] = useState(false);

  const filteredBooks = CEO_BOOKS.filter(book => {
    if (selectedLanguage === 'all') return true;
    return book.language === selectedLanguage;
  });

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans selection:bg-[#C9A15A] selection:text-white">
      
      {/* 1. INSTITUTIONAL HERO SECTION */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-[#031426] relative overflow-hidden">
        {/* Subtle geometric background accents */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C9A15A_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 text-xs text-slate-300">
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => onNavigate('home')} 
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <button 
                onClick={() => onNavigate('about')} 
                className="hover:text-white transition-colors cursor-pointer"
              >
                About
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[#C9A15A] font-medium">Leadership · Dr. Aly El Dakroury</span>
            </div>

            <button
              onClick={handleShare}
              className="hidden sm:flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors text-xs cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? 'Link Copied' : 'Share Profile'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold tracking-widest uppercase text-[#C9A15A]">
                  Founder & Chief Executive Officer
                </span>
                <span className="text-slate-500" aria-hidden="true">·</span>
                <span className="text-xs text-slate-300">CTrustGlobal Canada & International</span>
              </div>

              <div className="space-y-2">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-tight">
                  Dr. Aly El Dakroury
                </h1>
                <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light leading-relaxed">
                  Entrepreneur · Investor · Strategic Consultant · Author
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light max-w-2xl">
                With more than three decades of international experience spanning entrepreneurship, investment, development, strategic partnerships and global mobility, Dr. Aly El Dakroury has guided sovereign institutions, corporate leaders, and global families in navigating complex cross-border frontiers.
              </p>

              {/* Core Credential Chips */}
              <div className="p-4 bg-white/5 backdrop-blur-xs rounded-lg border border-white/10 space-y-2 text-xs text-slate-200">
                <div className="flex items-start space-x-2">
                  <Award className="w-4 h-4 text-[#C9A15A] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Appointed Advisor to the Government of Dominica (2016)</strong> for Middle East investment and economic development initiatives.
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9A15A] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Associate Member of CMC-Ontario</strong> & Member of the <strong className="text-white">Egypt-Canada Business Council</strong>.
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenConsultation('Direct Strategic Dialogue with Dr. Aly El Dakroury')}
                  className="px-6 py-3.5 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-md text-xs sm:text-sm flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <span>Request Strategic Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#publications"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-medium rounded-md text-xs sm:text-sm flex items-center space-x-2 border border-white/20 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#C9A15A]" />
                  <span>Explore Authored Books</span>
                </a>
              </div>

            </div>

            {/* Right Visual Column: High-Res Portrait Frame (5 cols) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-xl overflow-hidden border border-[#C9A15A]/30 shadow-2xl relative bg-[#031426] group">
                
                {/* Official Executive Portrait */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#071B35]">
                  <img 
                    src="/assets/dr-aly-portrait.jpg" 
                    alt="Dr. Aly El Dakroury - Founder & CEO CTrustGlobal" 
                    className="w-full h-full object-cover object-top filter contrast-[1.04] brightness-[1.02] transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback to podcast photo if needed
                      (e.currentTarget as HTMLImageElement).src = '/assets/dr-aly-podcast.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-transparent to-transparent opacity-85" />
                </div>

                {/* Portrait Overlay Footer */}
                <div className="p-5 bg-[#071B35] text-left border-t border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-serif text-lg text-white font-medium block">
                        Dr. Aly El Dakroury
                      </span>
                      <span className="text-[11px] text-[#C9A15A] uppercase tracking-wider block">
                        Founder & CEO · CTrustGlobal
                      </span>
                    </div>
                    <span className="font-serif italic text-2xl text-[#C9A15A]/70 select-none">
                      Aly El Dakroury
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed font-light border-t border-white/10 pt-2">
                    Leading a multidisciplinary team of 160+ professionals across Toronto, Dubai, and international centers.
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* 5 Operational Key Metrics Ribbon */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-5 gap-6 text-left">
            <div>
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white block tabular-nums">
                30+
              </span>
              <span className="text-xs text-slate-300 block mt-0.5">Years Experience</span>
              <span className="text-[11px] text-slate-400">Since 1996 Genesis</span>
            </div>

            <div>
              <span className="font-mono text-2xl sm:text-3xl font-bold text-[#C9A15A] block tabular-nums">
                160+
              </span>
              <span className="text-xs text-slate-300 block mt-0.5">Global Employees</span>
              <span className="text-[11px] text-slate-400">Institutional Workforce</span>
            </div>

            <div>
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white block tabular-nums">
                15
              </span>
              <span className="text-xs text-slate-300 block mt-0.5">Country Footprint</span>
              <span className="text-[11px] text-slate-400">Global Hubs & Networks</span>
            </div>

            <div>
              <span className="font-mono text-2xl sm:text-3xl font-bold text-[#C9A15A] block tabular-nums">
                2016
              </span>
              <span className="text-xs text-slate-300 block mt-0.5">Government Advisor</span>
              <span className="text-[11px] text-slate-400">Commonwealth of Dominica</span>
            </div>

            <div className="col-span-2 md:col-span-1">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white block tabular-nums">
                3
              </span>
              <span className="text-xs text-slate-300 block mt-0.5">Authored Books</span>
              <span className="text-[11px] text-slate-400">English & Arabic Works</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. EXECUTIVE BIOGRAPHY & INSTITUTIONAL IMPACT */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Biography Essay (8 cols) */}
            <div className="lg:col-span-8 space-y-6 text-left">
              
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
                  Executive Biography & Philosophy
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#182334] font-normal leading-snug">
                  Building Enduring Value & Sovereign Resilience Across Borders
                </h2>
              </div>

              {/* Opening Drop-Cap Narrative */}
              <div className="space-y-5 text-sm sm:text-base text-[#475467] leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#071B35] first-letter:float-left first-letter:mr-3 first-letter:mt-1 text-[#182334]">
                  Starting his entrepreneurial journey in 1996, Dr. Aly El Dakroury built operating enterprises spanning engineering, civil construction, large-scale project execution, education, and international trade. By combining practical ground-level execution with high-level institutional governance, he successfully navigated diverse regulatory landscapes and established enduring commercial capabilities across North America, the Middle East, Europe, and the Caribbean.
                </p>

                <p>
                  Over more than three decades, his focus evolved toward connecting capital, sovereign authorities, and high-impact economic initiatives. Today, as Founder and CEO of CTrustGlobal (Canadian Trust Global), Dr. El Dakroury has unified these multi-sector capabilities under one institutional umbrella, serving institutional investors, multinational corporations, and private family offices.
                </p>

                <p>
                  In 2016, his extensive cross-border acumen led to his appointment as an <strong className="text-[#182334] font-semibold">Advisor to the Government of the Commonwealth of Dominica</strong>, providing strategic counsel on optimizing foreign direct investment (FDI) frameworks, sovereign initiatives, and economic partnerships within the Middle Eastern region.
                </p>

                <p>
                  As an Associate Member of the <strong className="text-[#182334] font-semibold">Canadian Association of Management Consultants (CMC-Ontario)</strong> and an active participant in the <strong className="text-[#182334] font-semibold">Egypt-Canada Business Council</strong>, Dr. El Dakroury champions rigorous professional ethics, institutional transparency, and the creation of bilateral economic corridors.
                </p>
              </div>

              {/* Major Executive Quote Callout */}
              <div className="p-6 sm:p-8 bg-[#FBF9F5] rounded-xl border-l-4 border-[#C9A15A] shadow-xs space-y-3 my-6">
                <Quote className="w-8 h-8 text-[#C9A15A] opacity-80" />
                <p className="font-serif italic text-lg sm:text-xl text-[#071B35] leading-relaxed">
                  "Strategy Creates Direction. Trust Creates Lasting Impact. Real investment begins with building minds and shaping the future; when you manage data effectively, you achieve deep understanding, and from that understanding comes the power to make decisive, lasting choices."
                </p>
                <div className="pt-2 flex items-center space-x-2 text-xs font-semibold text-[#071B35]">
                  <span>— Dr. Aly El Dakroury</span>
                  <span className="text-slate-400" aria-hidden="true">·</span>
                  <span className="text-[#C9A15A] font-normal">Founder & CEO, CTrustGlobal</span>
                </div>
              </div>

              {/* Four Governing Pillars */}
              <div className="pt-4 space-y-3">
                <h3 className="font-serif text-xl text-[#071B35] font-semibold">
                  Four Pillars of Executive Practice
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {COMPANY_INFO.ceo.pillars.map((pillar, idx) => (
                    <div key={idx} className="p-5 bg-[#F7F5EF] rounded-lg border border-[#182334]/10 space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A15A] shrink-0" />
                        <h4 className="font-serif font-bold text-sm text-[#071B35]">{pillar.title}</h4>
                      </div>
                      <p className="text-xs text-[#667085] leading-relaxed">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sticky Sidebar: Appointments, Credentials & Corporate Offices (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Institutional Appointments Card */}
              <div className="p-6 bg-[#071B35] text-white rounded-xl shadow-lg border border-[#031426] space-y-5 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                    Sovereign & Civic Roles
                  </span>
                  <h3 className="font-serif text-xl font-normal text-white">
                    Official Appointments
                  </h3>
                </div>

                <div className="space-y-4">
                  {COMPANY_INFO.ceo.appointments.map((apt, index) => (
                    <div key={index} className="border-b border-white/10 pb-3 last:border-0 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">{apt.role}</span>
                      </div>
                      <span className="text-[11px] text-[#C9A15A] block">{apt.year}</span>
                      <p className="text-xs text-slate-300 font-light leading-relaxed">
                        {apt.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Office Channels */}
              <div className="p-6 bg-[#F7F5EF] rounded-xl border border-[#182334]/10 space-y-4 text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Direct Executive Directorate
                </span>
                <h4 className="font-serif text-base font-bold text-[#071B35]">
                  Office of the CEO
                </h4>
                <div className="space-y-2.5 text-xs text-[#475467]">
                  <div>
                    <span className="font-bold text-[#071B35] block">Canada Corporate Headquarters:</span>
                    <span>17-750 Oakdale Road, North York, ON M3N 2Z4</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#071B35] block">Middle East Directorate:</span>
                    <span>Dubai, United Arab Emirates</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#071B35] block">Secure Executive Inquiries:</span>
                    <a href="mailto:info@ctgs.ca" className="text-[#071B35] hover:text-[#C9A15A] font-semibold underline">
                      info@ctgs.ca
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => onOpenConsultation('Direct Inquiry with Dr. Aly El Dakroury')}
                  className="w-full py-2.5 bg-[#071B35] hover:bg-[#031426] text-white rounded-md text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>Request Executive Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A]" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. AUTHORED BOOKS SHOWCASE (CORE USER REQUEST WITH LINKED MODALS & URLS) */}
      <section id="publications" className="py-16 lg:py-24 bg-[#FBF9F5] border-b border-[#182334]/10 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Section Header & Language Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#182334]/10 pb-6 text-left">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
                Author & Thought Leader
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#071B35] font-normal leading-snug">
                Authored Books by Dr. Aly El Dakroury
              </h2>
              <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
                Drawing on over thirty years of hands-on cross-border ventures, these published volumes provide actionable frameworks for sovereign mobility, global macroeconomic foresight, and personal independence.
              </p>
            </div>

            {/* Language Segmented Filter Controls */}
            <div className="flex items-center gap-1 p-1 bg-white border border-[#182334]/15 rounded-lg shadow-2xs self-start md:self-auto">
              <button
                onClick={() => setSelectedLanguage('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === 'all'
                    ? 'bg-[#071B35] text-white shadow-xs'
                    : 'text-[#667085] hover:text-[#071B35]'
                }`}
              >
                All Volumes (3)
              </button>
              <button
                onClick={() => setSelectedLanguage('English')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === 'English'
                    ? 'bg-[#071B35] text-white shadow-xs'
                    : 'text-[#667085] hover:text-[#071B35]'
                }`}
              >
                English Edition (1)
              </button>
              <button
                onClick={() => setSelectedLanguage('Arabic')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === 'Arabic'
                    ? 'bg-[#071B35] text-white shadow-xs'
                    : 'text-[#667085] hover:text-[#071B35]'
                }`}
              >
                Arabic Editions (2)
              </button>
            </div>
          </div>

          {/* Books 3-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBooks.map((book) => {
              const isArabic = book.language === 'Arabic';
              
              return (
                <div 
                  key={book.id}
                  className="bg-white rounded-xl border border-[#182334]/15 shadow-sm hover:shadow-xl hover:border-[#C9A15A]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden group text-left"
                >
                  
                  {/* Top Image Showcase */}
                  <div 
                    onClick={() => onSelectBook(book)}
                    className="p-6 bg-[#F7F5EF] flex justify-center items-center border-b border-[#182334]/10 cursor-pointer relative overflow-hidden"
                  >
                    <div className="w-48 aspect-[3/4] rounded-md shadow-lg overflow-hidden border border-[#182334]/20 bg-[#071B35] relative transform group-hover:-translate-y-1.5 transition-transform duration-300">
                      {book.coverImage ? (
                        <img 
                          src={book.coverImage} 
                          alt={book.title} 
                          className="w-full h-full object-cover transition-opacity duration-300"
                          loading="eager"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center text-white bg-[#071B35]">
                          <BookOpen className="w-8 h-8 text-[#C9A15A] mb-2" />
                          <span className="font-serif text-xs font-semibold">{book.title}</span>
                        </div>
                      )}
                    </div>

                    <div className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#071B35] text-[#C9A15A]">
                      {book.language === 'Arabic' ? 'العربية' : 'English'}
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C9A15A] block">
                        {book.category}
                      </span>
                      
                      <h3 
                        onClick={() => onSelectBook(book)}
                        className={`font-serif text-xl font-bold text-[#071B35] group-hover:text-[#C9A15A] transition-colors leading-snug cursor-pointer ${isArabic ? 'text-right' : ''}`}
                      >
                        {book.title}
                      </h3>

                      <p className={`text-xs text-[#667085] font-medium leading-relaxed ${isArabic ? 'text-right' : ''}`}>
                        {book.subtitle}
                      </p>

                      <p className={`text-xs text-[#475467] leading-relaxed line-clamp-3 pt-1 ${isArabic ? 'text-right' : ''}`}>
                        {book.description}
                      </p>
                    </div>

                    {/* Metadata Footer */}
                    <div className="pt-3 border-t border-[#182334]/10 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[#667085]">
                        <span>{book.publishedYear}</span>
                        <span>{book.pages || '250+ Pages'}</span>
                      </div>

                      {/* Pull quote preview */}
                      {book.quote && (
                        <p className={`text-[11px] font-serif italic text-[#182334] line-clamp-2 bg-[#F7F5EF] p-2.5 rounded border border-[#182334]/5 ${isArabic ? 'text-right' : ''}`}>
                          "{book.quote}"
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interactive Button Strip */}
                  <div className="p-4 bg-[#FBF9F5] border-t border-[#182334]/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectBook(book)}
                      className="px-3.5 py-2 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-md flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#C9A15A]" />
                      <span>View Monograph Dossier</span>
                    </button>

                    {book.externalUrl && (
                      <a
                        href={book.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-[#071B35] hover:text-[#C9A15A] hover:bg-black/5 rounded-md transition-colors"
                        title="Open on ctgs.ca"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. MEDIA & PODCAST RETROSPECTIVE */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
                Thought Leadership & Broadcasting
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#071B35] font-normal leading-snug">
                Executive Perspectives: Global Transformations & Sovereign Mobility
              </h2>
              <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
                Through featured podcasts, international keynote addresses, and high-level panel discussions, Dr. Aly El Dakroury examines the shifting dynamics of global economics, the strategic necessity of dual citizenship, and the future of cross-border enterprise.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-4 bg-[#F7F5EF] rounded-lg border border-[#182334]/10 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#071B35] text-[#C9A15A] flex items-center justify-center shrink-0 mt-0.5">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#071B35]">
                      The Sovereign Horizon Podcast Series
                    </h4>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      Deep-dive dialogues with sovereign delegates, international tax jurists, and venture leaders on navigating macro instability.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#F7F5EF] rounded-lg border border-[#182334]/10 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#071B35] text-[#C9A15A] flex items-center justify-center shrink-0 mt-0.5">
                    <Globe2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#071B35]">
                      Bilateral Economic Delegations
                    </h4>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      Leading trade and investment missions connecting North American capital with high-growth Middle Eastern and Caribbean markets.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden shadow-xl border border-[#182334]/10 relative group">
                <img 
                  src="/assets/dr-aly-banner.jpg" 
                  alt="Dr. Aly El Dakroury Podcast & Keynote" 
                  className="w-full h-80 object-cover object-center filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/90 via-[#071B35]/30 to-transparent flex flex-col justify-end p-6 text-white text-left">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                    Featured Media
                  </span>
                  <h3 className="font-serif text-xl font-normal text-white mt-1">
                    "Freedom is not a dream. Freedom is a plan."
                  </h3>
                  <p className="text-xs text-slate-200 mt-1">
                    Dr. Aly El Dakroury on International Strategy & Sovereign Wealth Hedging.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. STRATEGIC INQUIRY & BOARDROOM DIALOGUE CTA */}
      <section className="py-16 bg-[#071B35] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
            
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
                Direct Executive Engagement
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                Initiate a Strategic Dialogue With Dr. Aly El Dakroury.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                For confidential inquiries regarding institutional advisory mandates, sovereign economic frameworks, keynote speaking, or strategic co-investment syndicates.
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenConsultation('Direct Strategic Dialogue with Dr. Aly El Dakroury')}
                className="px-8 py-4 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-md text-xs sm:text-sm flex items-center space-x-2 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              >
                <span>Schedule Strategic Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

import React from 'react';
import { 
  ArrowRight, 
  Globe, 
  TrendingUp, 
  Building2, 
  Users2, 
  Compass, 
  Briefcase,
  ChevronRight,
  BookOpen,
  Award,
  Shield,
  Lightbulb,
  ExternalLink
} from 'lucide-react';
import { 
  COMPANY_INFO, 
  CAPABILITIES, 
  SECTORS, 
  SELECTED_OPPORTUNITIES, 
  CEO_BOOKS, 
  INSIGHTS, 
  TIMELINE_MILESTONES 
} from '../../data/companyData';
import economicDevImg from '../../assets/images/regenerated_image_1790338631342.avif';
import { PageId, SectorItem, InvestmentOpportunity, BookItem, NewsInsight } from '../../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
  onOpenCeoModal: () => void;
  onSelectSector: (sector: SectorItem) => void;
  onSelectOpportunity: (opp: InvestmentOpportunity) => void;
  onSelectBook: (book: BookItem) => void;
  onSelectInsight: (insight: NewsInsight) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenCeoModal,
  onSelectSector,
  onSelectOpportunity,
  onSelectBook,
  onSelectInsight
}) => {
  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO SECTION (Full-bleed Dr. Aly background image with official branding) */}
      <section className="relative bg-[#071B35] text-white min-h-[640px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden border-b border-[#031426]">
        
        {/* Full-bleed Hero Background Image - Dr. Aly El Dakroury Studio Session */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/dr-aly-banner.jpg" 
            alt="Dr. Aly El Dakroury - Founder & CEO CTrustGlobal" 
            className="w-full h-full object-cover object-[75%_center] sm:object-[80%_center] lg:object-[88%_center] xl:object-right filter brightness-[0.80] sm:brightness-[0.85] lg:brightness-[0.90] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          
          {/* Multi-stage horizontal gradient overlay:
              Solid deep navy on the left for maximum editorial text contrast,
              fading across the middle to showcase Dr. Aly in his studio interview setting on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071B35] via-[#071B35]/95 via-50% md:via-45% lg:via-[#071B35]/75 lg:via-55% to-transparent"></div>
          
          {/* Vertical subtle vignette gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-transparent to-[#071B35]/60"></div>
          
          {/* Ambient luxury gold glow */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#C9A15A]/10 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-14 sm:pt-20 lg:pt-28 pb-12">
          <div className="max-w-2xl lg:max-w-3xl space-y-6 text-left">
            
            {/* Official Seal Eyebrow */}
            <div className="inline-flex items-center space-x-3 bg-[#031426]/85 border border-[#C9A15A]/40 rounded-full py-1.5 pl-2.5 pr-4 backdrop-blur-md shadow-lg">
              <img 
                src="/assets/CTG-Investments-Logo-Final1.png" 
                alt="CTrustGlobal Investments" 
                className="w-8 h-8 object-contain flex-shrink-0 filter drop-shadow"
                referrerPolicy="no-referrer"
              />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#C9A15A]">
                CTrustGlobal Investments
              </span>
              <span className="text-white/40 text-[10px] hidden sm:inline">•</span>
              <span className="text-slate-300 text-[10px] tracking-wider hidden sm:inline">Strategy & Capital</span>
            </div>

            {/* H1 Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.12] tracking-tight">
              International Strategy, Investment & Economic Development
            </h1>

            {/* Subhead in Warm Gold */}
            <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#C9A15A] font-light">
              30+ Years Building Businesses & Global Partnerships.
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl font-light drop-shadow">
              Connecting businesses, investors, institutions and opportunities across borders through strategic insight, investment and international partnerships.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={() => onNavigate('about')}
                id="hero-explore-btn"
                className="px-7 py-3.5 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenConsultation('Strategic Consultation')}
                id="hero-talk-btn"
                className="px-7 py-3.5 bg-[#031426]/80 hover:bg-[#C9A15A]/15 border border-[#C9A15A]/60 hover:border-[#C9A15A] text-white rounded-[4px] text-xs sm:text-sm font-medium backdrop-blur-md transition-all duration-200 cursor-pointer shadow-md"
              >
                <span>Talk to an Expert</span>
              </button>
            </div>

          </div>
        </div>

        {/* Floating Executive Credit Badge on Desktop */}
        <div className="hidden md:flex items-center space-x-3 bg-[#031426]/90 backdrop-blur-md border border-[#C9A15A]/30 px-4 py-2.5 rounded-full absolute bottom-24 sm:bottom-28 right-6 lg:right-10 z-10 shadow-xl">
          <div className="w-2.5 h-2.5 rounded-full bg-[#C9A15A] animate-pulse"></div>
          <span className="text-xs text-slate-200">
            <strong className="text-white font-medium">Dr. Aly El Dakroury</strong> • Founder & CEO
          </span>
          <button 
            onClick={onOpenCeoModal}
            className="text-xs text-[#C9A15A] hover:text-[#D9B873] underline font-medium pl-1 cursor-pointer"
          >
            View Dossier
          </button>
        </div>

        {/* Horizontal Pill Bar below Hero */}
        <div className="relative z-10 w-full bg-[#031426]/90 backdrop-blur-md border-t border-white/10 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">International Strategy</span>
                  <span className="text-[10px] text-slate-400">Cross-border insights</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">Investment</span>
                  <span className="text-[10px] text-slate-400">Opportunity & capital</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">Economic Development</span>
                  <span className="text-[10px] text-slate-400">Strengthening economies</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                  <Users2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">Global Partnerships</span>
                  <span className="text-[10px] text-slate-400">Alliances & growth</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-left col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">Global Mobility</span>
                  <span className="text-[10px] text-slate-400">Freedom to move</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 2. SPLIT SECTION: CAPABILITIES & SECTORS (Exact match of Home1.jpg) */}
      <section className="py-16 lg:py-20 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: OUR CAPABILITIES (6 Cols) */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Our Capabilities
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
                  One Global Platform. Multiple Paths to Growth.
                </h2>
              </div>

              {/* 6 Capabilities Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CAPABILITIES.map((cap) => (
                  <div 
                    key={cap.id}
                    onClick={() => onNavigate('services')}
                    className="p-5 bg-white border border-[#182334]/10 rounded-[6px] shadow-sm hover:border-[#C9A15A]/60 hover:shadow-md transition-all duration-200 cursor-pointer space-y-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-serif font-bold text-[#C9A15A]">
                        {cap.badge}
                      </span>
                      <div className="w-6 h-6 rounded-full bg-[#F7F5EF] flex items-center justify-center text-[#C9A15A] group-hover:bg-[#071B35] group-hover:text-white transition-colors">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-[#182334] font-serif group-hover:text-[#C9A15A] transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-[11px] text-[#667085] leading-relaxed">
                      {cap.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: INVESTMENTS & STRATEGIC ADVISORY (6 Cols) */}
            <div className="lg:col-span-6 space-y-6 text-left bg-white p-6 sm:p-8 rounded-[8px] border border-[#182334]/10 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Investments & Strategic Advisory
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
                  Opportunities Across Markets. Expertise Across Sectors.
                </h2>
                <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                  We identify opportunities, connect businesses and investors, and support market entry and strategic partnerships.
                </p>
              </div>

              {/* 01 - 07 Sectors List */}
              <div className="divide-y divide-[#182334]/10 pt-2">
                {SECTORS.map((sector) => (
                  <button
                    key={sector.id}
                    onClick={() => onSelectSector(sector)}
                    className="w-full py-3 flex items-center justify-between text-left hover:text-[#C9A15A] group transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-serif font-semibold text-[#C9A15A]">
                        {sector.number}
                      </span>
                      <span className="text-xs font-medium text-[#182334] group-hover:text-[#C9A15A] transition-colors">
                        {sector.title}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#C9A15A] group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-[#182334]/10">
                <button
                  onClick={() => onNavigate('invest')}
                  className="w-full py-3 bg-[#071B35] hover:bg-[#031426] text-white font-medium text-xs rounded-[4px] flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <span>Explore All Advisory Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. FOUR DARK PHOTO CARDS (Row of 4 matching Home1.jpg) */}
      <section className="py-12 bg-[#071B35] border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="relative h-80 rounded-[8px] overflow-hidden group shadow-lg border border-white/10 flex flex-col justify-end p-6 text-left">
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80" 
                alt="International Business" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/60 to-transparent"></div>
              
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  International Business
                </span>
                <h3 className="font-serif text-lg text-white font-medium leading-tight">
                  Build. Expand. Connect.
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-3">
                  We help businesses enter new markets, build the right relationships and achieve sustainable growth.
                </p>
                <button 
                  onClick={() => onNavigate('services')}
                  className="text-xs font-semibold text-[#C9A15A] hover:text-[#D9B873] flex items-center space-x-1.5 pt-1 cursor-pointer"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative h-80 rounded-[8px] overflow-hidden group shadow-lg border border-white/10 flex flex-col justify-end p-6 text-left">
              <img 
                src={economicDevImg} 
                alt="Economic Development" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/60 to-transparent"></div>
              
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Economic Development
                </span>
                <h3 className="font-serif text-lg text-white font-medium leading-tight">
                  Connecting Investment With Development.
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-3">
                  We connect investment, infrastructure and businesses to drive long-term economic opportunity.
                </p>
                <button 
                  onClick={() => onNavigate('services')}
                  className="text-xs font-semibold text-[#C9A15A] hover:text-[#D9B873] flex items-center space-x-1.5 pt-1 cursor-pointer"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative h-80 rounded-[8px] overflow-hidden group shadow-lg border border-white/10 flex flex-col justify-end p-6 text-left">
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80" 
                alt="Global Partnerships" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/60 to-transparent"></div>
              
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Global Partnerships
                </span>
                <h3 className="font-serif text-lg text-white font-medium leading-tight">
                  Global Relationships. Local Understanding.
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-3">
                  The right relationship can open an entire market. We connect businesses, investors and institutions across borders.
                </p>
                <button 
                  onClick={() => onNavigate('services')}
                  className="text-xs font-semibold text-[#C9A15A] hover:text-[#D9B873] flex items-center space-x-1.5 pt-1 cursor-pointer"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="relative h-80 rounded-[8px] overflow-hidden group shadow-lg border border-white/10 flex flex-col justify-end p-6 text-left">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80" 
                alt="Global Mobility" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/60 to-transparent"></div>
              
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Global Mobility
                </span>
                <h3 className="font-serif text-lg text-white font-medium leading-tight">
                  Freedom to Move. Opportunity Without Borders.
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-3">
                  Strategic solutions for individuals and families seeking greater global mobility, sovereign security and choice.
                </p>
                <button 
                  onClick={() => onNavigate('mobility')}
                  className="text-xs font-semibold text-[#C9A15A] hover:text-[#D9B873] flex items-center space-x-1.5 pt-1 cursor-pointer"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 4. FOUNDER & CEO SECTION (Exact match of Home1.jpg) */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Portrait with signature overlay */}
            <div className="lg:col-span-4 relative">
              <div className="rounded-[8px] overflow-hidden border border-[#182334]/10 shadow-lg relative bg-[#F7F5EF]">
                <img 
                  src="/assets/dr-aly-podcast.jpg" 
                  alt="Dr. Aly El Dakroury" 
                  className="w-full h-[400px] object-cover object-top filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gold Script Signature Overlay */}
                <div className="absolute bottom-4 left-4 p-2 bg-[#071B35]/80 backdrop-blur-sm rounded-[4px] border border-[#C9A15A]/40">
                  <span className="font-serif italic text-lg text-[#C9A15A] tracking-wider px-2">
                    Aly El Dakroury
                  </span>
                </div>
              </div>
            </div>

            {/* Middle Bio */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                Founder & CEO
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#182334] font-normal">
                Dr. Aly El Dakroury
              </h2>
              <p className="text-sm font-semibold text-[#C9A15A]">
                Entrepreneur. Investor. International Business Leader.
              </p>
              <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                With more than three decades of experience spanning entrepreneurship, investment, development, strategic partnerships and global mobility, Dr. Aly El Dakroury has built lasting relationships and created opportunities across international markets.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('ceo')}
                  className="px-5 py-2.5 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-md flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <span>Meet Dr. Aly El Dakroury</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A]" />
                </button>
                <button
                  onClick={onOpenCeoModal}
                  className="px-4 py-2 text-xs font-semibold text-[#071B35] hover:text-[#C9A15A] transition-colors cursor-pointer"
                >
                  Quick Profile
                </button>
              </div>
            </div>

            {/* Right 4 Stat Pillars */}
            <div className="lg:col-span-3 space-y-4 text-left border-t lg:border-t-0 lg:border-l border-[#182334]/10 pt-6 lg:pt-0 lg:pl-6">
              
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-[#C9A15A]" />
                  <span className="font-serif text-xl font-bold text-[#182334]">30+</span>
                </div>
                <span className="text-xs font-semibold text-[#182334] block">Years of Experience</span>
              </div>

              <div className="space-y-1 pt-2">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-[#C9A15A]" />
                  <span className="font-serif text-base font-bold text-[#182334]">Global</span>
                </div>
                <span className="text-xs font-semibold text-[#182334] block">Markets & Relationships</span>
              </div>

              <div className="space-y-1 pt-2">
                <div className="flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-[#C9A15A]" />
                  <span className="font-serif text-base font-bold text-[#182334]">Multi-Sector</span>
                </div>
                <span className="text-xs font-semibold text-[#182334] block">Expertise Across Industries</span>
              </div>

              <div className="space-y-1 pt-2">
                <div className="flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-[#C9A15A]" />
                  <span className="font-serif text-base font-bold text-[#182334]">Strategic</span>
                </div>
                <span className="text-xs font-semibold text-[#182334] block">Vision & Execution</span>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* 5. 30+ YEARS TIMELINE BANNER (Dark Navy matching Home1.jpg) */}
      <section className="py-16 bg-[#071B35] text-white border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              30+ Years of Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
              Built Across Borders.
            </h2>
          </div>

          {/* Timeline Nodes (7 milestones) */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 text-left">
            {TIMELINE_MILESTONES.map((item, idx) => (
              <div key={idx} className="space-y-2 relative border-t-2 border-[#C9A15A]/60 pt-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[#C9A15A] absolute -top-1.5 left-0"></div>
                <span className="text-xs font-serif font-bold text-[#C9A15A] block">
                  {item.year}
                </span>
                <h3 className="text-xs font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-[10px] text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 6. THREE COLUMNS: OPPORTUNITIES, BOOKS, INSIGHTS (Exact match of Home1.jpg) */}
      <section className="py-16 lg:py-24 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Column 1: SELECTED OPPORTUNITIES */}
            <div className="space-y-5 text-left bg-white p-6 rounded-[8px] border border-[#182334]/10 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                    Selected Opportunities
                  </span>
                  <h3 className="font-serif text-xl text-[#182334] font-normal mt-0.5">
                    From Opportunity to Global Impact.
                  </h3>
                </div>

                <div className="space-y-3">
                  {SELECTED_OPPORTUNITIES.map((opp) => (
                    <div 
                      key={opp.id}
                      onClick={() => onSelectOpportunity(opp)}
                      className="p-3 bg-[#F7F5EF] rounded-[6px] border border-[#182334]/10 hover:border-[#C9A15A]/60 transition-all cursor-pointer flex space-x-3 group"
                    >
                      <img 
                        src={opp.image} 
                        alt={opp.title} 
                        className="w-16 h-16 rounded-[4px] object-cover shrink-0"
                      />
                      <div className="space-y-0.5 text-left">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[#C9A15A]">
                          {opp.category}
                        </span>
                        <h4 className="text-xs font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors leading-snug">
                          {opp.title}
                        </h4>
                        <span className="text-[10px] text-slate-500 block">{opp.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#182334]/10">
                <button
                  onClick={() => onNavigate('invest')}
                  className="text-xs font-semibold text-[#071B35] hover:text-[#C9A15A] flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>View All Opportunities</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A]" />
                </button>
              </div>
            </div>

            {/* Column 2: AUTHOR & THOUGHT LEADER (Books) */}
            <div className="space-y-5 text-left bg-white p-6 rounded-[8px] border border-[#182334]/10 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                    Author & Thought Leader
                  </span>
                  <h3 className="font-serif text-xl text-[#182334] font-normal mt-0.5">
                    Ideas That Inspire. Impact That Lasts.
                  </h3>
                </div>

                {/* 3 Luxury Book Covers */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {CEO_BOOKS.map((book) => (
                    <div 
                      key={book.id}
                      onClick={() => onSelectBook(book)}
                      className="cursor-pointer group flex flex-col items-center text-center space-y-1.5"
                    >
                      {/* Stylized Book Cover with Image Background */}
                      <div className="w-full aspect-[2/3] rounded-[4px] bg-[#071B35] border border-[#C9A15A]/40 shadow-md group-hover:shadow-lg group-hover:-translate-y-1 transition-all flex flex-col justify-between text-left relative overflow-hidden">
                        {book.coverImage ? (
                          <>
                            <img 
                              src={book.coverImage} 
                              alt={book.title} 
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              loading="eager"
                            />
                            {/* Subtle glossy sheen overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-70 group-hover:opacity-40 transition-opacity"></div>
                          </>
                        ) : (
                          <div className="p-2 flex flex-col justify-between h-full relative z-10">
                            <div className="absolute top-0 right-0 w-8 h-8 bg-[#C9A15A]/10 rounded-full blur-sm"></div>
                            <span className="text-[7px] uppercase font-bold text-[#C9A15A] tracking-tighter">
                              CTrustGlobal
                            </span>
                            <h5 className="text-[9px] font-serif font-bold text-white uppercase leading-tight line-clamp-3">
                              {book.title}
                            </h5>
                            <span className="text-[7px] text-[#D9B873] font-serif italic">
                              Dr. Aly El Dakroury
                            </span>
                          </div>
                        )}
                      </div>
                      <h4 className="text-[10px] font-semibold text-[#182334] group-hover:text-[#C9A15A] transition-colors line-clamp-1">
                        {book.title}
                      </h4>
                      <span className="text-[9px] text-[#C9A15A] font-medium">Learn More →</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#182334]/10">
                <button
                  onClick={() => onSelectBook(CEO_BOOKS[0])}
                  className="text-xs font-semibold text-[#071B35] hover:text-[#C9A15A] flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>View All Books & Publications</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A]" />
                </button>
              </div>
            </div>

            {/* Column 3: INSIGHTS */}
            <div className="space-y-5 text-left bg-white p-6 rounded-[8px] border border-[#182334]/10 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                    Insights
                  </span>
                  <h3 className="font-serif text-xl text-[#182334] font-normal mt-0.5">
                    Insights That Shape Markets.
                  </h3>
                </div>

                <div className="space-y-3">
                  {INSIGHTS.map((item) => (
                    <a 
                      key={item.id}
                      href={`/insights/${item.id}`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                          e.preventDefault();
                          onSelectInsight(item);
                        }
                      }}
                      className="p-3 bg-[#F7F5EF] rounded-[6px] border border-[#182334]/10 hover:border-[#C9A15A]/60 transition-all cursor-pointer flex space-x-3 group block no-underline"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-16 h-16 rounded-[4px] object-cover shrink-0"
                      />
                      <div className="space-y-0.5 text-left">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[#C9A15A]">
                          {item.category}
                        </span>
                        <h4 className="text-xs font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors leading-snug line-clamp-2">
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-slate-400">{item.date} • {item.readTime}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#182334]/10">
                <button
                  onClick={() => onNavigate('insights')}
                  className="text-xs font-semibold text-[#071B35] hover:text-[#C9A15A] flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>View All Insights</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A]" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 7. BOTTOM CTA BANNER (Exact match of Home1.jpg) */}
      <section className="py-14 bg-[#071B35] text-white border-t border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                Let's Build What Comes Next.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Whether you're exploring an investment opportunity, entering a new market, developing a strategic partnership or planning your global future, let's start the conversation.
              </p>
            </div>

            <div className="shrink-0">
              <button
                onClick={() => onOpenConsultation('Partnership Inquiry')}
                className="px-8 py-3.5 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-lg transition-colors cursor-pointer"
              >
                <span>Talk to an Expert</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

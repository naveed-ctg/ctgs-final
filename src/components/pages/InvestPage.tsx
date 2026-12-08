import React from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  TrendingUp, 
  Building2, 
  CheckCircle2, 
  ShieldAlert,
  Globe,
  ExternalLink
} from 'lucide-react';
import { SECTORS, SELECTED_OPPORTUNITIES, WHY_CHOOSE_US } from '../../data/companyData';
import { PageId, SectorItem, InvestmentOpportunity } from '../../types';

interface InvestPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectSector: (sector: SectorItem) => void;
  onSelectOpportunity: (opp: InvestmentOpportunity) => void;
}

export const InvestPage: React.FC<InvestPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectSector,
  onSelectOpportunity
}) => {
  const approachSteps = [
    {
      number: '01',
      title: 'Understand',
      desc: 'We understand the objectives, requirements and criteria of investors and project owners.'
    },
    {
      number: '02',
      title: 'Evaluate',
      desc: 'We evaluate the opportunity, market dynamics, feasibility and strategic fit.'
    },
    {
      number: '03',
      title: 'Connect',
      desc: 'We connect the right parties: investors, developers, operators and institutions.'
    },
    {
      number: '04',
      title: 'Develop',
      desc: 'We support the development, structuring and positioning of the opportunity.'
    },
    {
      number: '05',
      title: 'Move Forward',
      desc: 'We provide ongoing strategic perspective as the project or investment develops.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO (Dark Navy matching Invest.jpg) */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-[#031426] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors cursor-pointer">
              Services
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A]">Investment & Development</span>
          </div>

          <div className="max-w-3xl space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
              Investment & Development
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
              Investment & Development
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light">
              Connecting Capital, Projects & Opportunity Across Borders.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 font-light">
              We identify, evaluate and support investment and development opportunities across sectors and international markets, creating structured pathways for investors, project owners and strategic partners.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => {
                  const element = document.getElementById('investment-sectors');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-md transition-all cursor-pointer"
              >
                <span>Explore Sectors</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onOpenConsultation('Investment Inquiry')}
                className="px-6 py-3 border border-slate-500 hover:border-white text-white rounded-[4px] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Talk to an Expert</span>
              </button>
            </div>
          </div>

        </div>
      </section>


      {/* 2. OUR INVESTMENT & DEVELOPMENT APPROACH (5 Steps matching Invest.jpg) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Investment & Development Approach
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              Opportunity First. Strategy Always.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            {approachSteps.map((step) => (
              <div 
                key={step.number}
                className="p-5 bg-[#F7F5EF] border border-[#182334]/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors"
              >
                <span className="text-xs font-serif font-bold text-[#C9A15A]">{step.number}</span>
                <h3 className="text-sm font-serif font-bold text-[#182334]">{step.title}</h3>
                <p className="text-xs text-[#667085] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 3. OUR INVESTMENT & DEVELOPMENT AREAS (7 Sectors in Dark Navy matching Invest.jpg) */}
      <section id="investment-sectors" className="py-16 lg:py-20 bg-[#071B35] text-white border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Investment & Development Areas
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
              Seven Sectors. One Connected Approach.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {SECTORS.map((sector) => (
              <div 
                key={sector.id}
                onClick={() => onSelectSector(sector)}
                className="rounded-[8px] overflow-hidden border border-white/10 shadow-lg bg-[#031426] hover:border-[#C9A15A]/60 transition-all flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-slate-800">
                    <img 
                      src={sector.image} 
                      alt={sector.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-[4px] bg-[#071B35]/90 border border-white/10 text-xs font-serif font-bold text-[#C9A15A]">
                      {sector.number}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#C9A15A] transition-colors">
                      {sector.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      {sector.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#C9A15A]">
                    <span>View Sector Overview</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 4. WHY INVESTORS & PARTNERS CHOOSE CTRUSTGLOBAL (6 Pillars matching Invest.jpg) */}
      <section className="py-16 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Why Investors & Partners Choose CTrustGlobal
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              Experience. Perspective. Relationships.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 bg-white rounded-[8px] border border-[#182334]/10 shadow-sm space-y-2 hover:border-[#C9A15A]/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#071B35] flex items-center justify-center text-[#C9A15A] mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#182334]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#667085] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 5. EXPLORE SELECTED OPPORTUNITIES (Matching Invest.jpg) */}
      <section className="py-16 bg-[#071B35] text-white border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Selected Opportunities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
              Explore Selected Opportunities
            </h2>
            <p className="text-xs text-slate-300">
              From Opportunity to Global Impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTED_OPPORTUNITIES.map((opp) => (
              <div 
                key={opp.id}
                onClick={() => onSelectOpportunity(opp)}
                className="p-5 bg-[#031426] border border-white/10 rounded-[8px] space-y-3 cursor-pointer group hover:border-[#C9A15A]/60 transition-all text-left"
              >
                <div className="h-44 rounded-[4px] overflow-hidden">
                  <img 
                    src={opp.image} 
                    alt={opp.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A15A]">
                    {opp.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-white group-hover:text-[#C9A15A] transition-colors">
                    {opp.title}
                  </h3>
                  <span className="text-xs text-slate-400 block">{opp.location}</span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed font-light">
                  {opp.description}
                </p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-[#C9A15A]">
                  <span>View Project Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 6. IMPORTANT ADVISORY NOTICE (Regulatory Box from Invest.jpg) */}
      <section className="py-12 bg-white border-b border-[#182334]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 bg-[#F7F5EF] border border-[#C9A15A]/40 rounded-[8px] space-y-2 text-left flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-[#071B35] flex items-center justify-center text-[#C9A15A] shrink-0 mt-0.5">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#071B35]">
                Important Advisory Notice
              </h4>
              <p className="text-xs text-[#667085] leading-relaxed">
                CTrustGlobal provides strategic advisory, business development and cross-border facilitation services. CTrustGlobal is not a licensed broker-dealer, investment adviser or financial institution, and does not provide regulated investment advice or manage third-party funds. All opportunities are evaluated on a strategic and advisory basis.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 7. CTA BANNER */}
      <section className="py-14 bg-[#071B35] text-white">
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
                onClick={() => onOpenConsultation('Investment Project Inquiry')}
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

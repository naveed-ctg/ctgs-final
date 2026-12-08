import React from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Globe, 
  TrendingUp, 
  Briefcase, 
  Building2, 
  Users2, 
  CheckCircle2, 
  ShieldCheck,
  Compass
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../../data/companyData';
import { PageId } from '../../types';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const advisoryPillars = [
    {
      number: '01',
      title: 'International Strategy',
      subtitle: 'Strategic planning, market evaluation and cross-border positioning.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      points: ['Cross-border market entry strategy', 'Geopolitical and jurisdictional risk assessment', 'Bilateral trade positioning', 'Corporate governance advisory']
    },
    {
      number: '02',
      title: 'Investments & Strategic Advisory',
      subtitle: 'Connecting capital with opportunities and structuring strategic investments.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      points: ['Direct project syndication', 'Financial structuring and IRR modeling', 'Due diligence & risk analysis', 'Co-investment frameworks']
    },
    {
      number: '03',
      title: 'International Business',
      subtitle: 'Market entry, expansion and cross-border commercial development.',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
      points: ['Targeted market introduction', 'Distribution corridor setup', 'Regulatory compliance alignment', 'Local operating partner selection']
    },
    {
      number: '04',
      title: 'Economic Development',
      subtitle: 'Supporting initiatives that drive economic growth, infrastructure and industry.',
      image: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=800&q=80',
      points: ['Public-Private Partnerships (PPP)', 'Special Economic Zone advisory', 'Industrial clustering & supply chains', 'Workforce capability development']
    },
    {
      number: '05',
      title: 'Global Partnerships',
      subtitle: 'Connecting institutions, investors and businesses across international markets.',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
      points: ['Institutional investor alliances', 'Cross-border joint ventures', 'Government and sovereign liaison', 'Strategic consortium formation']
    }
  ];

  const steps = [
    { number: '01', title: 'Understand', desc: 'We take the time to understand your objectives, challenges and the strategic landscape.' },
    { number: '02', title: 'Assess', desc: 'We evaluate the market, the opportunity and the competitive environment.' },
    { number: '03', title: 'Connect', desc: 'We identify and connect the right partners, investors and stakeholders.' },
    { number: '04', title: 'Structure', desc: 'We help shape and structure the approach, agreement or transaction.' },
    { number: '05', title: 'Execute', desc: 'We support practical implementation and long-term success.' }
  ];

  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO (Dark Navy matching Services.jpg) */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-[#031426] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A]">Strategic Advisory</span>
          </div>

          <div className="max-w-3xl space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
              Strategic Advisory
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
              Strategy. Investment. Business. Development. Partnerships.
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light">
              Helping businesses, investors and institutions navigate opportunities across borders.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 font-light">
              We combine strategic thinking, market understanding and deep international relationships to support clients at every stage of growth, expansion and investment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => onOpenConsultation('Strategic Advisory Inquiry')}
                className="px-6 py-3 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-md transition-all cursor-pointer"
              >
                <span>Talk to an Expert</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('invest')}
                className="px-6 py-3 border border-slate-500 hover:border-white text-white rounded-[4px] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Explore Investment & Development</span>
              </button>
            </div>
          </div>

          {/* 5 Pill Bar below Hero */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">International Strategy</span>
                <span className="text-[10px] text-slate-400">Market entry</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Investment Advisory</span>
                <span className="text-[10px] text-slate-400">Capital placement</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">International Business</span>
                <span className="text-[10px] text-slate-400">Cross-border operations</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Economic Development</span>
                <span className="text-[10px] text-slate-400">Regional growth</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left col-span-2 sm:col-span-1">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Users2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Global Partnerships</span>
                <span className="text-[10px] text-slate-400">Bilateral alliances</span>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 2. OUR STRATEGIC ADVISORY PLATFORM (5 Integrated Areas matching Services.jpg) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Strategic Advisory Platform
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              Five Integrated Areas. One Strategic Approach.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {advisoryPillars.map((item) => (
              <div 
                key={item.number}
                className="rounded-[8px] overflow-hidden border border-[#182334]/10 shadow-sm bg-white hover:border-[#C9A15A]/60 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-[#071B35]">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-[4px] bg-[#071B35]/90 border border-white/10 text-xs font-serif font-bold text-[#C9A15A]">
                      {item.number}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-lg font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      {item.subtitle}
                    </p>

                    <ul className="space-y-1.5 pt-3 border-t border-[#182334]/10 text-xs text-slate-600">
                      {item.points.map((pt, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A15A] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => onOpenConsultation(`Advisory: ${item.title}`)}
                    className="w-full py-2.5 bg-[#F7F5EF] hover:bg-[#071B35] hover:text-white text-[#071B35] rounded-[4px] text-xs font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                  >
                    <span>Inquire About Practice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 3. OUR APPROACH (Dark Navy 5 Steps matching Services.jpg) */}
      <section className="py-16 lg:py-20 bg-[#071B35] text-white border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Approach
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
              From Opportunity to Action.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            {steps.map((step) => (
              <div 
                key={step.number}
                className="p-5 bg-white/5 border border-white/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors"
              >
                <span className="text-xs font-serif font-bold text-[#C9A15A]">{step.number}</span>
                <h3 className="text-sm font-serif font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 4. WHY PARTNERS CHOOSE CTRUSTGLOBAL (6 Pillars) */}
      <section className="py-16 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Why Partners Choose CTrustGlobal
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              Experience. Strategy. Relationships.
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


      {/* 5. CTA: START A CONVERSATION with Dubai Skyline */}
      <section className="py-16 bg-[#071B35] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                Let's Build What Comes Next
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
                Start A Conversation.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Whether you are planning to enter a new market, structure an investment, develop an international partnership or explore strategic opportunities, our team is ready to assist.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onOpenConsultation('Strategic Advisory Inquiry')}
                  className="px-8 py-3.5 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Talk to an Expert</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[8px] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80" 
                  alt="Dubai Horizon" 
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

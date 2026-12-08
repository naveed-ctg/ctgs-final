import React from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Globe, 
  Award, 
  ShieldCheck, 
  Users2, 
  TrendingUp, 
  Building2, 
  Lightbulb, 
  CheckCircle2,
  Lock,
  Compass
} from 'lucide-react';
import { 
  COMPANY_INFO, 
  CAPABILITIES, 
  TIMELINE_MILESTONES, 
  WHY_CHOOSE_US 
} from '../../data/companyData';
import { PageId } from '../../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
  onOpenCeoModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenCeoModal
}) => {
  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO (Dark Navy matching About Us.jpg) */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-[#031426] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A]">About Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Header Content */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
                About Us
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
                Built Through Experience. Driven by Opportunity.
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light">
                30+ Years Building Businesses, Investments & Global Partnerships.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed pt-2 font-light">
                From entrepreneurial beginnings in 1996 to an international platform operating across borders, CTrustGlobal connects business, investment and opportunity.
              </p>
            </div>

            {/* Right Portrait */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-xs rounded-[8px] overflow-hidden border border-white/10 shadow-2xl relative bg-[#031426]">
                <img 
                  src="/assets/dr-aly-podcast.jpg" 
                  alt="Dr. Aly El Dakroury" 
                  className="w-full h-80 object-cover object-top filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#071B35]/90 rounded-[4px] border border-white/10 text-left">
                  <span className="text-white font-serif text-xs font-medium block">Dr. Aly El Dakroury</span>
                  <span className="text-[#C9A15A] text-[10px]">Founder & CEO</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 2. OUR STORY (Exact match of About Us.jpg) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Skyline Photo */}
            <div className="lg:col-span-5">
              <div className="rounded-[8px] overflow-hidden shadow-lg border border-[#182334]/10">
                <img 
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80" 
                  alt="Global Metropolis Skyline" 
                  className="w-full h-[380px] object-cover"
                />
              </div>
            </div>

            {/* Right Narrative */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                Our Story
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal">
                From Building Businesses to Building Global Connections
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-[#667085] leading-relaxed">
                <p>
                  Over more than three decades, Dr. Aly El Dakroury built businesses across different industries, creating value, developing people and building a network of relationships across the region and around the world.
                </p>
                <p>
                  Today, CTrustGlobal brings that experience together through one international platform, connecting businesses, investors, institutions and opportunities across borders.
                </p>
                <p>
                  We operate with an entrepreneurial mindset, strategic vision and deep commitment to integrity, excellence and long-term value.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('services')}
                  className="px-6 py-2.5 bg-[#071B35] hover:bg-[#031426] text-white rounded-[4px] text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. OUR CAPABILITIES (01 to 06 Cards matching About Us.jpg) */}
      <section className="py-16 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Capabilities
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              One Global Platform. Multiple Paths to Growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {CAPABILITIES.map((cap) => (
              <div 
                key={cap.id}
                onClick={() => onNavigate('services')}
                className="p-6 bg-white rounded-[8px] border border-[#182334]/10 shadow-sm hover:border-[#C9A15A]/60 transition-all cursor-pointer space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-serif font-bold text-[#C9A15A]">
                    {cap.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#F7F5EF] flex items-center justify-center text-[#C9A15A] group-hover:bg-[#071B35] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
                <h3 className="font-serif text-base font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors">
                  {cap.title}
                </h3>
                <p className="text-xs text-[#667085] leading-relaxed">
                  {cap.summary}
                </p>
                <div className="pt-2 border-t border-[#182334]/10">
                  <span className="text-[11px] font-semibold text-[#071B35] group-hover:text-[#C9A15A] flex items-center space-x-1">
                    <span>Learn more</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 4. OUR APPROACH (Dark Navy with 5 Pillars matching About Us.jpg) */}
      <section className="py-16 lg:py-20 bg-[#071B35] text-white border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Approach
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
              Experience First. Strategy Always.
            </h2>
            <p className="text-xs text-slate-300">
              Every engagement begins with understanding the opportunity and ends with structured, lasting value.
            </p>
          </div>

          {/* 5 Approach Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            
            <div className="p-5 bg-white/5 border border-white/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors">
              <span className="text-xs font-serif font-bold text-[#C9A15A]">01</span>
              <h3 className="text-sm font-serif font-bold text-white">Understanding</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Deep understanding of the market, the opportunity and the goals.
              </p>
            </div>

            <div className="p-5 bg-white/5 border border-white/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors">
              <span className="text-xs font-serif font-bold text-[#C9A15A]">02</span>
              <h3 className="text-sm font-serif font-bold text-white">Strategy</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Clear thinking, rigorous analysis and strategic perspective.
              </p>
            </div>

            <div className="p-5 bg-white/5 border border-white/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors">
              <span className="text-xs font-serif font-bold text-[#C9A15A]">03</span>
              <h3 className="text-sm font-serif font-bold text-white">Relationships</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Connecting the right partners, investors and institutions.
              </p>
            </div>

            <div className="p-5 bg-white/5 border border-white/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors">
              <span className="text-xs font-serif font-bold text-[#C9A15A]">04</span>
              <h3 className="text-sm font-serif font-bold text-white">Execution</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Practical implementation, disciplined delivery and results.
              </p>
            </div>

            <div className="p-5 bg-white/5 border border-white/10 rounded-[6px] space-y-2 hover:border-[#C9A15A]/60 transition-colors sm:col-span-2 lg:col-span-1">
              <span className="text-xs font-serif font-bold text-[#C9A15A]">05</span>
              <h3 className="text-sm font-serif font-bold text-white">Trust</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Integrity, transparency and long-term relationships.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 5. OUR EVOLUTION (Timeline matching About Us.jpg) */}
      <section className="py-16 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Evolution
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              30+ Years of Experience. A Journey of Growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {TIMELINE_MILESTONES.map((item, idx) => (
              <div 
                key={idx}
                className="p-5 bg-[#F7F5EF] rounded-[6px] border border-[#182334]/10 space-y-2 hover:border-[#C9A15A]/50 transition-colors"
              >
                <span className="text-xs font-serif font-bold text-[#C9A15A]">
                  {item.year}
                </span>
                <h3 className="text-xs font-bold text-[#182334] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#667085] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 6. WHY CTRUSTGLOBAL (6 Pillars matching About Us.jpg) */}
      <section className="py-16 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Why CTrustGlobal
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              Why Partners Choose to Work With Us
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


      {/* 7. TWO DARK CARDS (Matching About Us.jpg) */}
      <section className="py-12 bg-[#071B35] border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="p-8 bg-[#031426] border border-white/10 rounded-[8px] space-y-3 text-left">
              <div className="w-8 h-8 rounded-full bg-[#C9A15A]/20 flex items-center justify-center text-[#C9A15A]">
                <Globe className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl text-white font-normal">
                Local Understanding. International Perspective.
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                We combine deep local market knowledge with international vision and global networks.
              </p>
            </div>

            <div className="p-8 bg-[#031426] border border-white/10 rounded-[8px] space-y-3 text-left">
              <div className="w-8 h-8 rounded-full bg-[#C9A15A]/20 flex items-center justify-center text-[#C9A15A]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl text-white font-normal">
                Integrity. Professionalism. Responsibility.
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                We hold ourselves to the highest standards of professional conduct, confidentiality and governance.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* 8. CTA BANNER */}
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
                onClick={() => onOpenConsultation('Partnership & Advisory')}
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

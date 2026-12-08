import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  ShieldCheck, 
  Globe, 
  Users, 
  Lock, 
  Compass, 
  FileCheck2, 
  Target, 
  Calendar, 
  TrendingUp, 
  CheckCircle2,
  Plane
} from 'lucide-react';
import { PageId } from '../../types';

interface MobilityPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const MobilityPage: React.FC<MobilityPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const mobilitySolutions = [
    {
      number: '01',
      title: 'Citizenship by Investment',
      desc: 'A second citizenship can open doors to greater freedom, global access and a stronger future for your family.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      action: 'Explore Programs'
    },
    {
      number: '02',
      title: 'Residency by Investment',
      desc: 'Build a European or international base with investment-linked residency options.',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      action: 'Explore Programs'
    },
    {
      number: '03',
      title: 'Golden Visa Programs',
      desc: 'Investment-linked residency programs that offer flexibility, lifestyle and long-term opportunities.',
      image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
      action: 'Explore Programs'
    },
    {
      number: '04',
      title: 'Global Mobility Advisory',
      desc: 'Strategic guidance to help you choose the right pathway for your objectives, family and future.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      action: 'Start a Conversation'
    }
  ];

  const approachCards = [
    {
      title: 'Your Goals',
      desc: 'What are you trying to achieve through greater international mobility and global access?',
      icon: Target
    },
    {
      title: 'Your Family',
      desc: 'Who needs to be included and what are the relevant family, generational and education considerations?',
      icon: Users
    },
    {
      title: 'Nationality & Residency',
      desc: 'Your current nationality and residence may influence available sovereign programs and tax jurisdictions.',
      icon: Compass
    },
    {
      title: 'Investment Profile',
      desc: 'Different pathways involve different investment structures, capital thresholds and lock-in requirements.',
      icon: TrendingUp
    },
    {
      title: 'Your Timeline',
      desc: 'Some objectives require immediate planning, while others can be approached systematically over time.',
      icon: Calendar
    },
    {
      title: 'Long-Term Strategy',
      desc: 'Mobility should fit harmoniously into your wider personal, family, and international business plans.',
      icon: ShieldCheck
    }
  ];

  const whyChooseMobility = [
    {
      title: '30+ Years of Experience',
      desc: 'Decades of international experience advising high-net-worth families and institutions.'
    },
    {
      title: 'Personalized Approach',
      desc: 'Every client is unique. We tailor our recommendations to your specific situation and objectives.'
    },
    {
      title: 'Global Network',
      desc: 'Strong relationships with legal partners, developers and institutions across jurisdictions.'
    },
    {
      title: 'Complete Confidentiality',
      desc: 'We handle every inquiry and application with the highest standards of discretion and security.'
    },
    {
      title: 'Strategic Perspective',
      desc: 'We look at mobility not as a transaction, but as a strategic asset for your life and business.'
    },
    {
      title: 'End-to-End Support',
      desc: 'From initial consultation through application and settlement, we guide you every step.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO (Dark Navy matching Freedom to Move.jpg) */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-[#031426] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A]">Global Mobility</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
                Global Mobility
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
                Freedom to Move. Opportunity Without Borders.
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light">
                Strategic Global Mobility Solutions for You and Your Family.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 font-light">
                We help individuals, families and entrepreneurs navigate citizenship by investment, residency programs and global mobility strategies designed to protect assets, enhance freedom and open doors around the world.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => {
                    const el = document.getElementById('mobility-solutions');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenConsultation('Mobility Specialist Consultation')}
                  className="px-6 py-3 border border-slate-500 hover:border-white text-white rounded-[4px] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Talk to a Mobility Specialist</span>
                </button>
              </div>
            </div>

            {/* Right Airport Family Photo (5 cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-[8px] overflow-hidden border border-white/10 shadow-2xl relative bg-[#031426]">
                <img 
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80" 
                  alt="Family in airport terminal overlooking runway" 
                  className="w-full h-[360px] object-cover filter brightness-90 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#071B35]/90 rounded-[4px] border border-white/10 text-left">
                  <span className="text-white font-serif text-xs font-medium block">Sovereign Mobility</span>
                  <span className="text-[#C9A15A] text-[10px]">Family Security • Generational Legacy</span>
                </div>
              </div>
            </div>

          </div>

          {/* 4 Pill Bar below Hero */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Citizenship by Investment</span>
                <span className="text-[10px] text-slate-400">Global travel freedom</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Residency by Investment</span>
                <span className="text-[10px] text-slate-400">International bases</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Golden Visa Programs</span>
                <span className="text-[10px] text-slate-400">EU & global pathways</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A] shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-white block">Global Mobility Advisory</span>
                <span className="text-[10px] text-slate-400">Confidential guidance</span>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 2. OUR APPROACH (Left text + 6 Cards right matching Freedom to Move.jpg) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column (5 Cols) */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                Our Approach
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal">
                A Strategic Approach to Global Mobility
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#667085] leading-relaxed">
                <p>
                  Mobility is more than a passport or a visa. It is a strategic life decision that impacts your freedom, your family's future, your assets and your global options.
                </p>
                <p>
                  We take a personalized, confidential approach, helping you evaluate your objectives, compare options and choose the path that best fits your goals.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    const el = document.getElementById('mobility-solutions');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 bg-[#071B35] hover:bg-[#031426] text-white rounded-[4px] text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right 6 Cards (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {approachCards.map((card, idx) => {
                const IconComponent = card.icon;
                return (
                  <div 
                    key={idx}
                    className="p-5 bg-[#F7F5EF] rounded-[6px] border border-[#182334]/10 space-y-2 hover:border-[#C9A15A]/60 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#071B35] flex items-center justify-center text-[#C9A15A]">
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="text-xs font-bold text-[#182334]">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-[#667085] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>


      {/* 3. OUR SOLUTIONS (4 Photo Cards matching Freedom to Move.jpg) */}
      <section id="mobility-solutions" className="py-16 lg:py-20 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Our Solutions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#182334] font-normal mt-1">
              Our Global Mobility Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {mobilitySolutions.map((sol) => (
              <div 
                key={sol.number}
                className="rounded-[8px] overflow-hidden border border-[#182334]/10 shadow-sm bg-white hover:border-[#C9A15A]/60 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-[#071B35]">
                    <img 
                      src={sol.image} 
                      alt={sol.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-[#071B35]/90 border border-white/10 text-xs font-serif font-bold text-[#C9A15A]">
                      {sol.number}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-serif text-base font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => onOpenConsultation(sol.title)}
                    className="w-full py-2 bg-[#F7F5EF] hover:bg-[#071B35] hover:text-white text-[#071B35] rounded-[4px] text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <span>{sol.action}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 4. WHY CLIENTS CHOOSE US (Dark Navy matching Freedom to Move.jpg) */}
      <section className="py-16 lg:py-20 bg-[#071B35] text-white border-b border-[#031426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Why Clients Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
              Why Clients Choose CTrustGlobal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {whyChooseMobility.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 bg-[#031426] border border-white/10 rounded-[8px] space-y-2 hover:border-[#C9A15A]/50 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#C9A15A]/20 flex items-center justify-center text-[#C9A15A] mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 5. CTA: YOUR GLOBAL FUTURE (Matching Freedom to Move.jpg) */}
      <section className="py-16 bg-[#031426] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
            Your Global Future
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
            Let's Build Your Global Future.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto font-light">
            Whether you are seeking greater freedom of movement, a European base, educational opportunities for your children or a strategic plan for your family's future, we are here to help.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenConsultation('Confidential Mobility Conversation')}
              className="px-8 py-3.5 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-semibold rounded-[4px] text-xs sm:text-sm flex items-center space-x-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>Start a Confidential Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('mobility-solutions');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 border border-slate-500 hover:border-white text-white rounded-[4px] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Explore Programs</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

import React from 'react';
import { ArrowRight, ChevronRight, Calendar, Clock, User, BookOpen } from 'lucide-react';
import { INSIGHTS, CEO_BOOKS } from '../../data/companyData';
import { PageId, NewsInsight, BookItem } from '../../types';

interface InsightsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectInsight: (insight: NewsInsight) => void;
  onSelectBook: (book: BookItem) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectInsight,
  onSelectBook
}) => {
  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO (Dark Navy) */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-[#031426] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A]">Insights & Intelligence</span>
          </div>

          <div className="max-w-3xl space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
              Market Intelligence & Perspectives
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
              Insights That Shape Markets.
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light">
              Strategic analysis on cross-border capital, sovereign trends and economic growth.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 font-light">
              Authored by Dr. Aly El Dakroury and the CTrustGlobal Research Directorate, providing empirical perspectives for institutional leaders, investors and global citizens.
            </p>
          </div>

        </div>
      </section>

      {/* 2. ARTICLES GRID */}
      <section className="py-16 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                className="rounded-[8px] overflow-hidden border border-[#182334]/10 shadow-sm bg-white hover:border-[#C9A15A]/60 transition-all cursor-pointer flex flex-col justify-between group text-left block no-underline"
              >
                <div>
                  <div className="h-48 w-full relative overflow-hidden bg-slate-800">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-[4px] bg-[#071B35]/90 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-[#C9A15A]">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center space-x-3 text-[11px] text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-[#C9A15A]" />
                        <span>{item.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-[#C9A15A]" />
                        <span>{item.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#667085] leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-[#182334]/10 flex items-center justify-between text-xs font-semibold text-[#071B35] group-hover:text-[#C9A15A]">
                    <span>Read Full Post</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOOKS & PUBLICATIONS */}
      <section className="py-16 bg-[#F7F5EF] border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Author & Thought Leader
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#182334] font-normal">
              Publications by Dr. Aly El Dakroury
            </h2>
            <p className="text-xs text-[#667085]">
              Authoritative books guiding international entrepreneurs, investors and families toward sovereign freedom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {CEO_BOOKS.map((book) => (
              <div 
                key={book.id}
                onClick={() => onSelectBook(book)}
                className="bg-white rounded-xl border border-[#182334]/10 shadow-sm hover:shadow-xl hover:border-[#C9A15A]/60 transition-all cursor-pointer group flex flex-col justify-between overflow-hidden"
              >
                {book.coverImage && (
                  <div className="p-4 bg-[#F7F5EF] flex justify-center items-center border-b border-[#182334]/10">
                    <div className="w-32 aspect-[3/4] rounded shadow-md overflow-hidden bg-[#071B35]">
                      <img 
                        src={book.coverImage} 
                        alt={book.title} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                )}
                
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#C9A15A]">
                      <span>{book.category}</span>
                      <span>{book.language === 'Arabic' ? 'العربية' : 'English'}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors leading-snug">
                      {book.title}
                    </h3>
                    <span className="text-xs text-[#667085] block font-medium">{book.subtitle}</span>
                    <p className="text-xs text-[#667085] leading-relaxed line-clamp-3">
                      {book.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#182334]/10 flex items-center justify-between text-xs font-semibold text-[#071B35] group-hover:text-[#C9A15A]">
                    <span>Explore Monograph Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <section className="py-14 bg-[#071B35] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                Engage Our Strategic Directorate.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Request tailored geopolitical and economic intelligence briefing for your executive board or family office.
              </p>
            </div>

            <div className="shrink-0">
              <button
                onClick={() => onOpenConsultation('Intelligence Briefing Request')}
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

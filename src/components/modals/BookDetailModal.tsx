import React, { useState } from 'react';
import { X, ArrowRight, BookOpen, ExternalLink, Quote, FileText, CheckCircle2, Bookmark, Layers, Globe2 } from 'lucide-react';
import { BookItem } from '../../types';

interface BookDetailModalProps {
  book: BookItem | null;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  onClose,
  onOpenConsultation
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'chapters' | 'themes'>('overview');

  if (!book) return null;

  const isArabic = book.language === 'Arabic';

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto font-sans animate-fade-in">
      <div 
        className="bg-white border border-[#182334]/15 rounded-xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* 1. Modal Top Bar */}
        <div className="px-6 py-4 bg-[#071B35] text-white border-b border-[#031426] flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-[#C9A15A]/20 border border-[#C9A15A]/30 flex items-center justify-center text-[#C9A15A]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 text-[10px] tracking-widest uppercase font-semibold text-[#C9A15A]">
                <span>Monograph Series</span>
                <span aria-hidden="true">·</span>
                <span>Dr. Aly El Dakroury</span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-white font-medium line-clamp-1">
                {book.title}
              </h3>
            </div>
          </div>
          
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. Interactive Navigation Tabs */}
        <div className="px-6 py-2.5 bg-[#F7F5EF] border-b border-[#182334]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-[#071B35] text-white shadow-sm'
                  : 'text-[#667085] hover:text-[#071B35] hover:bg-black/5'
              }`}
            >
              Overview & Synopsis
            </button>
            <button
              onClick={() => setActiveTab('chapters')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'chapters'
                  ? 'bg-[#071B35] text-white shadow-sm'
                  : 'text-[#667085] hover:text-[#071B35] hover:bg-black/5'
              }`}
            >
              Table of Contents ({book.tableOfContents?.length || 6})
            </button>
            <button
              onClick={() => setActiveTab('themes')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'themes'
                  ? 'bg-[#071B35] text-white shadow-sm'
                  : 'text-[#667085] hover:text-[#071B35] hover:bg-black/5'
              }`}
            >
              Key Strategic Takeaways
            </button>
          </div>

          <span className="hidden sm:inline-block text-[11px] text-[#667085] font-medium">
            {book.publishedYear}
          </span>
        </div>

        {/* 3. Modal Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-grow">
          
          {/* Top Hero Card: Book Visual + High-Level Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] p-5 sm:p-6 rounded-xl border border-[#182334]/10">
            {/* Book Cover Visual (4 cols) */}
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[200px] aspect-[3/4] rounded-lg overflow-hidden shadow-xl border border-[#182334]/20 relative bg-[#071B35] group">
                {book.coverImage ? (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-white bg-gradient-to-br from-[#071B35] to-[#031426]">
                    <BookOpen className="w-12 h-12 text-[#C9A15A] mb-2" />
                    <span className="font-serif text-sm font-semibold">{book.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 pointer-events-none rounded-lg" />
              </div>
              
              <div className="mt-3 flex items-center gap-2 text-xs text-[#667085]">
                <Layers className="w-3.5 h-3.5 text-[#C9A15A]" />
                <span>{book.pages || '250+ Pages'}</span>
                <span aria-hidden="true">·</span>
                <span>Hardcover & Digital</span>
              </div>
            </div>

            {/* Book Header Data (8 cols) */}
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#C9A15A] font-semibold">
                <Globe2 className="w-3.5 h-3.5" />
                <span>{book.category}</span>
                <span aria-hidden="true">·</span>
                <span>{book.language === 'Arabic' ? 'الطبعة العربية' : 'English Edition'}</span>
              </div>

              <h2 className={`font-serif text-2xl sm:text-3xl text-[#071B35] leading-snug font-normal ${isArabic ? 'text-right' : ''}`}>
                {book.title}
              </h2>
              
              <p className={`text-xs sm:text-sm text-[#071B35] font-medium leading-relaxed ${isArabic ? 'text-right' : ''}`}>
                {book.subtitle}
              </p>

              {/* Pull quote banner */}
              {book.quote && (
                <div className={`p-4 bg-white rounded-lg border-l-3 border-[#C9A15A] shadow-xs text-xs sm:text-sm text-[#182334] font-serif italic leading-relaxed my-2 ${isArabic ? 'border-l-0 border-r-3 text-right' : ''}`}>
                  <Quote className="w-4 h-4 text-[#C9A15A] mb-1 opacity-80 inline mr-1.5" />
                  "{book.quote}"
                </div>
              )}

              {/* Target Audience */}
              {book.targetAudience && (
                <div className="pt-1 text-xs text-[#667085]">
                  <span className="font-bold text-[#071B35]">Intended Readership: </span>
                  <span>{book.targetAudience}</span>
                </div>
              )}
            </div>
          </div>

          {/* Tab 1: Overview & Long-Form Synopsis */}
          {activeTab === 'overview' && (
            <div className="space-y-4 text-xs sm:text-sm text-[#475467] leading-relaxed animate-fade-in">
              <h4 className="font-serif text-lg text-[#071B35] font-semibold">
                About This Publication
              </h4>
              <p className={`text-[#182334] text-sm leading-relaxed ${isArabic ? 'text-right text-base' : ''}`}>
                {book.description}
              </p>
              <p className="leading-relaxed">
                Authored by Dr. Aly El Dakroury, Founder and CEO of CTrustGlobal, this monograph distills more than three decades of empirical experience navigating global trade, cross-border corporate governance, sovereign citizenship frameworks, and foreign direct investment.
              </p>
              <div className="p-4 bg-[#F7F5EF] rounded-lg border border-[#182334]/10 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#071B35] block">
                  Publication Highlights
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#475467]">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                    <span>Real-world case studies across 15+ jurisdictions</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                    <span>Compliance with sovereign immigration and corporate law</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                    <span>Practical decision matrix for family offices and entrepreneurs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                    <span>Direct foresight on global capital flow reallocations</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Tab 2: Table of Contents */}
          {activeTab === 'chapters' && (
            <div className="space-y-3 animate-fade-in">
              <h4 className="font-serif text-lg text-[#071B35] font-semibold mb-2">
                Table of Contents & Curriculum
              </h4>
              <div className="space-y-2">
                {book.tableOfContents && book.tableOfContents.map((chapter, index) => (
                  <div 
                    key={index}
                    className={`p-3.5 bg-white rounded-lg border border-[#182334]/10 hover:border-[#C9A15A]/40 transition-colors flex items-center justify-between ${isArabic ? 'flex-row-reverse text-right' : ''}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-full bg-[#071B35]/5 text-[#071B35] flex items-center justify-center text-xs font-mono font-bold shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-[#182334]">
                        {chapter}
                      </span>
                    </div>
                    <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Key Themes */}
          {activeTab === 'themes' && (
            <div className="space-y-3 animate-fade-in">
              <h4 className="font-serif text-lg text-[#071B35] font-semibold mb-2">
                Core Strategic Principles
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {book.keyThemes && book.keyThemes.map((theme, index) => (
                  <div 
                    key={index}
                    className={`p-4 bg-[#F7F5EF] rounded-lg border border-[#182334]/10 flex items-start space-x-3 ${isArabic ? 'flex-row-reverse text-right space-x-reverse' : ''}`}
                  >
                    <div className="w-6 h-6 rounded-md bg-[#C9A15A] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <div className="space-y-0.5">
                      <h5 className="text-xs sm:text-sm font-semibold text-[#071B35]">
                        {theme}
                      </h5>
                      <p className="text-xs text-[#667085] leading-relaxed">
                        Explored in detail with regulatory examples, structured execution templates, and institutional case studies.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* 4. Modal Action Footer */}
        <div className="px-6 py-4 bg-[#F7F5EF] border-t border-[#182334]/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-2 text-xs text-[#667085]">
            <Bookmark className="w-4 h-4 text-[#C9A15A]" />
            <span>CTrustGlobal Executive Monograph Series</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {book.externalUrl && (
              <a
                href={book.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold text-[#071B35] bg-white border border-[#182334]/20 hover:border-[#071B35] rounded-md transition-colors flex items-center space-x-1.5 shadow-2xs whitespace-nowrap"
              >
                <span>View on CTGS.ca</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#667085]" />
              </a>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenConsultation(`Executive Monograph Inquiry: ${book.title}`);
              }}
              className="px-5 py-2 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-md flex items-center space-x-2 shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Request Reading Copy</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A15A]" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

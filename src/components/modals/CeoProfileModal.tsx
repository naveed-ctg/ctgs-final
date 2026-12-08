import React from 'react';
import { X, Award, Globe, Building2, Lightbulb, ArrowRight, BookOpen, Mail } from 'lucide-react';
import { COMPANY_INFO, CEO_BOOKS } from '../../data/companyData';
import { BookItem } from '../../types';

interface CeoProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectBook: (book: BookItem) => void;
}

export const CeoProfileModal: React.FC<CeoProfileModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation,
  onSelectBook
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white border border-[#182334]/15 rounded-[8px] max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]">
        
        {/* Header */}
        <div className="p-6 bg-[#071B35] text-white border-b border-[#031426] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
              Executive Profile & Leadership
            </span>
            <h3 className="font-serif text-2xl text-white font-normal mt-0.5">
              Dr. Aly El Dakroury
            </h3>
            <p className="text-xs text-[#C9A15A]">Founder & CEO • CTrustGlobal</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-[6px] hover:bg-white/10 text-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Image & Signature (4 cols) */}
            <div className="md:col-span-4 space-y-4">
              <div className="rounded-[8px] overflow-hidden border border-[#182334]/10 shadow-md relative bg-[#071B35]">
                <img 
                  src="/assets/dr-aly-podcast.jpg" 
                  alt="Dr. Aly El Dakroury" 
                  className="w-full h-72 object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 bg-[#071B35] text-center border-t border-white/10">
                  <span className="font-serif italic text-lg text-[#C9A15A] tracking-wider">
                    Aly El Dakroury
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#F7F5EF] rounded-[6px] border border-[#182334]/10 space-y-2 text-xs">
                <span className="font-bold text-[#071B35] block">Specialized Practices:</span>
                <p className="text-[#667085]">International Strategy • Cross-Border Syndication • Global Mobility Governance • Bilateral Alliances</p>
              </div>
            </div>

            {/* Right Biography & Perspective (8 cols) */}
            <div className="md:col-span-8 space-y-4 text-xs sm:text-sm text-[#667085] leading-relaxed">
              <h4 className="font-serif text-xl text-[#182334] font-normal">
                Three Decades of Global Entrepreneurship & Strategic Impact
              </h4>
              
              <p>
                Dr. Aly El Dakroury is the Founder and CEO of CTrustGlobal. With more than three decades of experience spanning entrepreneurship, investment, development, strategic partnerships and global mobility, Dr. El Dakroury has built lasting relationships and created opportunities across international markets.
              </p>

              <p>
                Beginning in 1996, he launched and managed operating companies across construction, education, and international trade, establishing resilient businesses that created substantial employment and economic capability. Over the ensuing decades, he expanded his leadership into cross-border investment syndications and sovereign advisory, bridging institutional capital with major regional infrastructure projects.
              </p>

              <p>
                Recognizing the critical importance of jurisdictional diversification for modern entrepreneurs and family offices, Dr. El Dakroury pioneered strategic global mobility frameworks, enabling clients to secure citizenship, residency, and generational security through direct, compliant government programs.
              </p>

              {/* 4 Pillars Grid */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                {COMPANY_INFO.ceo.pillars.map((pillar, idx) => (
                  <div key={idx} className="p-3 bg-[#F7F5EF] rounded-[4px] border border-[#182334]/10 space-y-1 text-left">
                    <span className="font-serif font-bold text-xs text-[#071B35] block">
                      {pillar.title}
                    </span>
                    <p className="text-[11px] text-[#667085]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* Authored Books Section */}
          <div className="pt-6 border-t border-[#182334]/10 space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                Author & Thought Leader
              </span>
              <h4 className="font-serif text-xl text-[#182334] font-normal">
                Publications by Dr. Aly El Dakroury
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CEO_BOOKS.map((book) => (
                <div 
                  key={book.id}
                  onClick={() => {
                    onClose();
                    onSelectBook(book);
                  }}
                  className="p-3 sm:p-4 bg-[#F7F5EF] rounded-lg border border-[#182334]/10 hover:border-[#C9A15A]/60 transition-all cursor-pointer space-y-3 group text-left flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    {book.coverImage && (
                      <div className="w-full aspect-[3/4] max-h-40 rounded overflow-hidden shadow-xs border border-[#182334]/15 bg-[#071B35] relative">
                        <img 
                          src={book.coverImage} 
                          alt={book.title} 
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[10px] text-[#C9A15A] font-semibold uppercase tracking-wider">
                      <span>{book.category}</span>
                      <span>{book.language === 'Arabic' ? 'العربية' : 'English'}</span>
                    </div>
                    <h5 className="font-serif text-sm font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors leading-snug line-clamp-2">
                      {book.title}
                    </h5>
                    <p className="text-[11px] text-[#667085] line-clamp-2">
                      {book.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#071B35] group-hover:text-[#C9A15A] flex items-center space-x-1 pt-1 border-t border-[#182334]/10">
                    <span>Explore Monograph</span>
                    <ArrowRight className="w-3 h-3 text-[#C9A15A]" />
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F7F5EF] border-t border-[#182334]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#667085]">
            For executive board inquiries or strategic dialogue directly with Dr. El Dakroury:
          </span>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                onClose();
                onOpenConsultation('Direct Inquiry with Dr. Aly El Dakroury');
              }}
              className="px-5 py-2 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-[4px] cursor-pointer flex items-center space-x-1.5"
            >
              <span>Request Strategic Dialogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

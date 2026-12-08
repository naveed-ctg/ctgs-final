import React from 'react';
import { X, ArrowRight, CheckCircle2, Building2, Globe } from 'lucide-react';
import { SectorItem } from '../../types';

interface SectorDetailModalProps {
  sector: SectorItem | null;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
}

export const SectorDetailModal: React.FC<SectorDetailModalProps> = ({
  sector,
  onClose,
  onOpenConsultation
}) => {
  if (!sector) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white border border-[#182334]/15 rounded-[8px] max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]">
        
        {/* Header Image */}
        <div className="relative h-48 sm:h-56 w-full bg-[#071B35]">
          <img 
            src={sector.image} 
            alt={sector.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/50 to-transparent"></div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-white/80 hover:text-white bg-black/40 rounded-[4px] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-left">
            <span className="text-xs font-serif font-bold text-[#C9A15A]">
              Sector {sector.number} • Strategic Advisory
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-tight mt-0.5">
              {sector.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto text-xs sm:text-sm text-[#667085] leading-relaxed">
          <p className="text-[#182334] font-medium">
            {sector.description}
          </p>

          <p>
            CTrustGlobal works collaboratively with institutional investors, project developers, and government authorities to identify, evaluate, and structure strategic initiatives in this sector.
          </p>

          {sector.highlights && sector.highlights.length > 0 && (
            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#071B35] mb-2">
                Core Execution Capabilities:
              </h4>
              <ul className="space-y-2">
                {sector.highlights.map((h, i) => (
                  <li key={i} className="flex items-center space-x-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A15A] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F7F5EF] border-t border-[#182334]/10 flex items-center justify-between">
          <span className="text-xs text-[#667085]">Interested in opportunities in this sector?</span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation(`Sector Inquiry: ${sector.title}`);
            }}
            className="px-5 py-2 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-[4px] flex items-center space-x-2 cursor-pointer"
          >
            <span>Inquire With Advisory Team</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};

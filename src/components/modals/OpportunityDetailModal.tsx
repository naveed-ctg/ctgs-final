import React from 'react';
import { X, ArrowRight, MapPin, Tag, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { InvestmentOpportunity } from '../../types';

interface OpportunityDetailModalProps {
  opportunity: InvestmentOpportunity | null;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
}

export const OpportunityDetailModal: React.FC<OpportunityDetailModalProps> = ({
  opportunity,
  onClose,
  onOpenConsultation
}) => {
  if (!opportunity) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white border border-[#182334]/15 rounded-[8px] max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]">
        
        {/* Header Image */}
        <div className="relative h-48 sm:h-56 w-full bg-[#071B35]">
          <img 
            src={opportunity.image} 
            alt={opportunity.title} 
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
              {opportunity.category} • Selected Opportunity
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-tight mt-0.5">
              {opportunity.title}
            </h3>
            <p className="text-xs text-slate-300 flex items-center space-x-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#C9A15A]" />
              <span>{opportunity.location}</span>
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto text-xs sm:text-sm text-[#667085] leading-relaxed">
          <p className="text-[#182334] font-medium">
            {opportunity.description}
          </p>

          {opportunity.metrics && (
            <div className="p-3 bg-[#F7F5EF] rounded-[6px] border border-[#182334]/10 text-xs">
              <span className="font-bold text-[#071B35] block mb-1">Key Financial & Asset Metrics:</span>
              <span className="text-[#C9A15A] font-semibold">{opportunity.metrics}</span>
            </div>
          )}

          <p>
            Full Information Memorandums, feasibility models, and sovereign due diligence dossiers are available to verified institutional investors and family offices under bilateral non-disclosure agreements.
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F7F5EF] border-t border-[#182334]/10 flex items-center justify-between">
          <span className="text-xs text-[#667085]">Request Project Dossier</span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation(`Opportunity Dossier: ${opportunity.title}`);
            }}
            className="px-5 py-2 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-[4px] flex items-center space-x-2 cursor-pointer"
          >
            <span>Request Information Memorandum</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};

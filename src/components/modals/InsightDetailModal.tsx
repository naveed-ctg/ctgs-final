import React from 'react';
import { X, ArrowRight, Calendar, User, Clock, Share2 } from 'lucide-react';
import { NewsInsight } from '../../types';

interface InsightDetailModalProps {
  insight: NewsInsight | null;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
}

export const InsightDetailModal: React.FC<InsightDetailModalProps> = ({
  insight,
  onClose,
  onOpenConsultation
}) => {
  if (!insight) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white border border-[#182334]/15 rounded-[8px] max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]">
        
        {/* Header Image */}
        {insight.image && (
          <div className="relative h-44 sm:h-52 w-full bg-[#071B35]">
            <img 
              src={insight.image} 
              alt={insight.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/40 to-transparent"></div>
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 text-white/80 hover:text-white bg-black/40 rounded-[4px] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-6 right-6 text-left">
              <span className="text-xs font-serif font-bold text-[#C9A15A]">
                {insight.category} • Strategic Intelligence
              </span>
              <h3 className="font-serif text-lg sm:text-xl text-white font-normal leading-tight mt-0.5">
                {insight.title}
              </h3>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto text-xs sm:text-sm text-[#667085] leading-relaxed">
          <div className="flex items-center space-x-4 text-xs text-slate-500 pb-3 border-b border-[#182334]/10">
            <span className="flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C9A15A]" />
              <span>{insight.date}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C9A15A]" />
              <span>{insight.readTime}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <User className="w-3.5 h-3.5 text-[#C9A15A]" />
              <span>{insight.author}</span>
            </span>
          </div>

          <p className="text-[#182334] font-medium text-sm leading-relaxed">
            {insight.summary}
          </p>

          <p>
            Cross-border macroeconomics in the current period demand rigorous alignment between sovereign policies and private capital deployment. Key findings indicate that mid-market enterprises successfully navigating international expansion prioritize established bilateral networks and compliant institutional structuring over generic market penetration tactics.
          </p>

          <p>
            At CTrustGlobal, our advisory directorate works closely with leadership boards to distill market data into actionable cross-border momentum.
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F7F5EF] border-t border-[#182334]/10 flex items-center justify-between">
          <span className="text-xs text-[#667085]">Published by CTrustGlobal Research Directorate</span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation(`Insight Inquiry: ${insight.title}`);
            }}
            className="px-5 py-2 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-[4px] flex items-center space-x-2 cursor-pointer"
          >
            <span>Discuss This Topic</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};

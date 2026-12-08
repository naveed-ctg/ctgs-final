import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  CheckCircle2, 
  Quote, 
  ArrowRight, 
  Bookmark, 
  Building2,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { NewsInsight, PageId } from '../../types';
import { INSIGHTS } from '../../data/companyData';
import { updatePageMetadata } from '../../seoConfig';

interface BlogPostPageProps {
  insight: NewsInsight;
  onNavigate: (page: PageId, detailId?: string) => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectInsight: (insight: NewsInsight) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  insight,
  onNavigate,
  onOpenConsultation,
  onSelectInsight
}) => {
  // Update SEO and scroll to top on mount / change
  useEffect(() => {
    updatePageMetadata(insight.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [insight.id]);

  const relatedInsights = INSIGHTS.filter(i => i.id !== insight.id).slice(0, 2);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (navigator.share) {
      try {
        await navigator.share({
          title: insight.title,
          text: insight.summary,
          url
        });
      } catch (err) {
        // user cancelled or share failed silently
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      alert('Article link copied to clipboard!');
    }
  };

  return (
    <article className="min-h-screen bg-[#FBF9F5] text-[#182334] font-sans">
      
      {/* 1. Header / Breadcrumbs Bar */}
      <section className="bg-[#071B35] text-white pt-8 pb-12 lg:pt-10 lg:pb-16 border-b border-[#031426] relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <button 
              onClick={() => onNavigate('insights')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Insights
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A] truncate max-w-[200px] sm:max-w-xs">{insight.title}</span>
          </nav>

          {/* Category & Date Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-[4px] bg-[#C9A15A] text-[#071B35] text-xs font-bold uppercase tracking-wider">
              {insight.category}
            </span>
            <span className="text-xs text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C9A15A]" />
              {insight.date}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-xs text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C9A15A]" />
              {insight.readTime}
            </span>
          </div>

          {/* Main Title & Subtitle */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight mb-4">
            {insight.title}
          </h1>

          {insight.subtitle && (
            <p className="font-serif text-lg sm:text-xl text-[#C9A15A] font-light leading-relaxed mb-6">
              {insight.subtitle}
            </p>
          )}

          {/* Author Byline Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-left">
              <div className="w-11 h-11 rounded-full bg-[#C9A15A]/20 border border-[#C9A15A]/40 flex items-center justify-center text-[#C9A15A] font-serif font-bold text-base">
                {insight.author.charAt(0)}
              </div>
              <div>
                <span className="text-sm font-bold text-white block">
                  {insight.author}
                </span>
                <span className="text-xs text-slate-300 block">
                  {insight.authorRole || 'CTrustGlobal Strategic Research'}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleShare}
                className="px-3.5 py-1.5 rounded-[4px] bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer border border-white/10"
                title="Share article"
              >
                <Share2 className="w-3.5 h-3.5 text-[#C9A15A]" />
                <span>Share Post</span>
              </button>

              <button
                onClick={() => onNavigate('insights')}
                className="px-3.5 py-1.5 rounded-[4px] bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer shadow"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Insights</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Hero Image Banner */}
      {insight.image && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
          <div className="w-full aspect-[21/9] sm:aspect-[16/7] rounded-xl overflow-hidden shadow-2xl border border-[#182334]/15 bg-[#071B35]">
            <img 
              src={insight.image} 
              alt={insight.title} 
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      )}

      {/* 3. Main Article Body */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-xl border border-[#182334]/10 shadow-sm p-6 sm:p-10 lg:p-12 space-y-8 text-left">
            
            {/* Executive Abstract / Lead Paragraph */}
            <div className="p-6 bg-[#F7F5EF] rounded-lg border-l-4 border-[#C9A15A] text-sm sm:text-base text-[#182334] font-medium leading-relaxed">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A] block mb-1">
                Executive Intelligence Brief
              </span>
              {insight.summary}
            </div>

            {/* Pull Quote */}
            {insight.quote && (
              <figure className="my-8 p-6 bg-[#071B35] text-white rounded-lg relative overflow-hidden border border-[#C9A15A]/30">
                <Quote className="w-10 h-10 text-[#C9A15A]/20 absolute -top-1 -left-1" />
                <blockquote className="font-serif text-base sm:text-lg italic text-[#F7F5EF] relative z-10 leading-relaxed">
                  "{insight.quote}"
                </blockquote>
                <figcaption className="text-xs text-[#C9A15A] font-semibold mt-3 text-right">
                  — {insight.author}
                </figcaption>
              </figure>
            )}

            {/* Strategic Key Takeaways Box */}
            {insight.keyTakeaways && insight.keyTakeaways.length > 0 && (
              <div className="bg-[#FAF8F2] border border-[#C9A15A]/40 rounded-lg p-6 space-y-3">
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#071B35] flex items-center space-x-2">
                  <Bookmark className="w-4 h-4 text-[#C9A15A]" />
                  <span>Key Strategic Takeaways</span>
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#475467]">
                  {insight.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A15A] shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Long-form Content Paragraphs */}
            <div className="prose prose-slate max-w-none space-y-5 text-sm sm:text-base text-[#344054] leading-relaxed font-light">
              {insight.content ? (
                insight.content.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))
              ) : (
                <>
                  <p>
                    Cross-border macroeconomics in the current period demand rigorous alignment between sovereign policies and private capital deployment. Key empirical findings indicate that mid-market enterprises successfully navigating international expansion prioritize established bilateral networks and compliant institutional structuring over generic market penetration tactics.
                  </p>
                  <p>
                    At CTrustGlobal, our strategic advisory directorate works closely with corporate boards, family offices, and sovereign development funds to distill market intelligence into actionable cross-border momentum.
                  </p>
                </>
              )}
            </div>

            {/* Topic Tags */}
            {insight.tags && insight.tags.length > 0 && (
              <div className="pt-6 border-t border-[#182334]/10 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#667085] mr-2">
                  Topics:
                </span>
                {insight.tags.map((tag, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 bg-[#F7F5EF] text-[#071B35] text-xs rounded-full border border-[#182334]/10 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Author Bio Card */}
            <div className="pt-8 border-t border-[#182334]/10 bg-[#FAF8F2] p-6 rounded-lg flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              <div className="w-16 h-16 rounded-full bg-[#071B35] text-[#C9A15A] font-serif font-bold text-2xl flex items-center justify-center shrink-0 border-2 border-[#C9A15A]">
                {insight.author.charAt(0)}
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-base font-bold text-[#182334]">
                  About the Author: {insight.author}
                </h4>
                <p className="text-xs text-[#C9A15A] font-semibold">
                  {insight.authorRole || 'CTrustGlobal Executive Research'}
                </p>
                <p className="text-xs text-[#667085] leading-relaxed pt-1">
                  {insight.authorBio || 'Advising sovereign authorities, international corporations, and high-net-worth investors on multi-jurisdictional strategy, asset allocation, and global mobility.'}
                </p>
              </div>
            </div>

            {/* Executive Action Banner */}
            <div className="p-6 sm:p-8 bg-gradient-to-r from-[#071B35] to-[#0A2540] rounded-xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1.5 text-center md:text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Institutional Advisory Engagement
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-normal text-white">
                  Discuss This Topic With Our Executive Directorate
                </h3>
                <p className="text-xs text-slate-300 max-w-xl">
                  Arrange a private consultation to examine how this macroeconomic trend applies directly to your organization or family office portfolio.
                </p>
              </div>

              <button
                onClick={() => onOpenConsultation(`Insight Inquiry: ${insight.title}`)}
                className="px-6 py-3 bg-[#C9A15A] hover:bg-[#D9B873] text-[#071B35] font-bold text-xs rounded-[4px] flex items-center space-x-2 shrink-0 transition-colors shadow-lg cursor-pointer"
              >
                <span>Schedule Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* 4. Related Posts Section */}
          <div className="mt-12 space-y-6 text-left">
            <div className="flex items-center justify-between border-b border-[#182334]/15 pb-3">
              <h3 className="font-serif text-xl sm:text-2xl text-[#182334] font-normal">
                Related Strategic Insights
              </h3>
              <button
                onClick={() => onNavigate('insights')}
                className="text-xs font-semibold text-[#071B35] hover:text-[#C9A15A] flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <span>View All Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedInsights.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onSelectInsight(item)}
                  className="bg-white rounded-lg border border-[#182334]/10 shadow-sm hover:border-[#C9A15A]/60 transition-all cursor-pointer p-5 flex space-x-4 group text-left"
                >
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-24 h-24 rounded object-cover shrink-0 group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  <div className="space-y-1.5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A15A]">
                        {item.category}
                      </span>
                      <h4 className="font-serif text-sm font-bold text-[#182334] group-hover:text-[#C9A15A] transition-colors leading-snug line-clamp-2">
                        {item.title}
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {item.date} • {item.readTime}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </article>
  );
};

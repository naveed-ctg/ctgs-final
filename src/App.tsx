import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { InvestPage } from './components/pages/InvestPage';
import { MobilityPage } from './components/pages/MobilityPage';
import { InsightsPage } from './components/pages/InsightsPage';
import { BlogPostPage } from './components/pages/BlogPostPage';
import { ContactPage } from './components/pages/ContactPage';
import { CeoPage } from './components/pages/CeoPage';

// Modals
import { ExpertConsultationModal } from './components/modals/ExpertConsultationModal';
import { CeoProfileModal } from './components/modals/CeoProfileModal';
import { SectorDetailModal } from './components/modals/SectorDetailModal';
import { OpportunityDetailModal } from './components/modals/OpportunityDetailModal';
import { BookDetailModal } from './components/modals/BookDetailModal';
import { LegalModal } from './components/LegalModals';

// Types & Config
import { 
  PageId, 
  SectorItem, 
  InvestmentOpportunity, 
  BookItem, 
  NewsInsight 
} from './types';
import { parseRoute, getRoutePath, updatePageMetadata } from './seoConfig';
import { CEO_BOOKS, INSIGHTS } from './data/companyData';

export default function App() {
  // Initialize route from current browser window.location.pathname
  const initialRoute = typeof window !== 'undefined' 
    ? parseRoute(window.location.pathname) 
    : { page: 'home' as PageId, book: null, insight: null };

  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  
  // Modals state
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('Strategic Advisory');
  
  const [ceoModalOpen, setCeoModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'aml' | 'cookies' | null>(null);
  
  const [selectedSector, setSelectedSector] = useState<SectorItem | null>(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState<InvestmentOpportunity | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(initialRoute.book);
  const [selectedInsight, setSelectedInsight] = useState<NewsInsight | null>(initialRoute.insight);

  // Synchronize document title, meta tags, and handle browser back/forward buttons
  useEffect(() => {
    // Initial metadata load
    if (initialRoute.insight) {
      updatePageMetadata(initialRoute.insight.id);
    } else if (initialRoute.book) {
      updatePageMetadata(initialRoute.book.id);
    } else {
      updatePageMetadata(initialRoute.page);
    }

    const handlePopState = () => {
      const { page, book, insight } = parseRoute(window.location.pathname);
      setCurrentPage(page);
      setSelectedBook(book);
      setSelectedInsight(insight);
      if (insight) {
        updatePageMetadata(insight.id);
      } else if (book) {
        updatePageMetadata(book.id);
      } else {
        updatePageMetadata(page);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((page: PageId, detailId?: string) => {
    setCurrentPage(page);
    
    if (page === 'ceo' && detailId) {
      const book = CEO_BOOKS.find(b => b.id === detailId) || null;
      setSelectedBook(book);
      setSelectedInsight(null);
      const targetPath = getRoutePath(page, detailId);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page, detailId }, '', targetPath);
      }
      updatePageMetadata(detailId);
    } else if (page === 'insights' && detailId) {
      const insight = INSIGHTS.find(i => i.id === detailId) || null;
      setSelectedInsight(insight);
      setSelectedBook(null);
      const targetPath = getRoutePath(page, detailId);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page, detailId }, '', targetPath);
      }
      if (insight) updatePageMetadata(insight.id);
    } else {
      setSelectedBook(null);
      setSelectedInsight(null);
      const targetPath = getRoutePath(page);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page }, '', targetPath);
      }
      updatePageMetadata(page);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectInsight = useCallback((insight: NewsInsight) => {
    setCurrentPage('insights');
    setSelectedInsight(insight);
    setSelectedBook(null);
    const targetPath = getRoutePath('insights', insight.id);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: 'insights', insightId: insight.id }, '', targetPath);
    }
    updatePageMetadata(insight.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBook = useCallback((book: BookItem) => {
    setSelectedBook(book);
    setSelectedInsight(null);
    const targetPath = getRoutePath('ceo', book.id);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: 'ceo', bookId: book.id }, '', targetPath);
    }
    updatePageMetadata(book.id);
  }, []);

  const handleCloseBook = useCallback(() => {
    setSelectedBook(null);
    const targetPath = getRoutePath(currentPage);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: currentPage }, '', targetPath);
    }
    updatePageMetadata(currentPage);
  }, [currentPage]);

  const handleOpenConsultation = (topic: string = 'Strategic Advisory') => {
    setConsultationTopic(topic);
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#182334] flex flex-col font-sans selection:bg-[#C9A15A] selection:text-white">
      
      {/* 1. Universal Institutional Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* 2. Main Active Page View */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenCeoModal={() => setCeoModalOpen(true)}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
            onSelectInsight={handleSelectInsight}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenCeoModal={() => setCeoModalOpen(true)}
            onSelectBook={handleSelectBook}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {currentPage === 'invest' && (
          <InvestPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onSelectSector={(sec) => setSelectedSector(sec)}
            onSelectOpportunity={(opp) => setSelectedOpportunity(opp)}
          />
        )}

        {currentPage === 'mobility' && (
          <MobilityPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {currentPage === 'insights' && (
          selectedInsight ? (
            <BlogPostPage
              insight={selectedInsight}
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
              onSelectInsight={handleSelectInsight}
            />
          ) : (
            <InsightsPage
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
              onSelectInsight={handleSelectInsight}
              onSelectBook={handleSelectBook}
            />
          )
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {currentPage === 'ceo' && (
          <CeoPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onSelectBook={handleSelectBook}
          />
        )}
      </main>

      {/* 3. Universal Institutional Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
        onOpenLegalModal={(type) => setLegalModalType(type)}
        onOpenCeoModal={() => setCeoModalOpen(true)}
      />

      {/* 4. Interactive Modals */}
      
      {/* Consultation Modal */}
      <ExpertConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultTopic={consultationTopic}
      />

      {/* CEO Executive Profile Modal */}
      <CeoProfileModal
        isOpen={ceoModalOpen}
        onClose={() => setCeoModalOpen(false)}
        onOpenConsultation={handleOpenConsultation}
        onSelectBook={handleSelectBook}
      />

      {/* Sector Overview Modal */}
      <SectorDetailModal
        sector={selectedSector}
        onClose={() => setSelectedSector(null)}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Opportunity Memorandum Modal */}
      <OpportunityDetailModal
        opportunity={selectedOpportunity}
        onClose={() => setSelectedOpportunity(null)}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Book Publication Modal */}
      <BookDetailModal
        book={selectedBook}
        onClose={handleCloseBook}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Legal & Regulatory Disclosures Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

    </div>
  );
}

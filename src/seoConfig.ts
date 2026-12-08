import { PageId, BookItem, NewsInsight } from './types';
import { CEO_BOOKS, INSIGHTS } from './data/companyData';

export interface PageSEO {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    path: '/',
    title: 'CTrustGlobal Canada (CTGS) | International Strategy, Investment & Global Mobility',
    description: 'Official institutional website for CTrustGlobal: International Strategy, Investment & Development, Global Mobility, Economic Development, and Global Partnerships.'
  },
  about: {
    path: '/about',
    title: 'About Us | CTrustGlobal Canada (CTGS) - Institutional History & Governance',
    description: 'Learn about CTrustGlobal\'s institutional heritage since 1996, our strategic mission, executive governance, and global advisory network across 15 nations.'
  },
  services: {
    path: '/services',
    title: 'Services & Strategic Advisory | CTrustGlobal Canada (CTGS)',
    description: 'Institutional advisory, foreign direct investment facilitation, cross-border corporate structure, market entry strategies, and government relations.'
  },
  invest: {
    path: '/invest',
    title: 'Investment & Strategic Sectors | CTrustGlobal Canada (CTGS)',
    description: 'Explore high-impact investment opportunities in agribusiness, healthcare & life sciences, clean technology, and critical digital infrastructure.'
  },
  mobility: {
    path: '/mobility',
    title: 'Global Mobility & Sovereign Residency | CTrustGlobal Canada (CTGS)',
    description: 'Comprehensive sovereign mobility advisory: Citizenship-by-Investment (CBI), Residency-by-Investment (RBI), and institutional corporate relocation.'
  },
  insights: {
    path: '/insights',
    title: 'Insights, Intelligence & Publications | CTrustGlobal Canada (CTGS)',
    description: 'Macroeconomic intelligence, executive market briefings, published monographs by Dr. Aly El Dakroury, and strategic foreign investment insights.'
  },
  'global-investment-trends': {
    path: '/insights/global-investment-trends',
    title: 'Global Investment Trends in 2024 and Beyond | CTrustGlobal Strategic Insights',
    description: 'Analysis of cross-border capital reallocation, sovereign wealth shifts, and emerging market resilience amid changing monetary cycles by Dr. Aly El Dakroury.'
  },
  'expanding-internationally': {
    path: '/insights/expanding-internationally',
    title: 'Expanding Internationally: Key Success Factors | CTrustGlobal Insights',
    description: 'The critical imperatives for mid-market and enterprise leadership navigating jurisdictional entry, regulatory alignment, and local alliances.'
  },
  'infrastructure-growth': {
    path: '/insights/infrastructure-growth',
    title: 'Infrastructure Investment and Economic Growth | CTrustGlobal Insights',
    description: 'Examining the transformative multiplier effect of integrated logistics, energy corridors, and public-private capital collaborations.'
  },
  ceo: {
    path: '/ceo',
    title: 'Meet Dr. Aly El Dakroury | Founder & CEO - CTrustGlobal (CTGS)',
    description: 'Profile of Dr. Aly El Dakroury: Entrepreneur, Investor, International Strategic Consultant, and Author. Founder and CEO of CTrustGlobal.'
  },
  'freedom-you-deserve-en': {
    path: '/ceo/freedom-you-deserve-en/',
    title: 'How to Get the Freedom You Deserve | Book by Dr. Aly El Dakroury',
    description: 'A strategic blueprint for sovereign mobility, dual citizenship risk hedging, cross-border corporate architecture, and family legacy protection by Dr. Aly El Dakroury.'
  },
  'shaping-the-future-ar': {
    path: '/ceo/shaping-the-future-ar/',
    title: 'صناعة المستقبل (Shaping the Future) | كتاب الدكتور علي الدكروري',
    description: 'آفاق في الاقتصاد والتحولات العالمية والقيادة الاستراتيجية بقلم الدكتور علي الدكروري، المؤسس والرئيس التنفيذي لـ CTrustGlobal.'
  },
  'freedom-you-deserve-ar': {
    path: '/ceo/freedom-you-deserve-ar/',
    title: 'كيف تحصل على الحرية التي تستحقها | كتاب الدكتور علي الدكروري',
    description: 'دليلك الاستراتيجي للحرية المالية، والتنقل العالمي، والأمان العائلي بقلم الدكتور علي الدكروري.'
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | CTrustGlobal Canada (CTGS) - Global Directorate',
    description: 'Connect with CTrustGlobal\'s executive directorate in Toronto, Canada and international offices in Dubai and global commercial centers.'
  }
};

export function parseRoute(pathname: string): { 
  page: PageId; 
  book: BookItem | null;
  insight: NewsInsight | null;
} {
  if (typeof window === 'undefined') {
    return { page: 'home', book: null, insight: null };
  }

  // Normalize path (remove query string & trailing slashes, lowercase)
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';

  // Insight blog post routes under /insights/:id
  if (clean.startsWith('/insights/') && clean.length > '/insights/'.length) {
    const slug = clean.replace('/insights/', '');
    const foundInsight = INSIGHTS.find(i => i.id === slug) || null;
    if (foundInsight) {
      return { page: 'insights', book: null, insight: foundInsight };
    }
  }

  // Book specific routes under /ceo/
  if (clean.includes('/ceo/freedom-you-deserve-en') || clean.endsWith('/freedom-you-deserve-en')) {
    const book = CEO_BOOKS.find(b => b.id === 'freedom-you-deserve-en') || null;
    return { page: 'ceo', book, insight: null };
  }
  if (clean.includes('/ceo/shaping-the-future-ar') || clean.endsWith('/shaping-the-future-ar')) {
    const book = CEO_BOOKS.find(b => b.id === 'shaping-the-future-ar') || null;
    return { page: 'ceo', book, insight: null };
  }
  if (clean.includes('/ceo/freedom-you-deserve-ar') || clean.endsWith('/freedom-you-deserve-ar')) {
    const book = CEO_BOOKS.find(b => b.id === 'freedom-you-deserve-ar') || null;
    return { page: 'ceo', book, insight: null };
  }

  if (clean === '/about') return { page: 'about', book: null, insight: null };
  if (clean === '/services') return { page: 'services', book: null, insight: null };
  if (clean === '/invest') return { page: 'invest', book: null, insight: null };
  if (clean === '/mobility') return { page: 'mobility', book: null, insight: null };
  if (clean === '/insights') return { page: 'insights', book: null, insight: null };
  if (clean === '/ceo') return { page: 'ceo', book: null, insight: null };
  if (clean === '/contact') return { page: 'contact', book: null, insight: null };

  return { page: 'home', book: null, insight: null };
}

export function getRoutePath(page: PageId, detailId?: string): string {
  if (page === 'ceo' && detailId) {
    return `/ceo/${detailId}/`;
  }
  if (page === 'insights' && detailId) {
    return `/insights/${detailId}`;
  }
  if (page === 'home') return '/';
  return `/${page}`;
}

export function updatePageMetadata(key: string) {
  const matchedInsight = INSIGHTS.find(i => i.id === key);
  const seo = PAGE_SEO[key] || (matchedInsight ? {
    path: `/insights/${matchedInsight.id}`,
    title: `${matchedInsight.title} | CTrustGlobal Insights`,
    description: matchedInsight.summary
  } : PAGE_SEO.home);

  document.title = seo.title;

  const updateTag = (selector: string, attr: string, value: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement(selector.startsWith('meta') ? 'meta' : 'link');
      if (selector.includes('[name=')) {
        const name = selector.match(/name="([^"]+)"/)?.[1];
        if (name) el.setAttribute('name', name);
      } else if (selector.includes('[property=')) {
        const prop = selector.match(/property="([^"]+)"/)?.[1];
        if (prop) el.setAttribute('property', prop);
      } else if (selector.includes('[rel=')) {
        const rel = selector.match(/rel="([^"]+)"/)?.[1];
        if (rel) el.setAttribute('rel', rel);
      }
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  updateTag('meta[name="description"]', 'content', seo.description);
  updateTag('meta[property="og:title"]', 'content', seo.ogTitle || seo.title);
  updateTag('meta[property="og:description"]', 'content', seo.ogDescription || seo.description);

  if (typeof window !== 'undefined') {
    const fullUrl = window.location.origin + seo.path;
    updateTag('meta[property="og:url"]', 'content', fullUrl);
    updateTag('link[rel="canonical"]', 'href', fullUrl);
  }
}

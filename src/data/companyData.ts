import { ServiceItem, SectorItem, InvestmentOpportunity, BookItem, NewsInsight, MobilityProgram } from '../types';
import bookFreedomEnCover from '../assets/images/regenerated_image_1790331971583.jpg';
import bookShapingArCover from '../assets/images/regenerated_image_1790332071471.jpg';
import bookFreedomArCover from '../assets/images/regenerated_image_1790332150100.jpg';

export const COMPANY_INFO = {
  name: 'CTrustGlobal',
  legalName: 'CTrustGlobal Canada & International',
  shortName: 'CTGS',
  domain: 'ctgs.ca',
  alternateDomain: 'ctrustglobal.com',
  tagline: 'International Strategy | Investment | Economic Development',
  fullTagline: 'International Strategy | Investment | Economic Development | Global Partnerships | Global Mobility',
  foundingYear: 1996,
  yearsOfExperience: '30+',
  ceo: {
    name: 'Dr. Aly El Dakroury',
    title: 'Founder & CEO',
    subtitle: 'Entrepreneur. Investor. International Strategic Consultant. Author.',
    signature: 'Dr. Aly El Dakroury',
    bio: 'Founder and CEO of CTrustGlobal, Dr. Aly El Dakroury brings more than three decades of high-level international experience across strategy, investment, economic development, global mobility, and diplomatic advisory. In 2016, he was appointed Advisor to the Government of Dominica for Middle East investments and development initiatives. Today, he leads a global organization of over 160 professionals across 15 countries.',
    extendedBio: 'Starting his journey in 1996 across engineering, construction, and large-scale project execution, Dr. Aly El Dakroury steadily built a diversified multi-sector portfolio spanning international trade, education, and cross-border investment. Over thirty years, he has connected sovereign authorities, institutional investors, and global families with transformative opportunities. As an Associate Member of CMC-Ontario and a distinguished member of the Egypt-Canada Business Council, Dr. El Dakroury blends institutional governance with entrepreneurial agility.',
    quote: 'Strategy Creates Direction. Trust Creates Lasting Impact. Real investment begins with building minds and shaping the future.',
    appointments: [
      { role: 'Advisor to the Government of Dominica', year: 'Appointed 2016', detail: 'Strategic recommendations on foreign direct investment & Middle East economic initiatives' },
      { role: 'Associate Member, CMC-Ontario', year: 'Active Member', detail: 'Canadian Association of Management Consultants professional standards & ethics' },
      { role: 'Member, Egypt-Canada Business Council', year: 'Active Member', detail: 'Fostering bilateral trade, capital exchange, and commercial partnerships' },
      { role: 'Founder & CEO, CTrustGlobal', year: 'Est. 1996', detail: 'Direct operations and client advisory spanning 15 countries and 160+ team members' }
    ],
    metrics: [
      { label: 'Years of Experience', value: '30+' },
      { label: 'Global Team Members', value: '160+' },
      { label: 'Country Operations', value: '15' },
      { label: 'Authored Volumes', value: '3' }
    ],
    pillars: [
      { title: 'Three Decades of Multi-Sector Leadership', desc: 'Practical experience building and operating companies across engineering, education, trade, real estate, and finance.' },
      { title: 'Sovereign Advisory & Bilateral Diplomacy', desc: 'Direct government counsel on foreign direct investment, citizenship-by-investment governance, and regional initiatives.' },
      { title: 'Global Mobility & Jurisdictional Resilience', desc: 'Safeguarding family legacies and investor autonomy through authorized international citizenship and residency pathways.' },
      { title: 'Human Capital & Future-Building Mindset', desc: 'Cultivating future leadership through published literature, executive mentorship, and strategic economic foresight.' }
    ]
  },
  contacts: {
    uae: {
      city: 'Dubai, UAE',
      phone: '+971 4 570 3900',
      email: 'info@ctrustglobal.com'
    },
    canada: {
      address: '17-750 Oakdale Road, North York, ON M3N 2Z4, Canada',
      phone: '+1 (437) 374-5477',
      email: 'info@ctgs.ca'
    }
  },
  socials: [
    { name: 'LinkedIn', icon: 'Linkedin', url: 'https://linkedin.com' },
    { name: 'X (Twitter)', icon: 'Twitter', url: 'https://x.com' },
    { name: 'YouTube', icon: 'Youtube', url: 'https://youtube.com' },
    { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com' }
  ]
};

// 6 Core Capabilities from Designs
export const CAPABILITIES: ServiceItem[] = [
  {
    id: 'international-strategy',
    title: 'International Strategy',
    tagline: 'Strategic expansion and global market entry.',
    category: 'advisory',
    badge: '01',
    summary: 'Understanding markets and identifying opportunities for international growth.',
    features: [
      'Comprehensive cross-border market entry feasibility',
      'Geopolitical and regulatory risk evaluation',
      'Bilateral trade framework optimization',
      'Institutional stakeholder relationship architecture'
    ],
    icon: 'Globe'
  },
  {
    id: 'investment',
    title: 'Investment',
    tagline: 'Connecting capital with high-yield global assets.',
    category: 'investment',
    badge: '02',
    summary: 'Connecting investors with opportunities across international markets.',
    features: [
      'Cross-border syndication and private placement',
      'Commercial real estate and infrastructure structuring',
      'Due diligence, asset evaluation and risk assessment',
      'Strategic co-investment models'
    ],
    icon: 'TrendingUp'
  },
  {
    id: 'economic-development',
    title: 'Economic Development',
    tagline: 'Driving sustainable regional and industrial growth.',
    category: 'development',
    badge: '03',
    summary: 'Supporting initiatives that create value and drive economic opportunity.',
    features: [
      'Public-Private Partnerships (PPP) origination',
      'Special Economic Zone (SEZ) development strategy',
      'Industrial infrastructure and supply chain clustering',
      'Local workforce and capability empowerment'
    ],
    icon: 'Building2'
  },
  {
    id: 'international-business',
    title: 'International Business',
    tagline: 'Entering new markets with sustainable momentum.',
    category: 'business',
    badge: '04',
    summary: 'Supporting market entry, expansion and cross-border business development.',
    features: [
      'Targeted market introduction and joint venture setup',
      'Supply chain and distribution corridor establishment',
      'Cross-border compliance and corporate governance',
      'Local operational partnership matching'
    ],
    icon: 'Briefcase'
  },
  {
    id: 'global-partnerships',
    title: 'Global Partnerships',
    tagline: 'Unlocking bilateral institutional alliances.',
    category: 'partnerships',
    badge: '05',
    summary: 'Building relationships that unlock opportunities across borders.',
    features: [
      'Government and sovereign authority liaison',
      'Institutional investor consortium building',
      'High-level commercial alliance agreements',
      'Cross-sector multilateral collaboration'
    ],
    icon: 'Users2'
  },
  {
    id: 'global-mobility',
    title: 'Global Mobility',
    tagline: 'Freedom to move and sovereign security for families.',
    category: 'mobility',
    badge: '06',
    summary: 'Citizenship, residency and mobility solutions for a global future.',
    features: [
      'Direct government-authorized citizenship by investment channels',
      'European and Caribbean residency & Golden Visas',
      'Generational wealth and legacy migration structuring',
      'Apostille and sovereign due diligence oversight'
    ],
    icon: 'Compass'
  }
];

// 7 Sectors from Investment & Development
export const SECTORS: SectorItem[] = [
  {
    id: 'cross-border',
    number: '01',
    title: 'Cross-Border Investment & Market Entry',
    description: 'Connecting investors with international opportunities through market perspective, strategic evaluation and strong local relationships.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    highlights: ['Direct capital syndication', 'Market access feasibility', 'Institutional stakeholder governance']
  },
  {
    id: 'real-estate',
    number: '02',
    title: 'Real Estate & Hospitality',
    description: 'Exploring property, hospitality and tourism opportunities across growing markets and emerging destinations.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    highlights: ['Luxury resort assets', 'Mixed-use urban masterplans', 'Tourism corridor investment']
  },
  {
    id: 'industrial',
    number: '03',
    title: 'Industrial & Manufacturing',
    description: 'Supporting industrial development, manufacturing and supply chain opportunities across international markets.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    highlights: ['Advanced manufacturing plants', 'Logistics hub expansion', 'Industrial automation']
  },
  {
    id: 'agribusiness',
    number: '04',
    title: 'International Trade & Agribusiness',
    description: 'Connecting producers, businesses and markets through trade, commodities and agribusiness opportunities.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    highlights: ['Agricultural commodities', 'Export/import trade routes', 'Sustainable food security']
  },
  {
    id: 'education',
    number: '05',
    title: 'Education & Professional Development',
    description: 'Investing in education, training and professional development to build future capability and opportunity.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    highlights: ['Executive training academies', 'Higher education campuses', 'Youth vocational initiatives']
  },
  {
    id: 'infrastructure',
    number: '06',
    title: 'Engineering, Infrastructure & Energy',
    description: 'Exploring infrastructure, engineering and energy initiatives that support long-term growth and development.',
    image: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=800&q=80',
    highlights: ['Power and renewable utilities', 'Transportation arteries', 'Civil engineering works']
  },
  {
    id: 'strategic-partnerships',
    number: '07',
    title: 'Strategic Partnerships & Business Development',
    description: 'Creating meaningful partnerships between investors, businesses, institutions and strategic partners across borders.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
    highlights: ['Cross-border consortiums', 'Joint ventures', 'Public-private frameworks']
  }
];

// 4 Global Mobility Solutions
export const MOBILITY_SOLUTIONS = [
  {
    number: '01',
    title: 'Citizenship by Investment',
    description: 'A second citizenship can open doors to greater freedom, global access and a stronger future for your family.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    linkText: 'Explore Programs'
  },
  {
    number: '02',
    title: 'Residency by Investment',
    description: 'Build a European or international base with investment-linked residency options.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    linkText: 'Explore Programs'
  },
  {
    number: '03',
    title: 'Golden Visa Programs',
    description: 'Investment-linked residency programs that offer flexibility, lifestyle and long-term opportunities.',
    image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
    linkText: 'Explore Programs'
  },
  {
    number: '04',
    title: 'Global Mobility Advisory',
    description: 'Strategic guidance to help you choose the right pathway for your objectives, family and future.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    linkText: 'Start a Conversation'
  }
];

// Selected Investment Opportunities from Designs
export const SELECTED_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    id: 'luxury-resort',
    title: 'Luxury Resort Development',
    location: 'Dubai, UAE',
    category: 'Real Estate & Hospitality',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    description: 'Prime waterfront hospitality masterplan featuring branded residences, private marina access, and ultra-luxury guest suites in a premier global destination.',
    metrics: 'Target IRR: 18.5% • Ground-up Development'
  },
  {
    id: 'manufacturing-facility',
    title: 'Manufacturing Facility',
    location: 'Middle East',
    category: 'Industrial & Infrastructure',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    description: 'High-throughput manufacturing and distribution complex strategically positioned in an export free zone with direct access to major transshipment ports.',
    metrics: 'Operational Expansion • Long-Term Offtake'
  },
  {
    id: 'commercial-development',
    title: 'Commercial Development',
    location: 'Europe',
    category: 'International Business',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    description: 'Grade-A commercial office campus integrating sustainability certifications, institutional tenant leases, and flexible business event spaces.',
    metrics: 'Stabilized Yield: 8.2% • Core-Plus Asset'
  }
];

// Author & Thought Leader Books by Dr. Aly El Dakroury
export const CEO_BOOKS: BookItem[] = [
  {
    id: 'freedom-you-deserve-en',
    title: 'How to Get the Freedom You Deserve',
    subtitle: 'A Strategic Blueprint for Sovereign Mobility, Financial Independence & Geographic Freedom',
    category: 'Global Mobility & Sovereignty',
    language: 'English',
    color: '#071B35',
    coverImage: bookFreedomEnCover,
    publishedYear: 'First Published 2019 • Revised Edition',
    pages: '248 pages',
    externalUrl: 'https://ctgs.ca/ceo/freedom-you-deserve-en/',
    description: 'An authoritative strategic guide for international entrepreneurs, high-net-worth investors, and families seeking jurisdictional diversification. Dr. Aly El Dakroury dismantles the misconception of freedom as passive luck, reframing it as an actionable, disciplined plan spanning dual citizenship, geographic asset distribution, and generational continuity.',
    quote: 'Freedom is not a dream. Freedom is a plan. In an uncertain world, your greatest asset is the sovereign option to choose where you live, build, and prosper.',
    keyThemes: [
      'Dual Citizenship & Global Mobility as Strategic Risk Hedging',
      'Geographic & Capital Asset Allocation Across Resilient Jurisdictions',
      'Foreign Corporate Entities & Cross-Border Wealth Protection',
      'Family Continuity & Educational Security for the Next Generation',
      'Transitioning from Local Systemic Vulnerability to Sovereign Autonomy'
    ],
    tableOfContents: [
      'Chapter 1: The Reality of Modern Borders & Sovereign Vulnerability',
      'Chapter 2: Why Wealth Without Mobility Is Structurally Incomplete',
      'Chapter 3: Second Citizenship: The Ultimate Legal Insurance Policy',
      'Chapter 4: Cross-Border Asset Architecture & International Entities',
      'Chapter 5: Family Governance: Passing Sovereign Autonomy to Heirs',
      'Chapter 6: Execution Roadmap: Crafting Your Personal Freedom Plan'
    ],
    targetAudience: 'Global Entrepreneurs, Family Offices, C-Suite Executives, Cross-Border Investors'
  },
  {
    id: 'shaping-the-future-ar',
    title: 'صناعة المستقبل (Shaping the Future)',
    subtitle: 'آفاق في الاقتصاد والتحولات العالمية والقيادة الاستراتيجية',
    arabicTitle: 'صناعة المستقبل',
    arabicSubtitle: 'آفاق في الاقتصاد والتحولات العالمية والقيادة الاستراتيجية',
    category: 'الفكر الاقتصادي والقيادة الاستراتيجية',
    language: 'Arabic',
    color: '#0D382A',
    coverImage: bookShapingArCover,
    publishedYear: 'صدر عام 2026',
    pages: '312 صفحة',
    externalUrl: 'https://ctgs.ca/ceo/shaping-the-future-ar/',
    description: 'رؤية استشرافية عميقة لقوى الاقتصاد العالمي المعاصر والتحولات الجيوسياسية المتسارعة. يستند د. علي الدكروري إلى أكثر من ثلاثة عقود من الخبرة الاستثمارية الدولية ليقدم خارطة طريق لصناع القرار ورواد الأعمال، مؤكداً أن الاستثمار الحقيقي يبدأ ببناء العقول واستباق المتغيرات بدلاً من الاكتفاء برد الفعل.',
    quote: 'الاستثمار الحقيقي يبدأ ببناء العقول وصناعة المستقبل؛ فإدارة البيانات تقود إلى الفهم العميق، والفهم يمنحك القدرة على اتخاذ القرار وإعادة تشكيل الواقع.',
    keyThemes: [
      'التحولات الاقتصادية الكبرى وإعادة تموضع القوى المالية العالمية',
      'صناعة القرار الاستثماري المبني على الفهم المعمق واستشراف المستقبل',
      'المواطنة العالمية والتنقل الاستراتيجي كركيزة للنمو المستدام',
      'بناء العقول والقيادة المؤسسية في عصر الثورة الصناعية الرابعة',
      'الشراكات الدولية العابرة للحدود وخلق القيمة التراكمية'
    ],
    tableOfContents: [
      'الفصل الأول: ملامح النظام الاقتصادي العالمي الجديد',
      'الفصل الثاني: استشراف المستقبل: كيف تتموضع قبل وقوع التحول؟',
      'الفصل الثالث: رأس المال الذكي: الاستثمار بين الفرص والتحديات',
      'الفصل الرابع: المواطنة العالمية كمحرك للتوسع التجاري العابر للحدود',
      'الفصل الخامس: القيادة الاستراتيجية وبناء المنظومات المستدامة',
      'الفصل السادس: صناعة المستقبل في المنطقة العربية والعالم'
    ],
    targetAudience: 'المستثمرون، قادة المؤسسات، صناع القرار، ورواد الأعمال الدوليون'
  },
  {
    id: 'freedom-you-deserve-ar',
    title: 'كيف تحصل على الحرية التي تستحقها',
    subtitle: 'دليلك الاستراتيجي للحرية المالية، والتنقل العالمي، والأمان العائلي',
    arabicTitle: 'كيف تحصل على الحرية التي تستحقها',
    arabicSubtitle: 'دليلك الاستراتيجي للحرية المالية، والتنقل العالمي، والأمان العائلي',
    category: 'التطوير الذاتي والاستقلال السيادي',
    language: 'Arabic',
    color: '#0A2540',
    coverImage: bookFreedomArCover,
    publishedYear: 'صدر عام 2026',
    pages: '276 صفحة',
    externalUrl: 'https://ctgs.ca/ceo/freedom-you-deserve-ar/',
    description: 'إضافة ثرية للمكتبة العربية تطرح مفهوم الحرية ليس كفكرة مجردة أو أمنية عابرة، بل كقضية إنسانية ترتبط ارتباطاً وثيقاً بالوعي، والمسؤولية، والقدرة على اتخاذ قرارات مصيرية مدروسة. يتناول الكتاب آليات تأمين العائلة، وتوسيع آفاق التنقل الدولي، وتأسيس استثمارات وشركات عابرة للحدود لحماية الإرث المالي.',
    quote: 'الحرية الحقيقية ليست مجرد امتلاك للثروة، بل هي امتلاك خيارات واعية، والقدرة على الحركة عبر الحدود بأمان، وحماية مستقبل من تحب في عالم سريع التغير.',
    keyThemes: [
      'مفهوم الحرية بين الوعي الإنساني والمسؤولية العملية',
      'الجنسية المزدوجة وبرامج الإقامة الاستثمارية لحماية الحقوق',
      'تأسيس الشركات الخارجية وإدارة الأصول بذكاء قانوني ومؤسسي',
      'الأمان العائلي وتأمين التعليم وفرص العمل للأجيال القادمة',
      'خطة عمل استراتيجية للتحرر من القيود الجغرافية والمالية'
    ],
    tableOfContents: [
      'الفصل الأول: معنى الحرية في القرن الحادي والعشرين',
      'الفصل الثاني: وهم القيود وكيف نكسر التبعية الجغرافية؟',
      'الفصل الثالث: خيارات الجنسية الثانية والإقامة الاستثمارية عالمياً',
      'الفصل الرابع: إدارة الثروة وحماية الأصول ضد المخاطر غير المتوقعة',
      'الفصل الخامس: مستقبل الأسرة: التعليم والأمان العابر للحدود',
      'الفصل السادس: خطواتك العملية لصياغة خطة الحرية الخاصة بك'
    ],
    targetAudience: 'الأسر العربية الطموحة، المستثمرون، والباحثون عن الحماية القانونية والسيادية لأصولهم'
  }
];

// Insights That Shape Markets - Comprehensive Strategic Blog Posts
export const INSIGHTS: NewsInsight[] = [
  {
    id: 'global-investment-trends',
    title: 'Global Investment Trends in 2024 and Beyond',
    subtitle: 'Cross-Border Capital Reallocation, Sovereign Wealth Shifts & Strategic Market Resilience',
    date: 'March 2024',
    category: 'Investment',
    readTime: '6 min read',
    author: 'Dr. Aly El Dakroury',
    authorRole: 'Founder & CEO, CTrustGlobal',
    authorBio: 'International strategic consultant, entrepreneur, and author advising institutional investors, sovereign funds, and high-net-worth families on cross-border capital architecture.',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
    summary: 'Analysis of cross-border capital reallocation, sovereign wealth shifts, and emerging market resilience amid changing monetary cycles.',
    quote: 'Capital does not merely seek yield; in the modern era, capital seeks sovereign resilience, institutional rule of law, and geopolitical optionality.',
    keyTakeaways: [
      'Institutional capital is shifting away from unhedged monocentric portfolios toward multi-jurisdictional infrastructure and productive real assets.',
      'Sovereign wealth funds in the Gulf Cooperation Council (GCC) and Southeast Asia are increasingly acting as direct co-investors in high-impact food security and clean tech projects.',
      'Bilateral strategic corridors between North America, the Mediterranean, and the Middle East are generating the highest risk-adjusted yield for mid-market private equity.',
      'Regulatory compliance, economic substance requirements, and tax transparency standards are redefining how cross-border corporate holding vehicles operate.'
    ],
    tags: ['Cross-Border Investment', 'Sovereign Wealth', 'Macroeconomics', 'Asset Protection', 'FDI Trends'],
    content: [
      'The global macroeconomic environment is experiencing an unprecedented structural realignment. Decades of low-rate liquidity and frictionless supply chains have given way to geopolitical fragmentation, sovereign industrial policies, and fluctuating interest rate benchmarks. In this transformed landscape, international investors can no longer rely on conventional passive asset allocation models.',
      'Direct foreign investment (FDI) patterns demonstrate a decisive pivot toward strategic reshoring, nearshoring, and friend-shoring. Capital flows are prioritizing jurisdictions that offer both robust regulatory predictability and strategic geographic connectivity. Sovereign wealth funds across the Middle East and sovereign asset allocators in Europe and North America are recalibrating their balance sheets, seeking direct equity stakes in resilient productive sectors including agri-tech, medical device manufacturing, and critical digital infrastructure.',
      'At CTrustGlobal, our advisory transactions over the past 30 years affirm that institutional resilience stems from jurisdictional diversification. When high-net-worth families and corporate enterprises establish compliant legal presence across sovereign borders, they insulate operational revenues from local currency devaluations, unilateral regulatory shifts, and unexpected border restrictions.',
      'Looking toward 2025 and 2026, the convergence of global mobility and direct capital allocation will intensify. Investors are no longer merely seeking passports or passive fund units; they are establishing genuine economic substance, local hiring presence, and tangible real estate development in host nations that welcome long-term strategic enterprise.',
      'The path forward demands empirical diligence, multi-disciplinary legal architecture, and on-the-ground execution. Those who prepare today with sovereign foresight will preserve family legacies and corporate prosperity across generations.'
    ]
  },
  {
    id: 'expanding-internationally',
    title: 'Expanding Internationally: Key Success Factors',
    subtitle: 'Navigating Jurisdictional Entry, Regulatory Alignment & Enduring Commercial Partnerships',
    date: 'February 2024',
    category: 'Business',
    readTime: '5 min read',
    author: 'CTrustGlobal Advisory Directorate',
    authorRole: 'Cross-Border Corporate Advisory Team',
    authorBio: 'Specialists in institutional market entry, regulatory licensing, corporate governance, and bilateral commercial joint ventures spanning North America, EMEA, and Asia.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    summary: 'The critical imperatives for mid-market and enterprise leadership navigating jurisdictional entry, regulatory alignment, and local alliances.',
    quote: 'International expansion is rarely an issue of market size; it is almost always a question of cultural intelligence, governance discipline, and local partner integrity.',
    keyTakeaways: [
      'Thorough pre-entry regulatory benchmarking prevents expensive legal restructuring and corporate timeline delays.',
      'Strategic local alliances provide nuanced market credibility and expedite administrative licensing far faster than greenfield operations.',
      'Economic substance compliance must be built into foreign corporate charters from day one to ensure full international banking access.',
      'Enterprise leadership must maintain executive oversight while empowering localized operating management with agile decision-making.'
    ],
    tags: ['Market Entry', 'Corporate Structuring', 'Cross-Border Trade', 'Governance', 'Global Partnerships'],
    content: [
      'Venturing beyond domestic boundaries represents one of the most lucrative yet operationally perilous undertakings for growing enterprises. While expanding into new markets offers revenue diversification, scale economies, and access to international talent, historical corporate analysis reveals that up to 60% of international market expansions fail to achieve projected returns within the first 36 months.',
      'The fundamental misstep often lies in treating foreign expansion as a simple translation of domestic marketing campaigns rather than a comprehensive institutional re-engineering. Every sovereign nation presents a distinct ecosystem of commercial law, banking compliance, labor regulations, and cultural negotiation nuances.',
      'At CTrustGlobal, our strategic advisory practice has identified four foundational pillars that distinguish market expansion triumphs from costly retrenchments: First, comprehensive regulatory risk modeling before capital commitment. Second, establishing resilient holding company structures in jurisdictions with transparent double-taxation treaties and sound judicial precedent.',
      'Third, identifying strategic partners who possess both impeccable institutional reputations and operational infrastructure on the ground. A trusted local partner bridges the information asymmetry that often hampers foreign entrants, navigating municipal approvals, commercial leasing, and local vendor relationships.',
      'Fourth, ensuring institutional banking readiness. In an era of heightened anti-money laundering (AML) and Common Reporting Standard (CRS) enforcement, multinational banks scrutinize beneficial ownership and legitimate business models. Proactive compliance is the single most valuable accelerator for cross-border commerce.'
    ]
  },
  {
    id: 'infrastructure-growth',
    title: 'Infrastructure Investment and Economic Growth',
    subtitle: 'Examining the Multiplier Effect of Integrated Logistics, Energy Corridors & Public-Private Capital',
    date: 'January 2024',
    category: 'Economic Development',
    readTime: '7 min read',
    author: 'Economic Research Group',
    authorRole: 'CTrustGlobal Strategic Intelligence Group',
    authorBio: 'Macroeconomic researchers and infrastructure finance strategists analyzing sovereign development priorities, public-private partnerships (PPP), and capital corridor optimization.',
    image: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
    summary: 'Examining the transformative multiplier effect of integrated logistics, energy corridors, and public-private capital collaborations.',
    quote: 'Infrastructure is not merely concrete and steel; it is the physical circulatory system that enables commerce, human dignity, and sovereign prosperity.',
    keyTakeaways: [
      'Modern infrastructure generates an estimated 1.8x to 2.4x GDP multiplier over a 10-year horizon in emerging and transition economies.',
      'Public-Private Partnerships (PPP) succeed only when risk allocation is transparent, balanced, and insulated from short-term political cycles.',
      'Energy transition corridors and smart cold-chain logistics are currently attracting the highest volume of sovereign and institutional backing.',
      'Developing nations that create predictable tariff frameworks and statutory dispute-resolution mechanisms consistently secure lower cost of capital.'
    ],
    tags: ['Infrastructure', 'Economic Development', 'Public-Private Partnerships', 'Logistics Corridors', 'Energy Transition'],
    content: [
      'Modern civil infrastructure forms the foundational bedrock of all sustainable economic growth. From deep-water container ports and multi-modal freight rail lines to renewable power grids and digital fiber-optic backbones, modern infrastructure projects unlock regional productivity and catalyze private capital investment.',
      'Economic research consistently demonstrates that every dollar deployed into high-utility logistical and transportation infrastructure generates between $1.80 and $2.40 in aggregate economic output across the subsequent decade. By slashing transit bottlenecks, reducing spoilage in agricultural supply chains, and interconnecting industrial clusters with export terminals, strategic infrastructure permanently elevates national competitiveness.',
      'However, the global infrastructure funding deficit—estimated by international financial institutions to exceed trillions of dollars annually—cannot be addressed by sovereign balance sheets alone. The imperative of our era is the structuring of bankable Public-Private Partnerships (PPP) that attract private equity, pension capital, and sovereign wealth into critical assets.',
      'A successful PPP hinges on transparent governance, realistic traffic and tariff projections, and equitable risk-sharing models. When institutional investors are assured of contract sanctity and statutory dispute protection, international syndicates can finance and deliver transformational national projects on accelerated timelines.',
      'CTrustGlobal acts as an institutional bridge between national development authorities, engineering consortia, and global capital providers. By aligning societal developmental needs with institutional financial yields, we facilitate infrastructure transactions that leave lasting economic legacies.'
    ]
  }
];

// 7 Milestone Evolution from Designs
export const TIMELINE_MILESTONES = [
  {
    year: '1996',
    title: 'Origins of the Group',
    desc: 'The beginning of an ambitious entrepreneurial journey built on relationships and integrity.'
  },
  {
    year: '2002',
    title: 'Business & Construction',
    desc: 'Building operating companies and delivering landmark civil and commercial projects.'
  },
  {
    year: '2008',
    title: 'Education & Entrepreneurship',
    desc: 'Investing in education, empowering people and mentoring future business leaders.'
  },
  {
    year: '2014',
    title: 'International Business & Partnerships',
    desc: 'Expanding across sovereign borders and forging enduring cross-regional alliances.'
  },
  {
    year: '2018',
    title: 'Investment & Development',
    desc: 'Connecting institutional capital with high-impact project opportunities and sustainable growth.'
  },
  {
    year: '2021',
    title: 'Global Mobility',
    desc: 'Helping international families and entrepreneurs explore global freedom and sovereign choice.'
  },
  {
    year: 'Today',
    title: 'CTrustGlobal',
    desc: 'A unified global platform for international strategy, investment, economic development and partnerships.'
  }
];

// Why Partners Choose Us (6 Pillars)
export const WHY_CHOOSE_US = [
  {
    title: '30+ Years of Experience',
    desc: 'Decades of practical global business and entrepreneurial experience.',
    icon: 'Award'
  },
  {
    title: 'International Perspective',
    desc: 'We look beyond borders to understand the bigger picture and connect opportunities.',
    icon: 'Globe'
  },
  {
    title: 'Multi-Sector Experience',
    desc: 'Our experience spans real estate, industry, trade, education, infrastructure and energy.',
    icon: 'Building'
  },
  {
    title: 'Strategic Relationships',
    desc: 'We connect people and organizations where there is a meaningful, high-value strategic fit.',
    icon: 'Handshake'
  },
  {
    title: 'Entrepreneurial Mindset',
    desc: 'We understand the practical realities of building businesses because we have built them.',
    icon: 'Lightbulb'
  },
  {
    title: 'Long-Term Thinking',
    desc: 'We focus on opportunities and relationships that create sustainable, enduring long-term value.',
    icon: 'TrendingUp'
  }
];

// Approach in Global Mobility (6 Cards)
export const MOBILITY_APPROACH_CARDS = [
  {
    title: 'Your Goals',
    desc: 'What are you trying to achieve through greater international mobility and global access?',
    icon: 'Target'
  },
  {
    title: 'Your Family',
    desc: 'Who needs to be included and what are the relevant family, generational and education considerations?',
    icon: 'Users'
  },
  {
    title: 'Nationality & Residency',
    desc: 'Your current nationality and residence may influence available sovereign programs and tax jurisdictions.',
    icon: 'Compass'
  },
  {
    title: 'Investment Profile',
    desc: 'Different pathways involve different investment structures, capital thresholds and lock-in requirements.',
    icon: 'TrendingUp'
  },
  {
    title: 'Your Timeline',
    desc: 'Some objectives require immediate planning, while others can be approached systematically over time.',
    icon: 'Calendar'
  },
  {
    title: 'Long-Term Strategy',
    desc: 'Mobility should fit harmoniously into your wider personal, family, and international business plans.',
    icon: 'Shield'
  }
];

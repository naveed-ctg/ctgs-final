// Content for the Founder & CEO page, taken from the live ctgs.ca/ceo/ page.
// Images live in public/assets/ceo/ and are referenced by their public path.

const IMG = (file: string) => `/assets/ceo/${file}`;

export const CEO_PROFILE_PHOTO = IMG('Dr-Aly-Profile.png');

export const CEO_STATS = [
  { value: '30+', label: 'Years of Experience' },
  { value: '160+', label: 'Global Team Members' },
  { value: '15', label: 'Countries' },
  { value: '3', label: 'Authored Books' },
];

export const CEO_EXPERIENCE = [
  { title: 'International Strategy', desc: 'Developing practical strategies that connect organizational vision with market realities, resources, and long-term objectives.' },
  { title: 'Entrepreneurship & Leadership', desc: 'Building organizations, developing people, and creating the systems required for sustainable performance.' },
  { title: 'Strategic Partnerships', desc: 'Building trusted relationships between businesses, investors, professional institutions, and international stakeholders.' },
  { title: 'Investment & Economic Development', desc: 'Identifying opportunities that support responsible investment, business expansion, and sustainable economic value.' },
  { title: 'International Business Development', desc: 'Helping organizations enter new markets, strengthen their positioning, and develop cross-border opportunities.' },
  { title: 'Global Mobility & Cross-Border Advisory', desc: 'Providing strategic insight into global mobility, investment migration, and international business considerations.' },
];

export const CEO_MILESTONES = [
  { text: 'Management consulting and strategic advisory experience since 1994.' },
  { text: 'Founder and CEO of CTrustGlobal, leading international business, investment, and advisory activities.' },
  { text: 'Former Director of International Development at JTH Lawyers, 2014–2019.' },
  { text: 'More than three decades of experience across engineering, construction, project management, entrepreneurship, investment, global mobility, and international business development.' },
  { text: 'Published author of three books addressing freedom, human potential, leadership, investment, and building the future.' },
  { text: 'Active professional and community engagement through CMC-Ontario, the Egypt Canada Business Council, the Egyptian Engineers Syndicate, and Rotary.' },
  { text: 'Owner & Chairman, Al Ghaf School.' },
  { text: 'Chief Executive Officer, ELDARY Holding.' },
];

export const CEO_FEATURED_IN = [
  {
    outlet: 'Khaleej Times',
    logo: IMG('KhaleejTimes-Logo.png'),
    url: 'https://www.khaleejtimes.com/travel/ctrustglobal-citizenship-by-investment',
  },
  {
    outlet: 'Dominica News Online',
    logo: IMG('Dominica-News-Online-Logo.png'),
    url: 'https://dominicanewsonline.com/news/homepage/news/business/ceo-of-ctrustglobal-in-dubai-appointed-advisor-to-govt-of-dominica/',
  },
  {
    outlet: 'NewsWire',
    logo: IMG('NewsWire-Logo.jpg'),
    url: 'https://www.newswire.com/news/ctrustglobal-ceo-authorized-dominica-citizenship-advisor-in-the-middle-17182848',
  },
  {
    outlet: 'Caribbean Journal',
    logo: IMG('136-1365657_caribbean-journal-logo-hd-png-download.png'),
    url: 'https://www.caribjournal.com/2014/11/14/new-200-million-hotel-project-coming-to-antigua-and-barbuda/',
  },
];

// Press clippings (Arabic-language media), each linked to its archived article.
export const CEO_PRESS_CLIPPINGS = [
  { image: IMG('Istesmarat.jpeg'), url: 'https://archive.ph/rIOVG' },
  { image: IMG('AlAkhabar.jpeg'), url: 'https://archive.ph/VRyVD' },
  { image: IMG('AlRassd.jpeg'), url: 'https://archive.ph/9sIUL' },
  { image: IMG('SadaMisr.jpeg'), url: 'https://archive.ph/lV6cY' },
  { image: IMG('EgyIN.jpeg'), url: 'https://archive.ph/sV0dt' },
  { image: IMG('Akhbarianews-1.jpeg'), url: 'https://archive.ph/G53vc' },
  { image: IMG('Istesmarat2.jpeg'), url: 'https://archive.ph/L0Duj' },
  { image: IMG('ElmShahir.jpeg'), url: 'https://archive.ph/lzFoA' },
  { image: IMG('3asma24.jpg'), url: 'https://archive.ph/5sLS6' },
  { image: IMG('Istesmarat3.jpeg'), url: 'https://archive.ph/aYN0V' },
  { image: IMG('Nabd.jpeg'), url: 'https://archive.ph/Pv7El' },
  { image: IMG('AkhbarMisr.jpeg'), url: 'https://archive.ph/9uV8f' },
  { image: IMG('SadaAkhbar.jpeg'), url: 'https://archive.ph/FEH2P' },
  { image: IMG('ClassyEgy.jpeg'), url: 'https://archive.ph/eFZyq' },
  { image: IMG('HollywoodSherq.jpeg'), url: 'https://archive.ph/GoDZa' },
  { image: IMG('Akherhadath.jpeg'), url: 'https://archive.ph/JwC1f' },
  { image: IMG('SadaMisr2.jpeg'), url: 'https://archive.ph/ZZ7o9' },
  { image: IMG('TimeMasria.jpeg'), url: 'https://archive.ph/Exq2z' },
  { image: IMG('MenbarelTahrir.jpeg'), url: 'https://archive.ph/HFp4E' },
  { image: IMG('Jawab1.jpeg'), url: 'https://archive.ph/kFubw' },
  { image: IMG('Alyooum.jpeg'), url: 'https://archive.ph/DBDEJ' },
];

export const CEO_VIDEO = {
  youtubeId: 'iZAUZ7cuS5M',
  title: 'Prime Minister of Dominica: Words of appreciation for Dr. Aly',
  caption:
    'Public remarks delivered by the Prime Minister of Dominica before members of the Dominican community in the UAE, acknowledging Dr. Aly El Dakroury\'s professional contribution.',
};

export const CEO_ENGAGEMENTS = [
  { image: IMG('4.jpg'), label: 'Dominica Citizenship by Investment Program', role: 'Official Agent' },
  { image: IMG('1.jpg'), label: 'Antigua and Barbuda Citizenship by Investment Program', role: 'Authorized Agent' },
  { image: IMG('8.jpg'), label: '', role: '' },
  { image: IMG('3.jpg'), label: '', role: '' },
  { image: IMG('5.jpg'), label: '', role: '' },
  { image: IMG('2.jpg'), label: '', role: '' },
  { image: IMG('7.jpg'), label: '', role: '' },
  { image: IMG('DOMINICA-AMBASSADOR-TO-UAE.jpg'), label: 'Dominica Ambassador to the UAE', role: '' },
];

export const CEO_QUOTE_IMAGES = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => IMG(`Dr-Aly-Quote-${n}.jpeg`));

export const CEO_MEMBERSHIPS = [
  { name: 'Institute of Certified Management Consultants of Ontario', role: 'Associate Member, CMC-Ontario' },
  { name: 'Egypt Canada Business Council', role: 'Member' },
  { name: 'Egyptian Engineers Syndicate', role: 'Member' },
  { name: 'Rotary', role: 'Member, active in charitable and community initiatives' },
];

export const CEO_SOCIALS = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dr-aly-el-dakroury-104981289/' },
  { label: 'Instagram', url: 'https://www.instagram.com/aly.dakroury/' },
  { label: 'YouTube', url: 'https://www.youtube.com/@ctrustglobal-yourglobalcit7411' },
  { label: 'Facebook', url: 'https://www.facebook.com/CTrustGlobal/' },
];

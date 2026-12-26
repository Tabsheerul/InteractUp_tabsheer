import type { IconToken } from '../components/chrome/VectorIcons';

export type RouteId =
  | 'home'
  | 'immersion'
  | 'booth'
  | 'gallery'
  | 'streak'
  | 'matchmaker'
  | 'announcements'
  | 'committee'
  | 'committee-benefits'
  | 'startup'
  | 'nutrients'
  | 'impact';

export interface NavRoute {
  id: RouteId;
  path: string;
  label: string;
  title: string;
}

export const NAV_ROUTES: NavRoute[] = [
  {
    id: 'home',
    path: '/',
    label: 'HOME LOUNGE',
    title: 'InteractUp — Free Global Public Speaking, Debate & Leadership Community',
  },
  {
    id: 'immersion',
    path: '/immersion',
    label: 'IMMERSION',
    title: 'InteractUp — University Immersion Program | New Delhi',
  },
  {
    id: 'booth',
    path: '/booth',
    label: 'SPEAK BOOTH',
    title: '30-Second Speaker Booth — Free Impromptu Public Speaking Practice | InteractUp',
  },
  {
    id: 'gallery',
    path: '/gallery',
    label: 'EVENT GALLERY',
    title: 'Live Experience Gallery — Public Speaking & Debate Highlights | InteractUp',
  },
  {
    id: 'streak',
    path: '/streak',
    label: 'STREAK ARENA',
    title: 'Certificate Streak System — Public Speaking Consistency | InteractUp',
  },
  {
    id: 'matchmaker',
    path: '/matchmaker',
    label: 'CIRCLE MATCHES',
    title: 'Circle Matchmaker — Find Your Global Speaking & Career Circle | InteractUp',
  },
  {
    id: 'announcements',
    path: '/announcements',
    label: 'ANNOUNCEMENTS',
    title: 'Announcements & Newsletters — Public Speaking Competitions | InteractUp',
  },
  {
    id: 'committee',
    path: '/committee',
    label: 'NATIONAL CORE COMMITTEE',
    title: 'National Core Committee — Student & Leadership Directory | InteractUp',
  },
  {
    id: 'startup',
    path: '/startup',
    label: 'STARTUP LAUNCH',
    title: 'Startup Launchpad & Funding Expos | InteractUp',
  },
  {
    id: 'nutrients',
    path: '/nutrients',
    label: 'MIND NUTRIENTS',
    title: 'Mind Nutrients — AI Workflows, Valuation & Strategy | InteractUp',
  },
  {
    id: 'impact',
    path: '/impact',
    label: 'IMPACT & BRAND',
    title: 'Our Impact & Global Reach — 6,000+ Members | InteractUp',
  },
];

export const EXTERNAL_LINKS = {
  logo: '/assets/images/logo.png',
  badge: '/assets/images/badge.png',
  whatsappGroup: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappDirect: 'https://wa.me/918383848516',
  linkedinCompany: 'https://www.linkedin.com/company/interactup/',
  linkedinBrandingPortal: 'https://lnkd.in/dD9iUi76',
  instagram: 'https://www.instagram.com/interactup/',
  forms: {
    connectCircle: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    fluencyCoaching: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
    mindNutrients: 'https://forms.gle/HPDf9FKAobU9k91t7',
    blueprintStartup: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
    weirdoTheatre: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
    professionalsCity: 'https://forms.gle/VrsZXdP883nYTSEh6',
    professionalsCorporate: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
  },
};

export const HERO_ROTATING_SLIDES: {
  title: string;
  subtitle: string;
  image: string;
  icon: IconToken;
}[] = [
  {
    title: 'Do you want to make friends?',
    subtitle: 'Connect with genuine, supportive student builders in curated wellness circles.',
    image: '/assets/images/hologram_friends.png',
    icon: 'heart',
  },
  {
    title: 'Want to improve public speaking?',
    subtitle: "Crush stage anxiety and speaking fear in Mrs. Shweta Shukla's small-group fluency sessions.",
    image: '/assets/images/hologram_speaking.png',
    icon: 'mic',
  },
  {
    title: 'Ready to eliminate stage fear?',
    subtitle: 'Join our weekend active debates, impromptu games, and certified showcases.',
    image: '/assets/images/hologram_stage.png',
    icon: 'flame',
  },
  {
    title: 'Looking for organic networking?',
    subtitle: 'Exchange referrals, operations skills, and build zero-ego career alliances.',
    image: '/assets/images/hologram_networking.png',
    icon: 'handshake',
  },
];

export interface CompetitionItem {
  id: string;
  title: string;
  status: string;
  isHot?: boolean;
  details: string;
  url: string;
}

export const COMPETITIONS: CompetitionItem[] = [
  {
    id: 'be-a-cofounder',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    status: 'Active Competition',
    isHot: true,
    details:
      "Be a Co-Founder: Build India's Next Social Experiences Brand is an experiential entrepreneurship competition by InteractUp, designed for aspiring entrepreneurs who want to move beyond business ideas and build a real, scalable venture in the social experiences industry. Participants will work on identifying market opportunities, developing innovative concepts, designing business models, planning operations, building customer acquisition strategies and solving real-world business challenges. This is not just a business-plan competition but an opportunity to demonstrate your entrepreneurial capabilities, with the strongest performers potentially joining the venture as Co-Founders or founding-team leaders. An investment opportunity of up to ₹1,00,000 awaits the most promising venture, subject to evaluation and mutually agreed terms.",
    url: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    status: 'Active Competition',
    isHot: true,
    details:
      "InteractUp NEXUS National Hackathon is a multi-round, project-based competition where innovation meets technology. Participants will redesign, develop and deploy a functional version of InteractUp's website, pushing the boundaries of creativity, UI/UX and technology using any tools, including AI. With a ₹50,000 prize pool, an additional ₹50,000 exceptional-work bonus and internship opportunities, NEXUS challenges aspiring innovators to turn bold ideas into real-world digital experiences.",
    url: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
  },
  {
    id: 'great-debate',
    title: 'The Great Debate: Delimitation and The Future of Political Representation',
    status: 'Active Competition',
    isHot: true,
    details:
      "The Great Debate: Delimitation and the Future of Political Representation is a national-level debate competition that invites students and young professionals to explore one of India's most significant democratic and constitutional questions. Centred on the balance between population-based representation and federal fairness, the competition challenges participants to examine how delimitation could shape India's political landscape, influence regional representation and impact democratic equality. Through assigned-side arguments, crossfire and surprise motions, participants will test their critical thinking, research, public speaking, rebuttal and quick decision-making skills while engaging with opposing perspectives. The competition aims to create an intellectually stimulating platform where ideas are challenged, assumptions are questioned and the strongest arguments prevail.",
    url: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
  },
  {
    id: 'valuation-vanguard',
    title:
      'Valuation Vanguard 2026 (live Mentorship: Financial Modelling and Valuation from Basics to Advanced)',
    status: 'Active Competition',
    isHot: true,
    details:
      'Valuation Vanguard 2026 is a finance-focused competition designed for students and finance enthusiasts interested in investment banking, financial modeling, company valuation, equity research, and corporate finance. Participants will attend free live mentorship sessions covering financial modeling, valuation techniques, investment research, and report writing, followed by a practical research challenge where they select a company, analyze its business model, industry, financial performance, growth opportunities, risks, and valuation, and present their findings through a concise research report. The competition aims to provide hands-on learning, industry exposure, networking opportunities, career guidance, and recognition while helping participants develop practical finance and analytical skills.',
    url: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
  },
  {
    id: 'impromptu-debates',
    title: 'Impromptu debates & Stage Presence',
    status: 'Active Competition',
    details:
      'Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.',
    url: EXTERNAL_LINKS.whatsappGroup,
  },
  {
    id: 'connect-circle-mixer',
    title: 'Connect Circle Wellness Mixer',
    status: 'Live Workshop',
    details:
      'Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.',
    url: EXTERNAL_LINKS.forms.connectCircle,
  },
  {
    id: 'casing-challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    status: 'Ongoing Challenge',
    details:
      'Solve practical business and social problems in friendly groups of 3. Excellent for learning team leadership, building active communication skills, and gaining confident collaboration experience.',
    url: EXTERNAL_LINKS.whatsappGroup,
  },
];

export const WORK_PROMISE_CARDS = [
  {
    badge: 'Students',
    title: 'Leadership, Careers & Real Execution',
    description:
      'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
  },
  {
    badge: 'Working Professionals',
    title: 'Domain Circles, Wealth & Meetups',
    description:
      'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
  },
  {
    badge: 'Startups & Builders',
    title: 'Funding, Summits & Global Testing Ground',
    description:
      'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
  },
];

export const STATS_ITEMS = [
  { value: '6,000+', label: 'Community Members Pan-India' },
  { value: '45+', label: 'Campus Chapters & Reach' },
  { value: 'Live Projects', label: 'Field Audits, Research & Campus Drives' },
  { value: 'National', label: 'Competitions & Case Leagues' },
  { value: 'Internships', label: '& Freelancing Pathways' },
  { value: 'Global Meets', label: 'International Monthly Meets' },
  { value: 'Startup Lab', label: 'Pitching & Idea Testing Ground' },
  { value: 'AI & Career', label: 'AI Updates & Career Readiness' },
];

export interface LiveProjectTrack {
  id: string;
  icon: IconToken;
  buttonLabel: string;
  buttonSub: string;
  badgeKind: 'verified' | 'featured';
  previewBadge: string;
  previewCohort: string;
  previewTitle: string;
  previewDescription: string;
}

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    icon: 'search-check',
    buttonLabel: 'Mystery Audit',
    buttonSub: 'Past Live Project — Pan-India store, branch & customer experience audits',
    badgeKind: 'verified',
    previewBadge: 'Past Live Project • Pan-India',
    previewCohort: 'Pan-India Multidisciplinary Cohort',
    previewTitle: 'Mystery Audit',
    previewDescription:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
  },
  {
    id: 'fixed-asset',
    icon: 'building',
    buttonLabel: 'Fixed Asset Audit',
    buttonSub: 'Past Live Project — Physical asset verification, tagging & location reconciliation',
    badgeKind: 'verified',
    previewBadge: 'Past Live Project • Pan-India',
    previewCohort: 'Pan-India Audit & Operations Taskforce',
    previewTitle: 'Fixed Asset Audit',
    previewDescription:
      'Physical asset verification, asset tagging, serial reconciliation, and branch condition reporting executed across distributed corporate offices, clinics, and retail locations.',
  },
  {
    id: 'stock-audit',
    icon: 'package-check',
    buttonLabel: 'Stock Audit',
    buttonSub: 'Past Live Project — Warehouse & retail physical inventory verification',
    badgeKind: 'verified',
    previewBadge: 'Past Live Project • Pan-India',
    previewCohort: 'Trained Pan-India Field Audit Teams',
    previewTitle: 'Stock Audit',
    previewDescription:
      'Physical inventory counting, SKU-level reconciliation, expiry/damage checks, and warehouse verification conducted across regional hubs with disciplined reporting.',
  },
  {
    id: 'market-research',
    icon: 'bar-chart',
    buttonLabel: 'Pan-India Market & Youth Research',
    buttonSub: 'Pan-India Track — Primary field surveys, retail checks & youth consumer insights',
    badgeKind: 'featured',
    previewBadge: 'Pan-India Live Project Track',
    previewCohort: '45+ Campus Research Network',
    previewTitle: 'Pan-India Market & Youth Research',
    previewDescription:
      'Structured primary field surveys, retail shelf-checks, competitor benchmarking, and authentic Gen-Z / campus consumer insights gathered across Tier-1, Tier-2 & Tier-3 cities.',
  },
  {
    id: 'campus-activation',
    icon: 'megaphone',
    buttonLabel: 'Campus Activation & Youth Awareness',
    buttonSub: 'Pan-India Track — 45+ campus outreach, product launches & brand awareness drives',
    badgeKind: 'featured',
    previewBadge: 'Pan-India Live Project Track',
    previewCohort: 'National Corporate & Skill Teams',
    previewTitle: 'Campus Activation & Youth Awareness',
    previewDescription:
      'High-trust youth awareness campaigns, campus ambassador sprints, product sampling, and interactive workshops reaching 6,000+ community members across premier Indian colleges.',
  },
  {
    id: 'corporate-collab',
    icon: 'handshake',
    buttonLabel: 'Corporate Collaborations & Competitions',
    buttonSub: 'Pan-India Track — Custom corporate collaborations, case leagues & managed competitions',
    badgeKind: 'featured',
    previewBadge: 'Pan-India Live Project Track',
    previewCohort: 'Turnkey Competition Operations',
    previewTitle: 'Managed Corporate Competitions',
    previewDescription:
      'End-to-end execution of flagship national case challenges, pitch battles, and talent scouting contests—from problem design and campus outreach to industry jury panels.',
  },
];

export const HUB_CITIES = [
  { name: 'Delhi NCR', lat: 28.6139, lng: 77.209 },
  { name: 'Mumbai', lat: 19.076, lng: 72.8777 },
  { name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  { name: 'Pune', lat: 18.5204, lng: 73.8567 },
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  { name: 'Tier-2/3 Hubs', lat: 23.2599, lng: 77.4126 },
];

export type InitiativeCategory = 'all' | 'soft' | 'hard' | 'startups' | 'wellness';

export interface InitiativeItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  category: Exclude<InitiativeCategory, 'all'>;
  image: string;
  applyUrl?: string;
}

export const INITIATIVES: InitiativeItem[] = [
  {
    id: 'core-student',
    kicker: 'Mock Interviews & Contests',
    title: 'Core Student Community',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    category: 'soft',
    image: '/assets/initiatives/core-community.jpg',
    applyUrl: EXTERNAL_LINKS.whatsappGroup,
  },
  {
    id: 'professionals',
    kicker: 'Networking & Career Moves',
    title: 'InteractUp Professionals',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    category: 'hard',
    image: '/assets/initiatives/professionals.jpg',
    applyUrl: EXTERNAL_LINKS.forms.professionalsCity,
  },
  {
    id: 'fluency',
    kicker: 'Soft & Interpersonal Skills',
    title: 'Fluency & Weekend Sessions',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    category: 'soft',
    image: '/assets/initiatives/fluency.jpg',
    applyUrl: EXTERNAL_LINKS.forms.fluencyCoaching,
  },
  {
    id: 'mind-nutrients',
    kicker: 'Valuations, AI & Strategy',
    title: 'Mind Nutrients',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    category: 'hard',
    image: '/assets/initiatives/mind-nutrients.jpg',
    applyUrl: EXTERNAL_LINKS.forms.mindNutrients,
  },
  {
    id: 'live-projects',
    kicker: 'Audits, Research & Corporate',
    title: 'Live Projects',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    category: 'startups',
    image: '/assets/initiatives/live-projects.jpg',
  },
  {
    id: 'inspire-talk',
    kicker: 'Leaders & Founders',
    title: 'InspireTalk (Leadership)',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    category: 'soft',
    image: '/assets/initiatives/inspire-talk.jpg',
    applyUrl: EXTERNAL_LINKS.whatsappGroup,
  },
  {
    id: 'theatre',
    kicker: 'Stage Acting & Expression',
    title: 'Theatre Group',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    category: 'soft',
    image: '/assets/initiatives/theatre-group.jpg',
    applyUrl: EXTERNAL_LINKS.forms.weirdoTheatre,
  },
  {
    id: 'linkedin-branding',
    kicker: 'Profile & Audience Growth',
    title: 'LinkedIn Personal Branding',
    description:
      'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    category: 'hard',
    image: '/assets/initiatives/linkedin-branding.jpg',
    applyUrl: EXTERNAL_LINKS.linkedinBrandingPortal,
  },
  {
    id: 'blueprint',
    kicker: 'Build & Test New Ideas',
    title: 'Blueprint Syndicate',
    description:
      'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    category: 'startups',
    image: '/assets/initiatives/blueprint-syndicate.jpg',
    applyUrl: EXTERNAL_LINKS.forms.blueprintStartup,
  },
  {
    id: 'startup-group',
    kicker: 'Funding Expos & Summits',
    title: 'Start-Up Group',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    category: 'startups',
    image: '/assets/initiatives/startup-group.jpg',
    applyUrl: EXTERNAL_LINKS.forms.blueprintStartup,
  },
  {
    id: 'connect-circle',
    kicker: 'Friendships & Wellbeing',
    title: 'Connect Circle',
    description:
      'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    category: 'wellness',
    image: '/assets/initiatives/connect-circle.jpg',
    applyUrl: EXTERNAL_LINKS.forms.connectCircle,
  },
  {
    id: 'social',
    kicker: 'Schools & Community Care',
    title: 'InteractUp Social',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    category: 'wellness',
    image: '/assets/initiatives/interactup-social.jpg',
    applyUrl: EXTERNAL_LINKS.whatsappDirect,
  },
  {
    id: 'international',
    kicker: 'Global Delegates & Summits',
    title: 'InteractUp International',
    description:
      'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    category: 'wellness',
    image: '/assets/initiatives/interactup-international.jpg',
    applyUrl: EXTERNAL_LINKS.whatsappGroup,
  },
];

export const CAMPUS_BENEFITS = [
  {
    tag: 'Skill & Leadership',
    title: 'Campus Competitions',
    description:
      'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    tag: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    description:
      'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    tag: 'Campus Impact',
    title: 'Campus Live Projects',
    description:
      'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
  },
  {
    tag: 'Career Pathways',
    title: 'Campus Internships',
    description:
      'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
  },
  {
    tag: 'Global Delegates',
    title: 'International Delegation Exposure',
    description:
      'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
  },
  {
    tag: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    description:
      'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    tag: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    description:
      'Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
  },
];

export const PUBLIC_SPEAKING_FAQS = [
  {
    q: 'How can I practice public speaking online for free on InteractUp?',
    a: 'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    q: 'Can students and working professionals anywhere in the world join?',
    a: 'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    q: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    a: 'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    q: 'How can universities or companies partner with InteractUp?',
    a: 'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
];

export const APPLICATION_PORTAL = [
  {
    title: 'InteractUp WhatsApp Official',
    description: 'Main entry point to communicate, interact and join weekend debates.',
    url: EXTERNAL_LINKS.whatsappGroup,
  },
  {
    title: 'Connect Circle Registration',
    description: 'Join curated emotional wellness circles of 10-12 peers.',
    url: EXTERNAL_LINKS.forms.connectCircle,
  },
  {
    title: 'Certified Fluency Coaching',
    description: "Secure your place in Shweta Shukla's weekly 4-person coaching.",
    url: EXTERNAL_LINKS.forms.fluencyCoaching,
  },
  {
    title: 'LinkedIn Personal Branding',
    description: 'Paid lifetime access to accelerate reach and network selflessly.',
    url: EXTERNAL_LINKS.linkedinBrandingPortal,
  },
  {
    title: 'Mind Nutrients Peer Network',
    description: 'Apply to the invite-only weekly hard-skills micro-sharing network.',
    url: EXTERNAL_LINKS.forms.mindNutrients,
  },
  {
    title: 'Blueprint Syndicate Partners',
    description: 'Apply to co-create business ideas and co-lead startup projects.',
    url: EXTERNAL_LINKS.forms.blueprintStartup,
  },
  {
    title: 'Weirdo Theatre Collective',
    description: 'Volunteer for writing, script-reading and live acting meetups.',
    url: EXTERNAL_LINKS.forms.weirdoTheatre,
  },
  {
    title: 'Professionals Network (City Meetups)',
    description:
      'Submit details to join local working-professional city networking meetups across all fields.',
    url: EXTERNAL_LINKS.forms.professionalsCity,
  },
  {
    title: 'Professionals Network (Corporate & Referrals)',
    description:
      'Submit details to unlock cross-industry corporate chapters and referrals across every domain.',
    url: EXTERNAL_LINKS.forms.professionalsCorporate,
  },
];

export interface StreakTier {
  rank: string;
  label: string;
  winsRequired: number;
  materialColor: string;
  emissiveColor: string;
  metalness: number;
  roughness: number;
}

export const STREAK_TIERS: StreakTier[] = [
  {
    rank: 'Newcomer',
    label: 'Newcomer',
    winsRequired: 0,
    materialColor: '#71717a',
    emissiveColor: '#27272a',
    metalness: 0.45,
    roughness: 0.55,
  },
  {
    rank: 'Bronze 2',
    label: 'Bronze Medal Level 2',
    winsRequired: 1,
    materialColor: '#b4693e',
    emissiveColor: '#7c2d12',
    metalness: 0.78,
    roughness: 0.34,
  },
  {
    rank: 'Bronze 1',
    label: 'Bronze Medal Level 1',
    winsRequired: 2,
    materialColor: '#d47c45',
    emissiveColor: '#9a3412',
    metalness: 0.85,
    roughness: 0.28,
  },
  {
    rank: 'Silver 2',
    label: 'Silver Medal Level 2',
    winsRequired: 3,
    materialColor: '#cbd5e1',
    emissiveColor: '#475569',
    metalness: 0.92,
    roughness: 0.2,
  },
  {
    rank: 'Silver 1',
    label: 'Silver Medal Level 1',
    winsRequired: 4,
    materialColor: '#f1f5f9',
    emissiveColor: '#64748b',
    metalness: 0.96,
    roughness: 0.14,
  },
  {
    rank: 'Gold 2',
    label: 'Gold Medal Level 2',
    winsRequired: 5,
    materialColor: '#eab308',
    emissiveColor: '#854d0e',
    metalness: 0.95,
    roughness: 0.18,
  },
  {
    rank: 'Gold 1 (Max)',
    label: 'Gold Medal Level 1 (Max)',
    winsRequired: 6,
    materialColor: '#fbbf24',
    emissiveColor: '#d97706',
    metalness: 1.0,
    roughness: 0.1,
  },
];

export interface CommitteeMember {
  name: string;
  role: string;
  tagline: string;
  image: string;
}

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  { name: 'Megha', role: 'President', tagline: 'Energetic | People-oriented | Cultivated mind', image: '/assets/images/committee/megha.png' },
  { name: 'Nayna', role: 'General Secretary', tagline: 'Stoic | Levelheaded optimistic voice | Resolute leader', image: '/assets/images/committee/nayna.png' },
  { name: 'Farahan', role: 'Core Member', tagline: 'Curious Initiator | Vocal Visionary', image: '/assets/images/committee/farahan.png' },
  { name: 'Nishita', role: 'Core Member', tagline: 'Driven Dreamer | Articulate Organizer', image: '/assets/images/committee/nishita.png' },
  { name: 'Indhuja', role: 'Core Member', tagline: 'Dynamic Explorer | Tech Catalyst', image: '/assets/images/committee/indhuja.png' },
  { name: 'Deven', role: 'Core Member', tagline: 'Resourceful Strategist | Inspiring Collaborator', image: '/assets/images/committee/deven.png' },
  { name: 'Sai', role: 'Core Member', tagline: 'Meticulous Planner | Operational Anchor', image: '/assets/images/committee/sai.png' },
  { name: 'Ananya', role: 'Core Member', tagline: 'Eloquent Communicator | Community Builder', image: '/assets/images/committee/ananya.png' },
  { name: 'Somyaditya', role: 'Core Member', tagline: 'Proactive Networker | Growth Catalyst', image: '/assets/images/committee/somyaditya.png' },
  { name: 'Vedika', role: 'Core Member', tagline: 'Empathetic Mentor | Creative Thinker', image: '/assets/images/committee/vedika.png' },
  { name: 'Ankur', role: 'Core Member', tagline: 'Dedicated Student Leader | Empowering Peers', image: '/assets/images/logo.png' },
  { name: 'Tauheed', role: 'Core Member', tagline: 'Active Contributor | Youth Engagement Catalyst', image: '/assets/images/logo.png' },
  { name: 'Dhruv', role: 'Core Member', tagline: 'Strategic Thinker | Initiative Driver', image: '/assets/images/logo.png' },
  { name: 'Shreenithi Shanmuganathan', role: 'Core Member', tagline: 'New Energy', image: '/assets/images/committee/1796904852571.jpeg' },
  { name: 'Kritika', role: "Founder's Office", tagline: 'Smart and Responsible', image: '/assets/images/committee/1796907176872.jpeg' },
  { name: 'Nikhil', role: 'Core Member', tagline: 'Energetic | People-oriented | Cultivated mind', image: '/assets/images/committee/nikhil.png' },
];

export const COMMITTEE_PRIVILEGES: {
  icon: IconToken;
  kicker: string;
  title: string;
  description: string;
  foot: string;
}[] = [
  {
    icon: 'file-text',
    kicker: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    description:
      'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, role, and community credentials.',
    foot: 'Issued on formal corporate stationery',
  },
  {
    icon: 'graduation-cap',
    kicker: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    description:
      'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with verifiable verification code.',
    foot: 'Includes verifiable credential code',
  },
  {
    icon: 'pen-tool',
    kicker: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    description:
      'Bespoke executive reference letter for university admissions, venture grants, and leadership roles. Authored strictly based on your performance, initiative, and appreciation standing during tenure.',
    foot: 'Signed by Founders & Board',
  },
  {
    icon: 'globe',
    kicker: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    description:
      'Lifetime VIP access to our closed executive alumni directory. Get access to all future Alum initiatives.',
    foot: 'Post-tenure executive network',
  },
  {
    icon: 'briefcase',
    kicker: '20-Year Sovereign Board Fund',
    title: 'Board Share & 20-Year Profit Endowment',
    description:
      'Receive annual financial distributions for 20 years post-tenure from the Special Board Fund. Payout allocation is calculated based on appreciation points, negative points, contribution and position during the tenure, leadership tenure, and zero-infraction standing.',
    foot: 'Long-term board profit distribution',
  },
  {
    icon: 'handshake',
    kicker: 'Annual Contribution Pool',
    title: 'Community Fund',
    description:
      'Every year, a dedicated Community Fund is built across the tenure. All the amount collected in the Community Fund throughout the whole year is distributed at the end of tenure to the members in the exact ratio of their contribution.',
    foot: 'Distributed at end of tenure in contribution ratio',
  },
  {
    icon: 'sparkles',
    kicker: 'Milestone Unlocks',
    title: 'Many More Sovereign Privileges',
    description: 'Classified institutional benefits will be unsealed as milestones are conquered.',
    foot: 'Unlocked continuously with impact milestones',
  },
];

export interface GalleryClip {
  id: string;
  title: string;
  category: 'Leader Talks' | 'Debates & Battles' | 'Reels & Clips' | 'Workshops & Meetups';
  description: string;
  isReel?: boolean;
  imageSrc?: string;
  videoSrc?: string;
}

export const GALLERY_CLIPS: GalleryClip[] = [
  {
    id: 'mock_press_samay',
    title: 'Mock Press: Samay Raina Simulation',
    category: 'Reels & Clips',
    description:
      'A highly entertaining mock press session demonstrating confident humor, body language, and spontaneous speech skills.',
    isReel: true,
    videoSrc: 'https://interactup.in/assets/gallery/mock_press_samay.mp4',
  },
  {
    id: 'mock_press_rahul',
    title: 'Mock Press: Rahul Gandhi Simulation',
    category: 'Reels & Clips',
    description:
      'An incredible mock press event where student builders roleplay press conferences under extreme cross-examination.',
    isReel: true,
    videoSrc: 'https://interactup.in/assets/gallery/mock_press_rahul.mp4',
  },
  {
    id: 'jam_reel_1',
    title: 'Reel: JAM 2.0 Speaking Clash',
    category: 'Reels & Clips',
    description:
      'High-energy visual recap of student builders crushing stage anxiety in 60-second impromptu games.',
    isReel: true,
    videoSrc: 'https://interactup.in/assets/gallery/jam_reel_1.mp4',
  },
  {
    id: 'jam_reel_2',
    title: 'Reel 2: JAM 2.0 Speaking Clash',
    category: 'Reels & Clips',
    description:
      'Fast-paced Just A Minute (JAM) rounds showcasing rapid upskilling and stage presence.',
    isReel: true,
    videoSrc: 'https://interactup.in/assets/gallery/jam_reel_2.mp4',
  },
  {
    id: 'inspire_agam',
    title: 'Inspire Talk: Agam Agarwal',
    category: 'Leader Talks',
    description:
      'Tech Lead Agam Agarwal shares keys to scaling operations and cracking software mastermind frameworks.',
    imageSrc: '/assets/gallery/inspire_agam.png',
  },
  {
    id: 'inspire_rajeev',
    title: 'Inspire Talk: Rajeev Tiwari',
    category: 'Leader Talks',
    description:
      'VP-level strategic insights on leading teams, driving execution, and launching soft-skill growth hubs.',
    imageSrc: '/assets/gallery/inspire_rajeev.png',
  },
  {
    id: 'cfa_talk',
    title: 'Leader Talk: CA & CFA Elite',
    category: 'Leader Talks',
    description:
      'An open masterclass exploring operational rigor and structured corporate problem-solving, welcoming learners across every stream.',
    imageSrc: '/assets/gallery/cfa_talk.png',
  },
  {
    id: 'volvo_talk',
    title: 'Leader Talk: HR Lead, Volvo India',
    category: 'Leader Talks',
    description:
      'Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value.',
    imageSrc: '/assets/gallery/volvo_talk.png',
  },
  {
    id: 'paytm_talk',
    title: 'Leader Talk: VP, Paytm',
    category: 'Leader Talks',
    description:
      'Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders.',
    imageSrc: '/assets/gallery/paytm_talk.png',
  },
  {
    id: 'darpan_talk',
    title: 'Leader Talk: Darpan Vashishtha',
    category: 'Leader Talks',
    description:
      'Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies.',
    imageSrc: '/assets/gallery/darpan_talk.png',
  },
  {
    id: 'bain_talk',
    title: 'Leader Talk: VP, Bain & Company',
    category: 'Leader Talks',
    description:
      'Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.',
    imageSrc: '/assets/gallery/bain_talk.png',
  },
  {
    id: 'speaking_battle_intense',
    title: 'Intense Speaking Battle',
    category: 'Debates & Battles',
    description:
      'A high-energy impromptu debating tournament designed to help students eliminate speaking anxiety.',
    imageSrc: '/assets/gallery/speaking_battle_intense.png',
  },
  {
    id: 'speaking_battle',
    title: 'Weekly Speaking Battle',
    category: 'Debates & Battles',
    description:
      "Weekend active showcases where builders practice impromptu debates under Mrs. Shweta Shukla's coaching.",
    imageSrc: '/assets/gallery/speaking_battle.png',
  },
  {
    id: 'orators_arena',
    title: "The Orator's Arena Tournament",
    category: 'Debates & Battles',
    description:
      'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
    imageSrc: '/assets/gallery/orators_arena.png',
  },
  {
    id: 'turncoat',
    title: 'Turncoat Debate Challenge',
    category: 'Debates & Battles',
    description:
      'Impromptu turncoat round practice to boost mental agility and conquer stage fear in 3 days.',
    imageSrc: '/assets/gallery/turncoat.png',
  },
  {
    id: 'hustle_market',
    title: 'Hustle & Market Masterclass',
    category: 'Workshops & Meetups',
    description:
      'Interactive marketing strategies, brand cases, and collaborative startup ideation check sheets.',
    imageSrc: '/assets/gallery/hustle_market.png',
  },
  {
    id: 'cv_review',
    title: 'CV Review & Mock Interviews',
    category: 'Workshops & Meetups',
    description: 'One-on-one resume feedback directories and casing nutrients to unlock top-tier jobs.',
    imageSrc: '/assets/gallery/cv_review.png',
  },
  {
    id: 'meetup_bangalore',
    title: 'Professional Meetup Bangalore',
    category: 'Workshops & Meetups',
    description:
      'Offline city networking mixer bringing students and professionals from every academic and career stream together in Bangalore.',
    imageSrc: '/assets/gallery/meetup_bangalore.png',
  },
  {
    id: 'startup_scaleup',
    title: 'StartUp to ScaleUp: Satya Mehta',
    category: 'Workshops & Meetups',
    description:
      'Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders.',
    imageSrc: '/assets/gallery/startup_scaleup.png',
  },
];

export const ACTIVE_PEERS = [
  { name: 'Aarav Mehta', profile: 'Undergraduate Student (All Streams & Disciplines)', focus: 'Impromptu Speaking, Stage Fear & Fluency', city: 'Delhi NCR' },
  { name: 'Diya Krishnan', profile: 'Postgraduate or Specialized Degree (Any Field)', focus: 'Impromptu Speaking, Stage Fear & Fluency', city: 'Bengaluru' },
  { name: 'Kabir Malhotra', profile: 'Early Stage Founder or Entrepreneur', focus: 'Pitching Startups & Raising Venture Funding', city: 'Mumbai' },
  { name: 'Sana Siddiqui', profile: 'General Corporate Working Professional', focus: 'Mental Wellness, Support & True Friends', city: 'Pune' },
  { name: 'Anika Bose', profile: 'Creative Writer, Actor, or Artist', focus: 'Personal Branding & LinkedIn Networks', city: 'Kolkata' },
  { name: 'Vikramaditya Nair', profile: 'Undergraduate Student (All Streams & Disciplines)', focus: 'Structured Problem-Solving, Casework & Analytical Skills', city: 'Delhi NCR' },
];

export interface ImmersionSimulation {
  num: string;
  title: string;
  category: string;
  fit: string;
  group: 'Strategy & Logic' | 'Technical & Market' | 'Leadership & Ethics';
  description: string;
}

export const IMMERSION_SIMULATIONS: ImmersionSimulation[] = [
  {
    num: '01',
    title: '01. The Sealed Brief',
    category: 'Information-Based Strategy',
    fit: 'Fit: All Disciplines',
    group: 'Strategy & Logic',
    description:
      'Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.',
  },
  {
    num: '02',
    title: '02. Blind Commander',
    category: 'Communication & Coordination',
    fit: 'Fit: Management & Engineering',
    group: 'Leadership & Ethics',
    description:
      'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
  },
  {
    num: '03',
    title: '03. Survival Simulation',
    category: 'Resource Management',
    fit: 'Fit: All Disciplines',
    group: 'Strategy & Logic',
    description:
      'Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off.',
  },
  {
    num: '04',
    title: '04. Build Under Pressure',
    category: 'Creative & Technical Execution',
    fit: 'Fit: Engineering & Design',
    group: 'Technical & Market',
    description:
      'Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock.',
  },
  {
    num: '05',
    title: '05. The Great Negotiation',
    category: 'Strategic Decision-Making',
    fit: 'Fit: Management, Law & Policy',
    group: 'Leadership & Ethics',
    description:
      'Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits.',
  },
  {
    num: '06',
    title: '06. The Final Code',
    category: 'Observation & Logic',
    fit: 'Fit: All Disciplines',
    group: 'Strategy & Logic',
    description:
      'High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork.',
  },
  {
    num: '07',
    title: '07. The Market Pulse',
    category: 'Quantitative & Pricing',
    fit: 'Fit: Commerce & Management',
    group: 'Technical & Market',
    description:
      'Data-driven market simulation testing unit economics, demand forecasting, and margin strategy.',
  },
  {
    num: '08',
    title: '08. Digital & Tech Sprint',
    category: 'Applied Technical Thinking',
    fit: 'Fit: Computer Science & STEM',
    group: 'Technical & Market',
    description:
      'Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge.',
  },
  {
    num: '09',
    title: '09. Crisis Room Simulation',
    category: 'Crisis Leadership',
    fit: 'Fit: Management & Media',
    group: 'Leadership & Ethics',
    description:
      'Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action.',
  },
  {
    num: '10',
    title: '10. Boardroom Ethics Dilemma',
    category: 'Ethical Judgement',
    fit: 'Fit: Law, Policy & MBA',
    group: 'Leadership & Ethics',
    description:
      'Evaluates principled decision-making when commercial incentives clash with stakeholder trust.',
  },
];

export const DELHI_LANDMARKS = [
  { tag: 'National Landmark', name: 'India Gate', desc: 'Iconic civic monument along Kartavya Path offering historical context and evening reflection.', image: '/assets/immersion/landmark-india-gate.jpg' },
  { tag: 'UNESCO World Heritage', name: 'Qutub Minar', desc: "12th-century sandstone tower and archaeological complex showcasing Delhi's architectural evolution.", image: '/assets/immersion/landmark-qutub-minar.jpg' },
  { tag: 'UNESCO World Heritage', name: "Humayun's Tomb", desc: 'Celebrated Mughal garden-tomb architecture providing rich historical and design perspective.', image: '/assets/immersion/landmark-humayuns-tomb.jpg' },
  { tag: 'Architectural Icon', name: 'Lotus Temple', desc: 'Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.', image: '/assets/immersion/landmark-lotus-temple.jpg' },
  { tag: 'UNESCO World Heritage', name: 'Red Fort (Lal Qila)', desc: "Historic Mughal citadel and national symbol of India's heritage (subject to itinerary timing).", image: '/assets/immersion/landmark-red-fort.jpg' },
  { tag: 'Commercial Hub', name: 'Connaught Place', desc: 'Premier business, retail, and architectural centre in the heart of New Delhi.' },
  { tag: 'Street Market', name: 'Janpath Market', desc: 'Vibrant street-market environment ideal for real-world negotiation and observation.' },
  { tag: 'Intellectual Hub', name: 'Pradhanmantri Sangrahalaya', desc: 'Interactive national museum chronicling modern Indian governance and leadership.' },
  { tag: 'Cultural Archive', name: 'National Museum', desc: 'Curated galleries spanning five millennia of art, history, and civilisational heritage.' },
  { tag: 'Craft & Enterprise', name: 'Dilli Haat', desc: 'Open-air craft bazaar showcasing regional artisans, micro-enterprise, and culinary diversity.' },
  { tag: 'Heritage Park', name: 'Lodhi Garden', desc: '15th-century architectural park suited to outdoor reflection and group engagement.' },
  { tag: 'Historical Circuit', name: 'Purana Qila & Rajghat', desc: "Additional heritage and memorial destinations tailored to your department's focus." },
];

export const IMMERSION_ITINERARY = [
  {
    tab: 'Day 1',
    title: 'Day 1 — Arrival, Workshops & Market Kickoff',
    items: [
      'Early-morning arrival in New Delhi & accommodation check-in',
      'Orientation, icebreakers, and introductory team-building challenges',
      'Expert-led interactive workshop & personality-based activities',
      'Strategic competitions and initial Real Delhi Market Challenge',
      'Evening live singer performance with interactive jamming session',
    ],
  },
  {
    tab: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    items: [
      'Practical market-based challenge execution & team competitions',
      'Curated mind games, technical sprints, and decision-making arenas',
      'Guided Delhi sightseeing & city exposure across key landmarks',
      'Open-stage student talent showcase & fun performances',
      'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
    ],
  },
  {
    tab: 'Day 3 (Standard Check-Out)',
    title: 'Day 3 — Morning Check-Out (For 2-Day Cohorts)',
    items: [
      'Accommodation check-out by 11:00 AM',
      'Group departure with faculty cohort debrief and post-immersion pathways',
    ],
  },
  {
    tab: 'Extendable Days (Day 3–7+)',
    title: 'Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules',
    items: [
      'Corporate, startup, or NCR industry visits tailored to your academic department',
      'Extended multi-round hackathons, policy debates, or quantitative case competitions',
      'Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)',
      'Final-day Grand Finale, faculty feedback debrief, and departure',
    ],
  },
];

export const IMPACT_METRICS = [
  { value: '6,000+', title: 'Active Student Members', sub: 'Across 45+ premier institutions' },
  { value: '120+', title: 'National Showcases', sub: 'Impromptu & parliamentary formats' },
  { value: '45+', title: 'Campus Chapters', sub: 'Tier-1 B-schools to regional universities' },
  { value: '15,000+', title: 'Peer Connections', sub: 'Zero business-card transactional bias' },
  { value: '98%', title: 'Anxiety Reduction', sub: 'Reported within first 3 speaking cohorts' },
];

export const IMPACT_PILLARS = [
  {
    title: 'Fearless Impromptu Expression',
    description:
      'We throw away rehearsed scripts. Members practice spontaneous 2-minute table topics with instant, loving feedback, making fear on stage vanish forever.',
  },
  {
    title: 'Non-Transactional Fellowship',
    description:
      'No corporate pretenses or resume bragging. First-year undergrads connect as genuine peers with top-tier MBA scholars and startup builders.',
  },
  {
    title: 'Placement & Corporate Edge',
    description:
      'Members master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling that wins dream placements.',
  },
  {
    title: 'Mental Wellness & Sanctuary',
    description:
      'Academic burnout and social isolation are real. Our weekly curated wellness mixers offer an empathetic space to de-stress and be heard.',
  },
];

export const IMPACT_MILESTONES = [
  {
    tag: 'Flagship Event',
    title: 'National Inter-College Impromptu Debate Championship',
    description:
      'Over 1,200 delegates from across 35 campuses competed in spontaneous clash rounds, adjudicated by seasoned debate masters and corporate alumni.',
  },
  {
    tag: 'Community Outreach',
    title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
    description:
      'Sponsored 100% free speech coaching and English fluency cohorts for over 850 students from small-town colleges seeking equal placement footing.',
  },
  {
    tag: 'Executive Mentorship',
    title: 'Corporate Leaders Fireside & Casing Conclave',
    description:
      'Partnered with industry directors and McKinsey/BCG alumni to deliver practical casing masterclasses and boardroom communication simulations.',
  },
];

export const IMPACT_TESTIMONIALS = [
  {
    quote:
      '"In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting."',
    author: 'Arjun S.',
    role: 'MBA Student, Class of 2026',
  },
  {
    quote:
      '"Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth."',
    author: 'Rhea K.',
    role: 'Undergraduate Leader, Delhi Chapter',
  },
  {
    quote:
      '"The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable."',
    author: 'Tanvi M.',
    role: 'Core Committee Member',
  },
];

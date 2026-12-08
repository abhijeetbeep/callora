export interface ShowcaseDemo {
  key: 'crm' | 'lms' | 'shop' | 'booking' | 'saas-admin' | 'realestate' | 'erp';
  tabLabel: string;
  title: string;
  category: string;
  dotColor: string;
  accentColor: string;
  description: string;
  actionHint: string;
  demoPath: string;
}

export interface InDevelopmentProduct {
  id: string;
  status: string;
  namePrefix: string;
  nameHighlight: string;
  theme: 'dark' | 'light';
  summary: string;
  features: string[];
  stack: string;
}

export const SHOWCASE_DEMOS: ShowcaseDemo[] = [
  {
    key: 'crm',
    tabLabel: 'CRM',
    title: 'Meridian CRM',
    category: 'Enterprise Sales',
    dotColor: '#1D4F91',
    accentColor: '#E9A23B',
    description:
      "Pipeline, forecasting, and customer timelines for B2B sales teams. Drag deals across stages, open a customer's timeline, log a call, and watch the forecast update.",
    actionHint: 'Drag a deal, log a call, check the forecast',
    demoPath: '/showcase/crm/index.html',
  },
  {
    key: 'lms',
    tabLabel: 'Learning',
    title: 'Lumen',
    category: 'Learning Platform',
    dotColor: '#C8553D',
    accentColor: '#C8553D',
    description:
      'Courses, video lessons, graded quizzes, and certificates with instructor analytics. Enroll in a course, finish a lesson, pass the assessment, and download your certificate.',
    actionHint: 'Enroll, complete lessons, pass the quiz, get a certificate',
    demoPath: '/showcase/lms/index.html',
  },
  {
    key: 'shop',
    tabLabel: 'E-commerce',
    title: 'Maison Nord',
    category: 'Luxury Retail',
    dotColor: '#151413',
    accentColor: '#151413',
    description:
      'A curated furniture storefront with variant selection, wishlist, checkout, and order tracking. Choose a color and size, fill your bag, check out, and track the order.',
    actionHint: 'Pick variants, check out, track the order',
    demoPath: '/showcase/shop/index.html',
  },
  {
    key: 'booking',
    tabLabel: 'Booking',
    title: 'Calm',
    category: 'Appointments',
    dotColor: '#2F6F55',
    accentColor: '#2F6F55',
    description:
      'Appointment booking with live availability, rescheduling, and a studio schedule. Pick a treatment, a specialist, and a time, then reschedule it from My visits.',
    actionHint: 'Book, reschedule, cancel; view the studio schedule',
    demoPath: '/showcase/booking/index.html',
  },
  {
    key: 'saas-admin',
    tabLabel: 'SaaS',
    title: 'Stratus Console',
    category: 'Multi-Tenant Admin',
    dotColor: '#5E5CE6',
    accentColor: '#7D7AFF',
    description:
      "Multi-tenant admin console covering organizations, roles, billing, usage, and audit trails. Switch organizations, change a member's role, toggle permissions, and upgrade the plan.",
    actionHint: 'Switch orgs, change roles, toggle permissions, upgrade',
    demoPath: '/showcase/saas-admin/index.html',
  },
  {
    key: 'realestate',
    tabLabel: 'Property',
    title: 'Aurelia Estates',
    category: 'Property Portal',
    dotColor: '#A8844E',
    accentColor: '#E9D6B0',
    description:
      'An editorial property portal with map search, galleries, saved homes, mortgage calculation, and viewing requests.',
    actionHint: 'Map search, gallery, mortgage calculator, viewing request',
    demoPath: '/showcase/realestate/index.html',
  },
  {
    key: 'erp',
    tabLabel: 'ERP',
    title: 'Ledger ERP',
    category: 'Operations & Inventory',
    dotColor: '#0066CC',
    accentColor: '#0066CC',
    description:
      'Inventory, procurement approvals, sales, finance, and HR in one place. Raise a purchase order, approve it, receive the goods, and see stock update.',
    actionHint: 'Raise a PO, approve, receive goods, see stock update',
    demoPath: '/showcase/erp/index.html',
  },
];

export const IN_DEVELOPMENT_PRODUCTS: InDevelopmentProduct[] = [
  {
    id: 'calfit',
    status: 'In development',
    namePrefix: 'CAL',
    nameHighlight: 'FIT',
    theme: 'dark',
    summary:
      'Gym management and a fitness community in one app: members, plans, and fees for gym owners alongside streaks, workouts, and progress for members.',
    features: [
      'Members, plans, and fee collection',
      'Automated WhatsApp fee reminders',
      'Check-ins, streaks, and badges',
      'Trainer-assigned workout and diet plans',
      'Community feed and broadcasts',
      'Bulk member import from CSV',
    ],
    stack: 'NestJS · Prisma · PostgreSQL · JWT · WhatsApp Business API',
  },
  {
    id: 'docusense',
    status: 'In development',
    namePrefix: 'Docu',
    nameHighlight: 'Sense',
    theme: 'light',
    summary:
      'An AI resume enhancer and job finder. Upload a CV, see how it reads to recruiters and screening systems, improve it section by section, and match roles that fit.',
    features: [
      'Resume analysis and scoring',
      'AI rewrites, section by section',
      'Tailoring to a job description',
      'Job matching and recommendations',
      'Chat with your documents',
      'Private by design',
    ],
    stack: 'ASP.NET Core · React · SQL Server · OpenAI',
  },
];

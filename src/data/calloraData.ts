export interface ServiceCoverageArea {
  title: string;
  description: string;
}

export interface ServiceDifferentiation {
  title: string;
  staffAugmentationPoint: string;
  hiringSolutionsPoint: string;
  relatedSlug: string;
  relatedLabel: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  accentHex: string;
  isPrimary?: boolean;
  capabilities: string[];
  outcomes: { label: string; value: string }[];
  architecture: string[];
  coverageAreas?: ServiceCoverageArea[];
  extendingTeamsExplanation?: string;
  differentiation?: ServiceDifferentiation;
}

export interface ProcessStage {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
}

export interface TechNode {
  id: string;
  title: string;
  category: string;
  summary: string;
  connections: string[];
  metricLabel: string;
  metricValue: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  timeline?: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const CALLORA_SERVICES: ServiceItem[] = [
  {
    id: 'staff-augmentation',
    slug: 'staff-augmentation',
    index: '01',
    title: 'Staff Augmentation',
    shortTitle: 'Staff Augmentation',
    tagline: 'Pre-vetted technical and operational talent integrated directly into your teams.',
    summary:
      'Scale your workforce with skilled, pre-vetted technical and operational professionals who integrate seamlessly into your existing teams, helping you accelerate delivery and maintain operational flexibility.',
    description:
      'Callora Staff Augmentation enables businesses to extend their existing teams with skilled IT and non-IT professionals on demand—integrating directly into your tools, workflows, and engineering or operational cadence without the overhead of traditional full-time recruitment.',
    accentHex: '#2563EB',
    isPrimary: true,
    capabilities: [
      'Dedicated IT & Non-IT Professionals',
      'Flexible Short-Term & Long-Term Staffing',
      'Remote & Dedicated Team Augmentation',
      'Contract-Based & Project-Based Resource Allocation',
    ],
    outcomes: [
      { label: 'Talent Scope', value: 'IT & Non-IT' },
      { label: 'Engagement Model', value: 'Short & Long-Term' },
      { label: 'Integration Mode', value: 'Remote & Dedicated' },
    ],
    architecture: [
      'Direct integration into your existing engineering, product, or operational workflows',
      'Flexible scaling across contract-based, project-based, and dedicated team engagements',
      'Streamlined onboarding and ongoing alignment without traditional full-time recruitment overhead',
    ],
    coverageAreas: [
      {
        title: 'IT Staff Augmentation',
        description:
          'Embed pre-vetted software engineers, QA analysts, cloud specialists, and technical practitioners directly into your active delivery pipelines.',
      },
      {
        title: 'Non-IT Staff Augmentation',
        description:
          'Extend operations, administration, coordination, finance support, and back-office functions with experienced domain professionals.',
      },
      {
        title: 'Dedicated Development Teams',
        description:
          'Add cohesive, dedicated engineering capacity aligned with your codebase, sprint rituals, and technical leadership.',
      },
      {
        title: 'Remote Workforce Solutions',
        description:
          'Collaborate seamlessly with distributed professionals structured to work within your preferred communication channels and timezones.',
      },
      {
        title: 'Contract-Based Staffing',
        description:
          'Engage specialized talent under flexible contract arrangements tailored to evolving operational workloads and seasonal peaks.',
      },
      {
        title: 'Project-Based Resource Allocation',
        description:
          'Assign targeted technical and operational capacity to defined initiatives and milestones without permanent headcount commitments.',
      },
      {
        title: 'Technical & Operational Talent',
        description:
          'Unite software development, QA, support, and operational execution roles under one consistent vetting and collaboration standard.',
      },
      {
        title: 'Flexible Team Scaling',
        description:
          'Scale team capacity up or down as business priorities shift while keeping institutional knowledge and workflows intact.',
      },
    ],
    extendingTeamsExplanation:
      'Traditional full-time recruitment requires lengthy sourcing cycles, long-term payroll commitments, benefits administration, and fixed headcount overhead. Callora Staff Augmentation lets your organization extend its existing teams directly—keeping full ownership of your roadmap, daily standups, and delivery priorities while adding vetted capacity only where and when you need it.',
    differentiation: {
      title: 'Staff Augmentation vs. Hiring Solutions',
      staffAugmentationPoint:
        'Staff Augmentation focuses on extending your existing teams with flexible, pre-vetted technical and operational resources who integrate into your active workflows on contract, project, or dedicated engagements.',
      hiringSolutionsPoint:
        'Hiring Solutions focuses on recruitment and talent acquisition—sourcing, screening, evaluating, and building permanent or long-term talent pipelines for your organization.',
      relatedSlug: 'hiring-solutions',
      relatedLabel: 'Compare with Hiring Solutions',
    },
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    index: '02',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Production AI agents and intelligent process pipelines.',
    summary:
      'Custom LLM copilots, document extraction pipelines, and automated decision workflows that eliminate repetitive operational bottlenecks.',
    description:
      'We architect practical, auditable AI systems—from intelligent intake routing and voice receptionists to automated ERP reconciliation—with strict human-in-the-loop guardrails.',
    accentHex: '#06B6D4',
    capabilities: [
      'Conversational Voice & Chat Agents',
      'Intelligent Document & Invoice Parsing',
      'Cross-System RPA & API Orchestration',
      'Predictive Demand & Queue Forecasting',
    ],
    outcomes: [
      { label: 'Manual Touch Reduction', value: '68%' },
      { label: 'Pipeline Accuracy', value: '99.2%' },
      { label: 'Deployment Cadence', value: '3–6 Weeks' },
    ],
    architecture: [
      'Structured extraction and validation layer with audit logs',
      'Event-driven orchestration across ERP, CRM, and Slack/Teams',
      'Continuous accuracy evaluation and fallback escalation paths',
    ],
  },
  {
    id: 'digital-solutions',
    slug: 'digital-solutions',
    index: '03',
    title: 'Digital Solutions',
    shortTitle: 'Digital Solutions',
    tagline: 'Connected client portals, internal hubs, and cloud workflows.',
    summary:
      'End-to-end digital transformation systems that unify fragmented spreadsheets and legacy tools into cohesive enterprise workspaces.',
    description:
      'Callora modernizes operational infrastructure by crafting unified customer portals, partner dashboards, and digitized service pipelines tailored to how your teams actually work.',
    accentHex: '#3B82F6',
    capabilities: [
      'Self-Service Client & Partner Portals',
      'Cloud Workflow & Legacy Modernization',
      'Operational Knowledge Base Systems',
      'Automated Billing & Onboarding Flows',
    ],
    outcomes: [
      { label: 'Onboarding Cycle Time', value: '-54%' },
      { label: 'Platform Adoption', value: '94%' },
      { label: 'Uptime Target', value: '99.95%' },
    ],
    architecture: [
      'Role-based access portals with instant document exchange',
      'API-first integration fabric bridging legacy databases',
      'Real-time status tracking for customers and internal leads',
    ],
  },
  {
    id: 'hiring-solutions',
    slug: 'hiring-solutions',
    index: '04',
    title: 'Hiring Solutions',
    shortTitle: 'Hiring Solutions',
    tagline: 'Precision global talent acquisition and embedded team scaling.',
    summary:
      'Structured technical and operational recruitment delivering pre-vetted specialists aligned with your culture, timezone, and SLA standards.',
    description:
      'From building remote engineering squads to staffing high-velocity customer operations pods, Callora manages sourcing, technical evaluation, onboarding, and retention.',
    accentHex: '#0EA5E9',
    capabilities: [
      'Dedicated Remote Pod Assembly',
      'Technical & Domain Competency Screening',
      'Executive & Operations Leadership Search',
      'Onboarding Playbooks & Retention Ops',
    ],
    outcomes: [
      { label: 'Time to Shortlist', value: '7 Days' },
      { label: '12-Month Retention', value: '93%' },
      { label: 'Screening Pass Bar', value: 'Top 3%' },
    ],
    architecture: [
      'Role-calibrated competency scorecards and live simulations',
      'Timezone-aligned global talent pools across key hubs',
      'Structured 30-60-90 day ramp governance',
    ],
  },
  {
    id: 'tech-development',
    slug: 'tech-development',
    index: '05',
    title: 'Tech & Development',
    shortTitle: 'Tech & Dev',
    tagline: 'Full-stack web platforms, APIs, and resilient cloud software.',
    summary:
      'Production TypeScript web applications, scalable microservices, and interactive 3D/data interfaces engineered for speed and longevity.',
    description:
      'Our engineering teams design, build, and maintain mission-critical web applications, cloud APIs, and real-time analytics dashboards with automated testing and CI/CD discipline.',
    accentHex: '#1D4ED8',
    capabilities: [
      'Full-Stack Web & SaaS Engineering',
      'Interactive Data & 3D Web Interfaces',
      'Microservices, APIs & Cloud Infrastructure',
      'Automated QA, Observability & Security',
    ],
    outcomes: [
      { label: 'Core Web Vitals', value: '98 / 100' },
      { label: 'Release Frequency', value: 'Weekly' },
      { label: 'Test Coverage', value: '> 90%' },
    ],
    architecture: [
      'Modular TypeScript frontends with edge-cached delivery',
      'Containerized Node/Cloud backends with strict schema validation',
      'Automated regression suites and zero-downtime deployments',
    ],
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    index: '06',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    tagline: 'Data-backed demand engines, brand systems, and growth analytics.',
    summary:
      'Performance acquisition, technical SEO, conversion architecture, and attribution reporting aligned directly to qualified revenue pipeline.',
    description:
      'Callora pairs creative clarity with multi-touch attribution so every campaign, landing architecture, and content asset contributes measurable pipeline velocity.',
    accentHex: '#0284C7',
    capabilities: [
      'Search, Paid Media & Demand Capture',
      'Conversion Rate Optimization (CRO)',
      'B2B Content & Brand Positioning',
      'Multi-Touch Pipeline Attribution',
    ],
    outcomes: [
      { label: 'Qualified Pipeline Lift', value: '+140%' },
      { label: 'CAC Efficiency Gain', value: '32%' },
      { label: 'Reporting Cadence', value: 'Live Feed' },
    ],
    architecture: [
      'High-converting landing experiences integrated with CRM',
      'Automated lead scoring and instant sales routing',
      'Closed-loop revenue attribution across organic and paid channels',
    ],
  },
  {
    id: 'bpo-ops',
    slug: 'bpo-customer-operations',
    index: '07',
    title: 'BPO & Customer Operations',
    shortTitle: 'Customer Ops',
    tagline: '24/7 omnichannel service desks engineered for clarity and speed.',
    summary:
      'Dedicated multilingual support teams, back-office workflow orchestration, and real-time SLA governance built to scale customer trust.',
    description:
      'Callora designs and operates dedicated customer operations centers that unite trained human specialists with AI-assisted routing, live QA scoring, and unified CRM telemetry.',
    accentHex: '#2563EB',
    capabilities: [
      'Omnichannel Voice, Chat & Email Desk',
      'Back-Office Data & Claims Processing',
      'Tier 1–3 Technical Support Escalation',
      'Continuous QA & Sentiment Telemetry',
    ],
    outcomes: [
      { label: 'First-Response SLA', value: '< 28 sec' },
      { label: 'CSAT Benchmark', value: '96.4%' },
      { label: 'Coverage Window', value: '24 / 7 / 365' },
    ],
    architecture: [
      'Unified omnichannel ticket ingestion and priority triage',
      'Real-time supervisor coaching and SLA breach prevention',
      'Bi-directional CRM synchronization with zero manual re-entry',
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    summary: 'Understand the business requirements.',
    detail:
      'We audit existing operational workflows, customer touchpoints, tooling bottlenecks, and unit economics to isolate high-leverage transformation targets.',
    deliverables: ['Operational Telemetry Audit', 'Stakeholder Journey Map', 'Bottleneck & ROI Baseline'],
  },
  {
    id: 'strategize',
    number: '02',
    title: 'Strategize',
    summary: 'Create an effective solution.',
    detail:
      'Our architects blueprint a connected operating model combining human expertise, automation pipelines, software interfaces, and clear SLA milestones.',
    deliverables: ['System & Team Blueprint', 'AI & Integration Spec', '90-Day Execution Roadmap'],
  },
  {
    id: 'execute',
    number: '03',
    title: 'Execute',
    summary: 'Implement the solution.',
    detail:
      'Cross-functional pods deploy software modules, configure AI workflows, onboard trained specialists, and integrate live dashboards without disrupting daily operations.',
    deliverables: ['Production Software & AI Rollout', 'Trained Ops Pod Launch', 'CRM & API Integration'],
  },
  {
    id: 'optimize',
    number: '04',
    title: 'Optimize',
    summary: 'Improve performance continuously.',
    detail:
      'Live telemetry feeds weekly refinement cycles—tuning automation accuracy, tightening response times, and expanding capacity as your business grows.',
    deliverables: ['Weekly SLA & Quality Reviews', 'Model & Workflow Tuning', 'Continuous Capacity Scaling'],
  },
];

export const TECH_ECOSYSTEM_NODES: TechNode[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    category: 'Intelligence Layer',
    summary:
      'Context-aware LLM reasoning, real-time voice copilots, and semantic document classification embedded directly into daily operations.',
    connections: ['Business Automation', 'Customer Operations', 'Business Intelligence'],
    metricLabel: 'Inference Accuracy',
    metricValue: '99.2%',
  },
  {
    id: 'automation',
    title: 'Business Automation',
    category: 'Orchestration Fabric',
    summary:
      'Deterministic workflow triggers, webhook choreography, and self-healing queues linking sales, finance, and fulfillment.',
    connections: ['Artificial Intelligence', 'Digital Platforms', 'Web Technologies'],
    metricLabel: 'Automated Tasks / Day',
    metricValue: '48,500+',
  },
  {
    id: 'customer-ops',
    title: 'Customer Operations',
    category: 'Human + AI Service',
    summary:
      'Omnichannel support routing, live agent assist, and sentiment escalation ensuring every customer receives immediate, informed care.',
    connections: ['Artificial Intelligence', 'Digital Platforms', 'Business Intelligence'],
    metricLabel: 'Avg. Resolution Speed',
    metricValue: '2.4 min',
  },
  {
    id: 'digital-platforms',
    title: 'Digital Platforms',
    category: 'Enterprise Core',
    summary:
      'Unified client portals, partner workspaces, and ERP connectors replacing disconnected spreadsheets with single-source clarity.',
    connections: ['Business Automation', 'Customer Operations', 'Web Technologies'],
    metricLabel: 'System Availability',
    metricValue: '99.95%',
  },
  {
    id: 'web-tech',
    title: 'Web Technologies',
    category: 'Interface Layer',
    summary:
      'Edge-accelerated TypeScript applications, interactive 3D visualizations, and responsive design systems crafted for effortless usability.',
    connections: ['Digital Platforms', 'Business Automation', 'Business Intelligence'],
    metricLabel: 'Lighthouse Score',
    metricValue: '98 / 100',
  },
  {
    id: 'bi',
    title: 'Business Intelligence',
    category: 'Telemetry & Foresight',
    summary:
      'Live executive dashboards, anomaly detection, and cohort forecasting turning operational signals into decisive strategy.',
    connections: ['Artificial Intelligence', 'Customer Operations', 'Web Technologies'],
    metricLabel: 'Signal Latency',
    metricValue: '< 1.2 sec',
  },
];

export const CALLORA_PROJECTS: ProjectItem[] = [
  {
    id: 'omnichannel-hub',
    slug: 'omnichannel-operations-hub',
    title: 'Omnichannel Customer Operations Hub',
    category: 'BPO & Customer Operations · AI Assist',
    year: '2026',
    image: '/src/assets/images/project_omnichannel_hub_1795775465762.jpg',
    summary:
      'Unified multi-region customer support hub combining 24/7 specialist pods with real-time AI intent triage and live SLA telemetry.',
    challenge:
      'Fragmented regional ticket queues caused inconsistent response times and blind spots in daily quality assurance across voice and chat.',
    solution:
      'Callora deployed a centralized omnichannel workspace with automated language routing, live agent response suggestions, and unified CRM logging.',
    impact: [
      '42% faster average handling time within 60 days',
      '96.8% sustained customer satisfaction across 4 regions',
      'Zero manual ticket re-classification across CRM pipelines',
    ],
    stack: ['Omnichannel Routing', 'AI Agent Assist', 'Live SLA Telemetry', 'CRM Sync'],
  },
  {
    id: 'workflow-engine',
    slug: 'autonomous-workflow-engine',
    title: 'Autonomous Intake & Document Engine',
    category: 'AI & Automation · Digital Solutions',
    year: '2026',
    image: '/src/assets/images/project_workflow_engine_1795775464160.jpg',
    summary:
      'End-to-end intelligent document extraction and ERP orchestration pipeline automating high-volume onboarding and compliance verification.',
    challenge:
      'Operations teams manually keyed thousands of multi-format vendor documents each week, introducing delays and costly reconciliation errors.',
    solution:
      'We engineered a multi-stage verification pipeline with confidence thresholds, automated ERP posting, and a clean exception review queue.',
    impact: [
      '71% reduction in manual back-office processing hours',
      '99.3% field-level extraction accuracy on structured audits',
      'Real-time status visibility for every incoming submission',
    ],
    stack: ['Intelligent Extraction', 'Rule Engine', 'API Orchestration', 'Audit Trail'],
  },
  {
    id: 'talent-platform',
    slug: 'enterprise-talent-portal',
    title: 'Global Workforce & Onboarding Portal',
    category: 'Tech & Development · Hiring Solutions',
    year: '2025',
    image: '/src/assets/images/project_talent_platform_1795775465703.jpg',
    summary:
      'Custom web platform streamlining global specialist hiring, technical assessment workflows, and 90-day operational ramp tracking.',
    challenge:
      'Distributed hiring managers lacked a unified workspace to review vetted talent scorecards, schedule technical interviews, and track onboarding milestones.',
    solution:
      'Built a fast, role-aware portal integrating structured evaluation rubrics, automated calendar scheduling, and compliance checklists.',
    impact: [
      'Shortlist-to-offer cycle compressed from 26 days to 9 days',
      '94% hiring manager adoption across international teams',
      'Standardized competency scoring across 14 operational roles',
    ],
    stack: ['TypeScript', 'React', 'Workflow Portal', 'Scheduling Engine'],
  },
  {
    id: 'growth-analytics',
    slug: 'executive-growth-telemetry',
    title: 'Executive Growth & Operations Telemetry',
    category: 'Digital Marketing · Business Intelligence',
    year: '2026',
    image: '/src/assets/images/project_growth_analytics_1795775465658.jpg',
    summary:
      'Closed-loop demand attribution and operational capacity suite linking acquisition spend directly to service delivery readiness.',
    challenge:
      'Marketing acquisition surged ahead of operations capacity, creating lead leakage and disconnected reporting between growth and delivery teams.',
    solution:
      'Callora aligned paid and organic demand pipelines with real-time operational capacity models and unified executive telemetry.',
    impact: [
      '+138% qualified enterprise pipeline over two quarters',
      '31% improvement in lead-to-consultation conversion rate',
      'Single live executive view uniting acquisition and SLA load',
    ],
    stack: ['Attribution Modeling', 'BI Telemetry', 'CRO Architecture', 'Live Dashboards'],
  },
];

export const HERO_NODES = [
  {
    id: 'hero-staff',
    label: 'Staff Augmentation',
    metric: 'IT & Non-IT Talent',
    summary: 'Pre-vetted technical and operational professionals embedded seamlessly into your existing teams.',
    serviceSlug: 'staff-augmentation',
  },
  {
    id: 'hero-ai',
    label: 'AI Intelligence',
    metric: '99.2% Accuracy',
    summary: 'Context-aware automation and voice copilots embedded directly into customer and back-office workflows.',
    serviceSlug: 'ai-automation',
  },
  {
    id: 'hero-cloud',
    label: 'Digital Platforms',
    metric: '99.95% Uptime',
    summary: 'Modern portals, cloud connectors, and custom TypeScript software built for operational clarity.',
    serviceSlug: 'digital-solutions',
  },
  {
    id: 'hero-ops',
    label: 'Customer Ops',
    metric: '< 28s First Response',
    summary: '24/7 omnichannel service teams unified by live SLA telemetry and continuous quality coaching.',
    serviceSlug: 'bpo-customer-operations',
  },
];

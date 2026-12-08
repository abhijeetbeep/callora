import type { ServiceRichDetail } from './serviceDetailsTypes.ts';

export const SERVICE_DETAILS_BY_SLUG: Record<string, ServiceRichDetail> = {
  'staff-augmentation': {
    slug: 'staff-augmentation',
    seoTitle: 'Staff Augmentation — Extend Your Team | Callora',
    seoDescription:
      'Scale your workforce with Callora Staff Augmentation: IT & Non-IT professionals, dedicated development teams, contract and project-based staffing integrated into your workflows.',
    categoryLabel: 'STAFF AUGMENTATION',
    heroHeadline: 'Extend Your Team. Accelerate Your Growth.',
    heroSubtitle:
      'Integrate pre-vetted technical and operational specialists directly into your existing workflows—scaling delivery capacity without the overhead of traditional full-time recruitment.',
    heroImage: '/src/assets/images/services/staff-augmentation-hero.jpg',
    heroAlt:
      'Software engineers and operational specialists collaborating seamlessly inside a sunlit modern office',
    introOverview:
      'Callora Staff Augmentation connects your organization with pre-vetted IT and non-IT professionals who step straight into your active teams, tools, and delivery rituals.',
    introChallenge:
      'Lengthy full-time hiring cycles, fixed payroll commitments, and shifting project scopes often leave critical initiatives understaffed when delivery demands peak.',
    introApproach:
      'We embed vetted specialists directly under your workflows and leadership—giving you flexible short-term, long-term, contract, or project-based capacity without full-time recruitment overhead.',
    introVisualImage: '/src/assets/images/project_talent_platform_1795775465703.jpg',
    introVisualAlt: 'Interconnected glass team collaboration screens in a bright studio',
    introVisualCaption: 'Dedicated IT & Non-IT Team Integration',
    showcaseEyebrow: 'FLEXIBLE WORKFORCE ARCHITECTURE',
    showcaseHeadline: 'Scale Capability Without Compromising Operational Ownership.',
    showcaseDescription:
      'Keep full visibility over sprint priorities, security practices, and team culture while Callora supplies cohesive technical and operational talent aligned to your roadmap.',
    showcaseImage: '/src/assets/images/services/staff-augmentation-showcase.svg',
    showcaseAlt: 'Interconnected workforce network nodes and team profiles illustration',
    capabilitiesHeadline: 'Staff Augmentation Capabilities Built Around Your Teams',
    capabilitiesSubtitle:
      'Scroll through each workforce model to see how Callora aligns technical and operational specialists with your existing processes.',
    capabilities: [
      {
        id: 'it-staff-aug',
        title: 'IT Staff Augmentation',
        description:
          'Embed experienced software engineers, frontend and backend developers, QA testers, cloud specialists, and data practitioners directly into your engineering workflows.',
        features: [
          'Full-stack & cloud engineering specialists',
          'QA, test automation & DevOps coverage',
          'Direct integration into your repos & sprints',
          'Aligned coding standards & tooling',
        ],
      },
      {
        id: 'non-it-staff-aug',
        title: 'Non-IT Staff Augmentation',
        description:
          'Extend operations, administration, coordination, back-office processing, and business support functions with reliable domain specialists.',
        features: [
          'Operations & back-office coordinators',
          'Finance, billing & compliance support',
          'Customer & partner account coordination',
          'Process documentation & reporting support',
        ],
      },
      {
        id: 'dedicated-dev-teams',
        title: 'Dedicated Development Teams',
        description:
          'Add cohesive cross-functional development pods that collaborate closely with your product owners and technical architects over sustained roadmaps.',
        features: [
          'Multi-role product & engineering pods',
          'Shared sprint cadence & backlog ownership',
          'Seamless collaboration with internal leads',
          'Continuous architectural continuity',
        ],
      },
      {
        id: 'remote-workforce',
        title: 'Remote Workforce Solutions',
        description:
          'Build dependable remote capacity structured around overlapping working hours, secure communication channels, and clear operational governance.',
        features: [
          'Timezone-aligned remote collaboration',
          'Unified Slack, Teams & Jira workflows',
          'Structured daily & weekly check-ins',
          'Security & access-control readiness',
        ],
      },
      {
        id: 'contract-staffing',
        title: 'Contract-Based Staffing',
        description:
          'Engage vetted professionals on flexible contract engagements suited for specialized domain gaps, workload surges, or transitional phases.',
        features: [
          'Flexible contract terms without long-term lock-in',
          'Avoid permanent payroll overhead',
          'Clear scope & role responsibility alignment',
          'Smooth extension options when needs evolve',
        ],
      },
      {
        id: 'project-staffing',
        title: 'Project-Based Staffing',
        description:
          'Allocate targeted technical and operational talent to specific platform launches, migrations, or bounded business initiatives.',
        features: [
          'Milestone-aligned resource allocation',
          'Multi-disciplinary project specialists',
          'Clean handoff & documentation practices',
          'Adaptable capacity as phases progress',
        ],
      },
      {
        id: 'flexible-scaling',
        title: 'Flexible Team Scaling',
        description:
          'Adjust active team capacity smoothly upward or downward as product priorities, customer demand, or operational budgets change.',
        features: [
          'Modular capacity adjustments per phase',
          'Balanced technical & operational mix',
          'Reduced organizational hiring friction',
          'Preserved institutional workflow knowledge',
        ],
      },
      {
        id: 'onboarding-integration',
        title: 'Resource Onboarding and Integration',
        description:
          'Structured alignment covering tooling access, domain briefings, communication norms, and ongoing check-ins so augmented talent integrates cleanly.',
        features: [
          'Pre-start workflow & tool readiness',
          'Role-calibrated orientation checklists',
          'Ongoing Callora account coordination',
          'Proactive performance & fit alignment',
        ],
      },
    ],
    useCases: [
      {
        id: 'sa-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · WORKFORCE PLATFORM',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'talent-platform',
        headline: 'Global Workforce & Onboarding Portal for Distributed Teams',
        challenge:
          'Distributed managers lacked a unified workspace to review vetted specialist scorecards, coordinate evaluations, and track structured onboarding milestones.',
        solution:
          'Callora delivered an integrated workflow portal combining competency evaluations, automated scheduling, and structured onboarding tracking across international teams.',
        benefits: [
          'Shortlist-to-offer cycle compressed from 26 days to 9 days',
          '94% manager adoption across international teams',
          'Standardized competency scoring across 14 operational roles',
        ],
        image: '/src/assets/images/project_omnichannel_hub_1795775465762.jpg',
        imageAlt: 'Collaborative specialists inside a modern Callora operations center',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'sa-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · IT & NON-IT TEAM EXTENSION',
        isVerifiedCaseStudy: false,
        headline: 'Extending Product & Operations Capacity Without Full-Time Overhead',
        challenge:
          'A growing SaaS and service organization needs both backend engineering talent and non-IT operational coordinators during a major platform rollout, but cannot afford months-long permanent hiring cycles.',
        solution:
          'Callora augments the existing internal squad with contract-based developers and operational specialists integrated directly into the client’s sprint tools and daily standups.',
        benefits: [
          'Seamless integration alongside existing internal engineering and ops leads',
          'Flexible contract and project-based scaling aligned to release phases',
          'Clear distinction from permanent recruitment while preserving team continuity',
        ],
        image: '/src/assets/images/services/staff-augmentation-intro.svg',
        imageAlt: 'Staff augmentation team integration and flexible scaling visual',
        ctaLabel: 'Discuss Team Augmentation',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Requirement Discovery',
        summary: 'Define role scope, skill stack, and workflow fit.',
        detail:
          'We collaborate with your team leads to document technical requirements, operational responsibilities, collaboration hours, and tooling needs.',
        deliverable: 'Role & Workflow Brief',
      },
      {
        number: '02',
        title: 'Talent Sourcing',
        summary: 'Curate matched IT or non-IT specialists.',
        detail:
          'Callora draws from vetted technical and operational talent pools aligned with your domain, communication standards, and engagement structure.',
        deliverable: 'Curated Candidate Pool',
      },
      {
        number: '03',
        title: 'Screening',
        summary: 'Validate domain competence and collaboration readiness.',
        detail:
          'Every candidate undergoes structured technical or operational evaluation, communication review, and practical capability verification.',
        deliverable: 'Vetted Evaluation Profiles',
      },
      {
        number: '04',
        title: 'Client Selection',
        summary: 'Your team interviews and selects final fits.',
        detail:
          'You retain full decision authority—interviewing shortlisted specialists and selecting the individuals who best match your team culture.',
        deliverable: 'Confirmed Specialist Roster',
      },
      {
        number: '05',
        title: 'Onboarding',
        summary: 'Structured integration into your tools and cadence.',
        detail:
          'We coordinate environment readiness, documentation handoffs, and initial check-ins so specialists settle smoothly into daily workflows.',
        deliverable: 'Active Team Integration',
      },
      {
        number: '06',
        title: 'Ongoing Support',
        summary: 'Continuous alignment and flexible scaling.',
        detail:
          'Callora provides ongoing account coordination, check-ins, and flexible scaling adjustments as your roadmap and operational priorities evolve.',
        deliverable: 'Continuous Delivery Alignment',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'Every augmentation plan begins with your business milestones and existing team dynamics rather than generic headcount placement.',
      },
      {
        title: 'Flexible Engagement Models',
        description:
          'Choose short-term, long-term, contract-based, or project-based staffing models tailored to your budget and workload rhythm.',
      },
      {
        title: 'IT & Non-IT Breadth',
        description:
          'Access both software engineering talent and operational business professionals through a single unified partner.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Direct daily collaboration between augmented specialists and your internal leads, paired with clear Callora coordination.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Continuous onboarding support and proactive alignment checks keep team integration smooth across the entire engagement.',
      },
      {
        title: 'Customized Implementation',
        description:
          'Whether embedding one specialist or assembling a dedicated development team, each setup adapts to your exact workflows.',
      },
    ],
    whyVisualImage: '/src/assets/images/project_talent_platform_1795775465703.jpg',
    whyVisualAlt: 'Floating glass team interfaces showcasing connected talent augmentation',
    whyVisualBadge: 'Primary Callora Practice',
    whyVisualSummary:
      'Designed so your internal leaders keep complete ownership over priorities while scaling skilled capacity smoothly.',
    faqs: [
      {
        question: 'How does Callora Staff Augmentation differ from Hiring Solutions?',
        answer:
          'Staff Augmentation focuses on extending your existing teams with flexible, pre-vetted technical and operational resources who work inside your workflows on contract, project, or dedicated engagements. Hiring Solutions focuses on recruitment and talent acquisition to build permanent or long-term hires for your organization.',
      },
      {
        question: 'Can we augment both IT and non-IT roles through Callora?',
        answer:
          'Yes. Callora supports IT roles such as software engineers, QA analysts, and cloud specialists as well as non-IT roles covering operations coordination, back-office administration, finance support, and domain workflows.',
      },
      {
        question: 'Who manages augmented team members day to day?',
        answer:
          'Your internal engineering or operations leads retain direct day-to-day priority and workflow ownership, while Callora handles sourcing, vetting, onboarding coordination, and ongoing operational support.',
      },
      {
        question: 'Can we start with a single specialist and scale into a dedicated team later?',
        answer:
          'Yes. Our engagement model is built for flexible team scaling, allowing you to start with targeted individual roles and expand into a dedicated development or operations pod as your needs grow.',
      },
      {
        question: 'Are contract-based and project-based staffing options available?',
        answer:
          'Yes. You can engage Callora specialists on contract-based terms for ongoing flexibility or allocate resources specifically around defined project milestones without permanent payroll commitments.',
      },
      {
        question: 'How does Callora support onboarding and remote integration?',
        answer:
          'We coordinate pre-start role briefings, tooling and communication channel alignment, and regular post-start check-ins so remote professionals integrate smoothly with your existing team norms.',
      },
    ],
    relatedSlugs: ['hiring-solutions', 'tech-development', 'bpo-customer-operations'],
    relatedProjectIds: ['talent-platform', 'omnichannel-hub'],
  },

  'ai-automation': {
    slug: 'ai-automation',
    seoTitle: 'AI & Automation — Intelligent Workflows & AI Agents | Callora',
    seoDescription:
      'Transform operations with Callora AI & Automation: Generative AI agents, conversational chatbots, NLP, intelligent document processing, predictive analytics, and API orchestration.',
    categoryLabel: 'AI & AUTOMATION',
    heroHeadline: 'Transform Your Business with Intelligent Automation.',
    heroSubtitle:
      'Deploy practical, auditable AI agents, conversational copilots, and automated document and workflow pipelines integrated cleanly into your existing business systems.',
    heroImage: '/src/assets/images/services/ai-automation-hero.jpg',
    heroAlt: 'Translucent cobalt-blue optical glass AI neural processor sculpture in a bright studio',
    introOverview:
      'Callora designs and deploys practical AI systems that turn repetitive manual coordination into structured, measurable, human-supervised workflows.',
    introChallenge:
      'Teams lose hours every day to manual ticket routing, unparsed documents, fragmented CRM updates, and disconnected software tools.',
    introApproach:
      'We combine generative AI, deterministic rules, and API orchestration with clear validation and human-in-the-loop escalation so automation stays reliable and auditable.',
    introVisualImage: '/src/assets/images/project_workflow_engine_1795775464160.jpg',
    introVisualAlt: 'Cobalt and cyan glass pipeline nodes linked by translucent conduits',
    introVisualCaption: 'Auditable AI Agents & Event-Driven Pipelines',
    showcaseEyebrow: 'APPLIED INTELLIGENCE LAYER',
    showcaseHeadline: 'Connect Reasoning, Extraction, and Action Across Every Tool.',
    showcaseDescription:
      'From intake classification and multilingual customer chat to ERP reconciliation, Callora bridges modern AI models with your real operational databases.',
    showcaseImage: '/src/assets/images/services/ai-automation-showcase.svg',
    showcaseAlt: 'Hexagonal AI neural processor and connected automation pathways illustration',
    capabilitiesHeadline: 'AI & Automation Capabilities Engineered for Reliability',
    capabilitiesSubtitle:
      'Explore how Callora’s seven core automation capabilities eliminate operational bottlenecks without sacrificing oversight.',
    capabilities: [
      {
        id: 'gen-ai-agents',
        title: 'Generative AI and AI Agents',
        description:
          'Task-specific AI copilots and multi-step agents built with structured prompts, enterprise context grounding, and deterministic guardrails.',
        features: [
          'Context-grounded internal & client copilots',
          'Tool-calling workflow execution',
          'Role-scoped knowledge retrieval',
          'Human-in-the-loop approval checkpoints',
        ],
      },
      {
        id: 'conversational-ai',
        title: 'Conversational AI and Chatbots',
        description:
          'Multilingual web, WhatsApp, and voice assistants that answer visitor inquiries, capture structured leads, and route complex cases seamlessly.',
        features: [
          'Website & WhatsApp conversational flows',
          'Bilingual & regional language support',
          'Structured lead qualification & handoff',
          'Seamless escalation to live specialists',
        ],
      },
      {
        id: 'workflow-automation',
        title: 'Intelligent Workflow Automation',
        description:
          'Automated triggers, approval chains, and cross-application synchronization replacing manual copy-paste routines across departments.',
        features: [
          'Event-driven cross-system workflows',
          'Automated routing & triage rules',
          'Exception handling & retry queues',
          'Audit logs for every automated step',
        ],
      },
      {
        id: 'nlp-processing',
        title: 'Natural Language Processing',
        description:
          'Intent classification, sentiment scoring, entity extraction, and automated summarization across customer messages and internal tickets.',
        features: [
          'Real-time intent & priority tagging',
          'Customer sentiment & escalation cues',
          'Ticket & call transcript summarization',
          'Semantic search across knowledge bases',
        ],
      },
      {
        id: 'document-processing',
        title: 'Intelligent Document Processing',
        description:
          'Structured extraction and schema validation for invoices, onboarding forms, compliance files, and multi-format PDFs.',
        features: [
          'Automated invoice & form field parsing',
          'Confidence-threshold validation routing',
          'Structured JSON/CSV export to ERP',
          'Human review queue for edge cases',
        ],
      },
      {
        id: 'predictive-analytics',
        title: 'Predictive Analytics',
        description:
          'Operational demand forecasting, workload modeling, and anomaly alerting built from your historical operational telemetry.',
        features: [
          'Ticket & workload volume forecasting',
          'Capacity & staffing signal alerts',
          'Churn & SLA risk early warnings',
          'Executive telemetry trend views',
        ],
      },
      {
        id: 'api-integration',
        title: 'API and System Integration',
        description:
          'Secure webhooks and middleware bridges connecting CRM, ERP, ticketing, messaging, and custom databases into one automated fabric.',
        features: [
          'Bi-directional CRM & ERP sync',
          'REST & webhook middleware services',
          'Schema validation & rate-limit resilience',
          'Real-time monitoring & error alerting',
        ],
      },
    ],
    useCases: [
      {
        id: 'ai-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · DOCUMENT AUTOMATION',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'workflow-engine',
        headline: 'Autonomous Intake & Document Engine for High-Volume Operations',
        challenge:
          'Operations teams manually keyed thousands of multi-format vendor documents each week, introducing processing delays and costly reconciliation errors.',
        solution:
          'Callora engineered a multi-stage verification pipeline combining structured field extraction, confidence thresholds, automated ERP posting, and an exception review queue.',
        benefits: [
          '71% reduction in manual back-office processing hours',
          '99.3% field-level extraction accuracy on structured audits',
          'Real-time status visibility for every incoming submission',
        ],
        image: '/src/assets/images/project_workflow_engine_1795775464160.jpg',
        imageAlt: 'Crystal geometric workflow conduits representing automated document processing',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'ai-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · CONVERSATIONAL TRIAGE',
        isVerifiedCaseStudy: false,
        headline: 'AI Concierge & Omnichannel Lead Qualification Desk',
        challenge:
          'Prospective customers frequently abandon static contact forms when they have immediate service questions outside standard office hours.',
        solution:
          'A grounded conversational AI assistant answers verified service questions naturally, collects structured inquiry context with visitor consent, and bridges directly to WhatsApp or scheduling.',
        benefits: [
          'Consistent, accurate answers grounded strictly in verified business knowledge',
          'Structured inquiry context handed cleanly to specialists',
          'Seamless transition from AI chat to live WhatsApp or consultation booking',
        ],
        image: '/src/assets/images/project_omnichannel_hub_1795775465762.jpg',
        imageAlt: 'Modern support specialists supported by conversational AI routing',
        ctaLabel: 'Explore AI Solutions',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Workflow Audit',
        summary: 'Map manual steps and automation ROI.',
        detail:
          'We analyze existing intake queues, document formats, and system handoffs to identify reliable automation candidates.',
        deliverable: 'Automation Blueprint',
      },
      {
        number: '02',
        title: 'Data & Guardrails',
        summary: 'Structure inputs, schemas, and safety rules.',
        detail:
          'We define strict validation schemas, fallback escalation paths, and human-in-the-loop checkpoints before writing pipelines.',
        deliverable: 'Schema & Guardrail Spec',
      },
      {
        number: '03',
        title: 'Agent & Pipeline Build',
        summary: 'Develop models, parsers, and API connectors.',
        detail:
          'Our engineers build the conversational agents, document extractors, and webhook integrations in isolated staging environments.',
        deliverable: 'Staging Automation Suite',
      },
      {
        number: '04',
        title: 'Accuracy Testing',
        summary: 'Evaluate outputs on real edge-case samples.',
        detail:
          'We verify extraction quality, hallucination boundaries, and API retry behavior against representative operational scenarios.',
        deliverable: 'Validation Report',
      },
      {
        number: '05',
        title: 'Production Rollout',
        summary: 'Deploy with telemetry and team training.',
        detail:
          'Automation goes live alongside clear exception dashboards and hands-on orientation for your operational leads.',
        deliverable: 'Live Production Pipeline',
      },
      {
        number: '06',
        title: 'Continuous Tuning',
        summary: 'Refine accuracy and expand coverage.',
        detail:
          'We monitor logs and edge cases continuously to sharpen workflow precision and onboard new process steps.',
        deliverable: 'Ongoing Optimization',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'We focus on practical operational bottlenecks rather than novelty AI demos that fail under real production traffic.',
      },
      {
        title: 'Human-in-the-Loop Safety',
        description:
          'Confidence thresholds and clean exception queues ensure ambiguous edge cases always route safely to specialists.',
      },
      {
        title: 'Scalable Technology',
        description:
          'Event-driven architectures and modular API connectors grow cleanly as your document and ticket volume increases.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Clear validation logs, plain-language documentation, and honest scope boundaries from discovery through launch.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Ongoing model tuning, prompt maintenance, and integration monitoring keep workflows dependable over time.',
      },
      {
        title: 'Customized Implementation',
        description:
          'Every agent and extraction pipeline is tailored around your exact CRM, ERP, and compliance rules.',
      },
    ],
    whyVisualImage: '/src/assets/images/services/ai-automation-hero.jpg',
    whyVisualAlt: 'AI neural processor glass sculpture representing auditable automation',
    whyVisualBadge: 'Auditable AI Architecture',
    whyVisualSummary:
      'Built with strict validation, structured schemas, and seamless handoff to your human operations teams.',
    faqs: [
      {
        question: 'How does Callora prevent AI hallucinations in customer-facing chatbots?',
        answer:
          'We ground conversational assistants in strictly verified company knowledge, apply concise system guardrails, and configure explicit fallback routing to WhatsApp, email, or live agents whenever a question goes beyond verified scope.',
      },
      {
        question: 'Can Callora automate document extraction from PDFs and varied invoice formats?',
        answer:
          'Yes. Our Intelligent Document Processing pipelines parse structured and semi-structured documents, validate extracted fields against defined schemas, and route low-confidence items to a human review queue.',
      },
      {
        question: 'Do we need to replace our existing CRM or ERP to adopt AI automation?',
        answer:
          'No. Callora builds API and webhook integrations around your existing tools so automated insights, ticket routing, and extracted records flow straight into the systems your teams already use.',
      },
      {
        question: 'Can AI automation work alongside our human support or operations team?',
        answer:
          'Yes. Many organizations combine Callora AI & Automation with our BPO or Staff Augmentation teams—letting AI handle triage, summarization, and data entry while human specialists resolve nuanced cases.',
      },
      {
        question: 'What languages can Callora conversational assistants support?',
        answer:
          'Our conversational AI interfaces can be configured for English, Hinglish, and additional regional or international languages depending on your customer audience.',
      },
      {
        question: 'How are automated workflows monitored once they are live?',
        answer:
          'Every pipeline includes structured audit logging, error retries, and operational dashboards so your leads can inspect automated decisions and intervene immediately whenever needed.',
      },
    ],
    relatedSlugs: ['digital-solutions', 'tech-development', 'bpo-customer-operations'],
    relatedProjectIds: ['workflow-engine', 'omnichannel-hub'],
  },

  'digital-solutions': {
    slug: 'digital-solutions',
    seoTitle: 'Digital Solutions — Portals, Cloud Workflows & Modernization | Callora',
    seoDescription:
      'Build connected digital workspaces with Callora Digital Solutions: digital transformation, customer and business portals, cloud workflows, process digitization, and legacy modernization.',
    categoryLabel: 'DIGITAL SOLUTIONS',
    heroHeadline: 'Building Digital Experiences That Drive Growth.',
    heroSubtitle:
      'Replace fragmented spreadsheets and disconnected legacy software with unified client portals, cloud workflows, and digitized enterprise operations.',
    heroImage: '/src/assets/images/services/digital-solutions-hero.jpg',
    heroAlt: 'Layered frosted-glass digital dashboard interfaces floating in a bright studio',
    introOverview:
      'Callora Digital Solutions unifies customer-facing portals, partner hubs, and internal operational workflows into cohesive, accessible cloud platforms.',
    introChallenge:
      'As organizations expand, critical workflows often splinter across email threads, manual spreadsheets, and rigid legacy tools that slow down both staff and customers.',
    introApproach:
      'We design clean, role-aware digital portals and cloud workflow fabrics that connect legacy data sources to modern self-service experiences.',
    introVisualImage: '/src/assets/images/project_talent_platform_1795775465703.jpg',
    introVisualAlt: 'Floating glass portal panels connected in a modern studio',
    introVisualCaption: 'Unified Portals & Cloud Workflow Fabric',
    showcaseEyebrow: 'CONNECTED ENTERPRISE WORKSPACES',
    showcaseHeadline: 'Turn Fragmented Processes Into Clear Self-Service Systems.',
    showcaseDescription:
      'Give customers, partners, and internal leads real-time visibility over requests, onboarding milestones, billing, and documentation from one workspace.',
    showcaseImage: '/src/assets/images/services/digital-solutions-showcase.svg',
    showcaseAlt: 'Layered glass enterprise dashboards and digital workflow illustration',
    capabilitiesHeadline: 'Digital Solutions Capabilities Across the Enterprise Stack',
    capabilitiesSubtitle:
      'Inspect how Callora modernizes legacy systems, digitizes manual processes, and launches intuitive client and business portals.',
    capabilities: [
      {
        id: 'digital-transformation',
        title: 'Digital Transformation',
        description:
          'Strategic workflow redesign that moves siloed manual processes onto unified, measurable digital infrastructure aligned with business goals.',
        features: [
          'End-to-end operational process mapping',
          'Unified workspace architecture',
          'Cross-department visibility & ownership',
          'Phased rollout minimizing disruption',
        ],
      },
      {
        id: 'customer-portals',
        title: 'Customer and Business Portals',
        description:
          'Branded, role-based portals where clients and partners track order or service progress, exchange files, and manage account workflows effortlessly.',
        features: [
          'Self-service client & partner dashboards',
          'Secure document exchange & approvals',
          'Live request & milestone tracking',
          'Clean mobile & desktop responsiveness',
        ],
      },
      {
        id: 'cloud-workflows',
        title: 'Cloud-Based Workflows',
        description:
          'Resilient, browser-accessible workflows built for distributed teams with real-time status synchronization and role-scoped permissions.',
        features: [
          'Real-time cloud collaboration',
          'Automated state transitions & alerts',
          'Granular role-based access control',
          'Reliable cloud availability',
        ],
      },
      {
        id: 'process-digitization',
        title: 'Business Process Digitization',
        description:
          'Convert paper forms, spreadsheet trackers, and ad-hoc email approvals into structured digital pipelines with clear audit trails.',
        features: [
          'Structured digital intake & validation',
          'Automated billing & onboarding flows',
          'Searchable operational knowledge bases',
          'Zero duplicate manual data entry',
        ],
      },
      {
        id: 'enterprise-integration',
        title: 'Enterprise System Integration',
        description:
          'Connect CRM, accounting, ticketing, scheduling, and analytics tools so every department operates from one accurate source of truth.',
        features: [
          'Unified API synchronization layers',
          'Automated record reconciliation',
          'Consistent data models across tools',
          'Reduced cross-team handoff friction',
        ],
      },
      {
        id: 'legacy-modernization',
        title: 'Legacy System Modernization',
        description:
          'Upgrade aging internal software and brittle databases incrementally—preserving essential business logic while introducing modern UI and cloud reliability.',
        features: [
          'Incremental strangler-pattern upgrades',
          'Modern TypeScript web interfaces',
          'Database cleanup & schema migration',
          'Improved maintainability & speed',
        ],
      },
    ],
    useCases: [
      {
        id: 'ds-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · PROCESS DIGITIZATION',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'workflow-engine',
        headline: 'Digitizing High-Volume Intake & Onboarding Workflows',
        challenge:
          'Teams relied on manual spreadsheets and email attachments to review incoming vendor records, causing delays and inconsistent tracking.',
        solution:
          'Callora designed a digitized intake workflow and real-time exception dashboard integrated directly with core ERP records.',
        benefits: [
          '71% reduction in manual back-office processing hours',
          '99.3% field-level extraction accuracy on structured audits',
          'Real-time status visibility for every incoming submission',
        ],
        image: '/src/assets/images/project_workflow_engine_1795775464160.jpg',
        imageAlt: 'Modular geometric nodes illustrating digitized enterprise workflows',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'ds-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · CLIENT SELF-SERVICE PORTAL',
        isVerifiedCaseStudy: false,
        headline: 'Unified Partner & Customer Self-Service Portal',
        challenge:
          'Clients must email account managers repeatedly for routine status updates, onboarding checklists, and invoice copies.',
        solution:
          'A clean Callora client portal centralizes real-time milestone visibility, document uploads, and automated status notifications in one workspace.',
        benefits: [
          'Fewer repetitive status-check emails for account teams',
          'Clearer, transparent onboarding experience for every customer',
          'Single source of truth synchronized with internal CRM records',
        ],
        image: '/src/assets/images/services/digital-solutions-hero.jpg',
        imageAlt: 'Translucent glass portal panes representing client self-service workspaces',
        ctaLabel: 'Plan Your Digital Portal',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'System Discovery',
        summary: 'Audit current spreadsheets, portals, and bottlenecks.',
        detail:
          'We map how information currently moves across teams, customers, and legacy systems to uncover high-impact digitization gains.',
        deliverable: 'Current-State Systems Map',
      },
      {
        number: '02',
        title: 'Experience Architecture',
        summary: 'Design intuitive portals and data schemas.',
        detail:
          'Our architects blueprint role permissions, portal user journeys, and clean API integration boundaries.',
        deliverable: 'UX & Integration Blueprint',
      },
      {
        number: '03',
        title: 'Modular Development',
        summary: 'Build portals, workflows, and connectors.',
        detail:
          'We build clean cloud-ready modules iteratively so stakeholders review real working interfaces early.',
        deliverable: 'Interactive Portal Modules',
      },
      {
        number: '04',
        title: 'Data Integration',
        summary: 'Bridge existing databases and third-party tools.',
        detail:
          'Legacy records and operational systems are connected cleanly with strict validation and migration safeguards.',
        deliverable: 'Verified Integration Layer',
      },
      {
        number: '05',
        title: 'Team Rollout',
        summary: 'Launch with clear onboarding playbooks.',
        detail:
          'Teams and pilot customers transition smoothly into the new digital workspace without disrupting live operations.',
        deliverable: 'Production Workspace Launch',
      },
      {
        number: '06',
        title: 'Iterative Evolution',
        summary: 'Expand modules as operational needs grow.',
        detail:
          'Post-launch usage insights guide ongoing feature refinements, performance tuning, and new workflow additions.',
        deliverable: 'Continuous Platform Care',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'Portals and workflows are designed around measurable operational clarity rather than bloated feature checklists.',
      },
      {
        title: 'Flexible Engagement Models',
        description:
          'Deliver full turnkey digital solutions or pair our architects alongside your internal staff through Staff Augmentation.',
      },
      {
        title: 'Scalable Technology',
        description:
          'API-first cloud foundations ensure your customer and business portals expand smoothly without costly rewrites.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Regular milestone demos, clean documentation, and visible backlog progress keep every stakeholder aligned.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Post-launch maintenance, monitoring, and user support help keep adoption high across internal and external users.',
      },
      {
        title: 'Customized Implementation',
        description:
          'Every portal mirrors your exact approval chains, branding, and operational data requirements.',
      },
    ],
    whyVisualImage: '/src/assets/images/project_growth_analytics_1795775465658.jpg',
    whyVisualAlt: 'Sculpted blue optical glass pillars representing enterprise platform stability',
    whyVisualBadge: 'Connected Enterprise Core',
    whyVisualSummary:
      'Designed to unify fragmented workflows into calm, transparent workspaces teams genuinely enjoy using.',
    faqs: [
      {
        question: 'How is Digital Solutions different from Tech & Development?',
        answer:
          'Digital Solutions focuses on business workflow transformation—replacing spreadsheets, digitizing manual processes, and building connected client or partner portals—while Tech & Development focuses on deep custom software, SaaS engineering, APIs, and interactive web applications.',
      },
      {
        question: 'Can Callora modernize a legacy system without shutting down daily operations?',
        answer:
          'Yes. We use incremental modernization approaches that wrap legacy databases with clean APIs and launch new portal interfaces module by module so teams keep operating uninterrupted.',
      },
      {
        question: 'Can you integrate a new client portal with our existing CRM and billing tools?',
        answer:
          'Yes. Enterprise system integration is central to our approach, synchronizing customer status, documents, and billing triggers with your current software stack.',
      },
      {
        question: 'Do you build portals that work smoothly on both mobile and desktop?',
        answer:
          'Yes. Every portal and internal operational workspace is engineered with responsive layouts, accessible contrast, and keyboard navigation across desktop, tablet, and mobile devices.',
      },
      {
        question: 'What types of organizations benefit most from business process digitization?',
        answer:
          'Any growing organization relying heavily on shared spreadsheets, manual email approvals, or disconnected vendor tools benefits significantly from centralized cloud workflows.',
      },
      {
        question: 'Can we combine Digital Solutions with AI & Automation?',
        answer:
          'Yes. Digital portals frequently serve as the front door for AI document parsing, automated intake routing, and executive telemetry dashboards.',
      },
    ],
    relatedSlugs: ['ai-automation', 'tech-development', 'staff-augmentation'],
    relatedProjectIds: ['workflow-engine', 'growth-analytics'],
  },

  'hiring-solutions': {
    slug: 'hiring-solutions',
    seoTitle: 'Hiring Solutions — Technical & Non-Technical Recruitment | Callora',
    seoDescription:
      'Build lasting teams with Callora Hiring Solutions: technical and non-technical recruitment, talent sourcing, candidate screening, dedicated recruitment support, and interview coordination.',
    categoryLabel: 'HIRING SOLUTIONS',
    heroHeadline: 'Connecting the Right Talent with the Right Opportunities.',
    heroSubtitle:
      'Structured technical and non-technical recruitment that handles sourcing, competency screening, and interview coordination to build lasting, high-performing teams.',
    heroImage: '/src/assets/images/project_talent_platform_1795775465703.jpg',
    heroAlt: 'Interconnected frosted-glass talent evaluation panes in a bright architectural studio',
    introOverview:
      'Callora Hiring Solutions manages end-to-end talent acquisition so your leadership team spends time with thoroughly vetted, role-aligned candidates rather than sifting through hundreds of unscreened resumes.',
    introChallenge:
      'Internal HR and engineering managers often lose weeks screening mismatched applicants, coordinating interview loops, and rebuilding stalled hiring pipelines.',
    introApproach:
      'We establish role-calibrated screening scorecards, proactive sourcing pipelines, and coordinated interview workflows tailored to permanent and long-term hiring goals.',
    introVisualImage: '/src/assets/images/services/staff-augmentation-hero.jpg',
    introVisualAlt: 'Talent specialists and leadership reviewing role profiles in a modern studio',
    introVisualCaption: 'Structured Talent Acquisition & Vetting',
    showcaseEyebrow: 'PRECISION RECRUITMENT PIPELINES',
    showcaseHeadline: 'From Broad Applicant Noise to High-Signal Candidate Shortlists.',
    showcaseDescription:
      'Every candidate pipeline combines domain-calibrated technical or operational screening with responsive scheduling and transparent feedback loops.',
    showcaseImage: '/src/assets/images/services/hiring-solutions-showcase.svg',
    showcaseAlt: 'Talent matching network and candidate profile nodes illustration',
    capabilitiesHeadline: 'Hiring Solutions Built for Clarity and Candidate Quality',
    capabilitiesSubtitle:
      'Explore each stage of Callora’s recruitment engine across technical and non-technical hiring tracks.',
    capabilities: [
      {
        id: 'technical-recruitment',
        title: 'Technical Recruitment',
        description:
          'Targeted hiring pipelines for software engineers, product builders, QA engineers, cloud architects, and data specialists aligned to your stack.',
        features: [
          'Stack-calibrated role scorecards',
          'Practical technical capability screening',
          'Frontend, backend, QA & cloud roles',
          'Alignment with engineering culture',
        ],
      },
      {
        id: 'non-technical-recruitment',
        title: 'Non-Technical Recruitment',
        description:
          'Structured recruitment for operations managers, customer support specialists, coordinators, sales support, and business administration roles.',
        features: [
          'Operations, support & coordination hiring',
          'Communication & domain fluency checks',
          'Team-fit & process discipline screening',
          'Scalable multi-role hiring support',
        ],
      },
      {
        id: 'talent-sourcing',
        title: 'Talent Sourcing',
        description:
          'Proactive candidate discovery across curated networks and regional hubs to surface qualified professionals beyond passive job board applicants.',
        features: [
          'Active & passive talent outreach',
          'Market & role-availability mapping',
          'Consistent pipeline replenishment',
          'Role-specific candidate briefs',
        ],
      },
      {
        id: 'candidate-screening',
        title: 'Candidate Screening',
        description:
          'Multi-step evaluation covering domain skills, practical problem solving, communication clarity, and compensation/availability alignment before your interview.',
        features: [
          'Structured competency interviews',
          'Portfolio, code, or case evaluation',
          'Availability & location alignment',
          'Clear written evaluation summaries',
        ],
      },
      {
        id: 'dedicated-recruitment',
        title: 'Dedicated Recruitment Support',
        description:
          'Embedded recruitment coordination acting as an extension of your talent function during team expansions or new hub launches.',
        features: [
          'Dedicated recruiter point of contact',
          'Weekly pipeline & funnel visibility',
          'Consistent employer brand representation',
          'Adaptable priority shifting across roles',
        ],
      },
      {
        id: 'interview-coordination',
        title: 'Interview Coordination',
        description:
          'End-to-end scheduling, candidate preparation, panel feedback collection, and offer-stage communication so strong candidates stay engaged.',
        features: [
          'Multi-panel calendar orchestration',
          'Timely candidate status updates',
          'Structured interviewer scorecards',
          'Smooth offer & joining follow-through',
        ],
      },
    ],
    useCases: [
      {
        id: 'hs-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · TALENT PORTAL',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'talent-platform',
        headline: 'Global Workforce & Onboarding Portal Streamlining Hiring Workflows',
        challenge:
          'Distributed hiring managers lacked a unified workspace to inspect vetted candidate scorecards, schedule technical interviews, and track onboarding milestones.',
        solution:
          'Callora built a role-aware hiring workspace uniting structured competency rubrics, automated scheduling, and standardized evaluation tracking.',
        benefits: [
          'Shortlist-to-offer cycle compressed from 26 days to 9 days',
          '94% hiring manager adoption across international teams',
          'Standardized competency scoring across 14 operational roles',
        ],
        image: '/src/assets/images/project_talent_platform_1795775465703.jpg',
        imageAlt: 'Floating glass talent assessment workspace in bright architectural studio',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'hs-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · MULTI-ROLE EXPANSION',
        isVerifiedCaseStudy: false,
        headline: 'Structured Recruitment for Growing Operations & Engineering Teams',
        challenge:
          'A scaling business opening a new regional hub needs to hire multiple technical and customer operations roles simultaneously without overwhelming internal founders.',
        solution:
          'Callora establishes standardized screening rubrics, manages candidate sourcing and first-round evaluations, and coordinates final interviews cleanly with company leaders.',
        benefits: [
          'Internal managers interview only thoroughly screened finalists',
          'Consistent candidate experience reflecting your brand standards',
          'Unified pipeline tracking across both technical and operational openings',
        ],
        image: '/src/assets/images/project_omnichannel_hub_1795775465762.jpg',
        imageAlt: 'Collaborative operations and hiring leadership team in modern studio',
        ctaLabel: 'Discuss Hiring Support',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Role Calibration',
        summary: 'Align on skills, seniority, and evaluation criteria.',
        detail:
          'We partner with hiring managers to build practical role scorecards covering technical depth, soft skills, and team context.',
        deliverable: 'Role Calibration Scorecard',
      },
      {
        number: '02',
        title: 'Targeted Sourcing',
        summary: 'Reach active and passive domain talent.',
        detail:
          'Dedicated sourcers identify aligned candidates across vetted talent networks and targeted regional pipelines.',
        deliverable: 'Qualified Applicant Pipeline',
      },
      {
        number: '03',
        title: 'Structured Screening',
        summary: 'Assess technical, operational, and communication fit.',
        detail:
          'Candidates complete standardized domain evaluations and alignment interviews before advancing to your panel.',
        deliverable: 'Evaluated Candidate Shortlist',
      },
      {
        number: '04',
        title: 'Interview Coordination',
        summary: 'Seamless scheduling and scorecard collection.',
        detail:
          'We manage interviewer availability, candidate prep, and post-interview feedback loops without administrative bottlenecks.',
        deliverable: 'Coordinated Final Panels',
      },
      {
        number: '05',
        title: 'Selection & Offer',
        summary: 'Support decision clarity and offer acceptance.',
        detail:
          'Callora facilitates clear alignment around role expectations, compensation communication, and start-date readiness.',
        deliverable: 'Accepted Offer & Timeline',
      },
      {
        number: '06',
        title: 'Joining Readiness',
        summary: 'Follow through smoothly to day one.',
        detail:
          'Regular pre-joining touchpoints help keep hired candidates engaged and prepared for smooth onboarding.',
        deliverable: 'Day-One Onboarding Handoff',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'Screening criteria reflect the real daily work of your team rather than keyword-matched resume scanning.',
      },
      {
        title: 'Flexible Engagement Models',
        description:
          'Combine permanent recruitment through Hiring Solutions with flexible team extension via Staff Augmentation whenever needed.',
      },
      {
        title: 'Structured Evaluation Discipline',
        description:
          'Standardized scorecards improve fairness, comparability, and decision confidence across every hiring panel.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Clear funnel visibility so hiring managers always know pipeline status, feedback bottlenecks, and next actions.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Responsive coordinators manage scheduling and candidate communication so top candidates never fall through the cracks.',
      },
      {
        title: 'Customized Implementation',
        description:
          'Hiring workflows adapt to your existing ATS, interview stages, and company culture.',
      },
    ],
    whyVisualImage: '/src/assets/images/services/staff-augmentation-hero.jpg',
    whyVisualAlt: 'Leadership and recruitment specialists collaborating in glass studio',
    whyVisualBadge: 'Calibrated Talent Acquisition',
    whyVisualSummary:
      'Built to save leadership hours while giving candidates a respectful, structured hiring experience.',
    faqs: [
      {
        question: 'When should we choose Hiring Solutions versus Staff Augmentation?',
        answer:
          'Choose Hiring Solutions when your goal is recruitment and talent acquisition for permanent or direct-hire roles. Choose Staff Augmentation when you want to extend your existing teams quickly with flexible contract, project, or dedicated resources without traditional full-time hiring overhead.',
      },
      {
        question: 'Does Callora support both technical and non-technical hiring?',
        answer:
          'Yes. We run dedicated hiring tracks for software, product, QA, and cloud engineering roles alongside non-technical tracks for operations, support, coordination, and business functions.',
      },
      {
        question: 'How does Callora screen candidates before sending shortlists?',
        answer:
          'Candidates are evaluated against your role calibration scorecard—assessing domain knowledge, practical experience, communication clarity, and availability before reaching your hiring managers.',
      },
      {
        question: 'Can Callora handle interview scheduling and candidate follow-ups?',
        answer:
          'Yes. Interview coordination is built into the service, covering calendar scheduling, candidate reminders, and structured feedback collection across your interviewers.',
      },
      {
        question: 'Do our internal managers make the final hiring decision?',
        answer:
          'Always. Callora handles sourcing, screening, and coordination, while your leadership retains complete authority over final candidate selection and offers.',
      },
      {
        question: 'Can we start with Hiring Solutions for a single critical role?',
        answer:
          'Yes. Whether you need targeted support for one specialized position or dedicated recruitment capacity across multiple openings, our engagement scales to fit your hiring plan.',
      },
    ],
    relatedSlugs: ['staff-augmentation', 'bpo-customer-operations', 'tech-development'],
    relatedProjectIds: ['talent-platform'],
  },

  'tech-development': {
    slug: 'tech-development',
    seoTitle: 'Tech & Development — Web, Mobile, SaaS & 3D Software | Callora',
    seoDescription:
      'Engineer resilient software with Callora Tech & Development: full-stack web, mobile apps, SaaS products, custom software, backend APIs, interactive 3D web experiences, and maintenance.',
    categoryLabel: 'TECH & DEVELOPMENT',
    heroHeadline: 'Engineering Technology for Tomorrow.',
    heroSubtitle:
      'Full-stack web applications, mobile platforms, scalable SaaS products, resilient backend APIs, and interactive 3D web experiences crafted with modern engineering discipline.',
    heroImage: '/src/assets/images/project_workflow_engine_1795775464160.jpg',
    heroAlt: 'Precision cobalt and cyan geometric software architecture nodes',
    introOverview:
      'Callora Tech & Development architects and ships clean, maintainable software products—from fast TypeScript web platforms and APIs to interactive 3D product experiences.',
    introChallenge:
      'Growing companies frequently wrestle with brittle prototypes, slow page loads, unscalable APIs, and frontend codebases that become expensive to evolve.',
    introApproach:
      'Our engineers build modular architectures backed by strict TypeScript typing, automated test coverage, responsive design craft, and clean cloud deployment discipline.',
    introVisualImage: '/src/assets/images/services/digital-solutions-hero.jpg',
    introVisualAlt: 'Translucent software interface layers floating in sunlit architectural studio',
    introVisualCaption: 'Modular Full-Stack & Interactive 3D Engineering',
    showcaseEyebrow: 'PRODUCTION SOFTWARE ARCHITECTURE',
    showcaseHeadline: 'Clean Codebases Engineered for Speed, Clarity, and Longevity.',
    showcaseDescription:
      'Every interface, microservice, and interactive 3D canvas is built to remain fast, accessible, and easy for engineering teams to extend over time.',
    showcaseImage: '/src/assets/images/services/tech-development-showcase.svg',
    showcaseAlt: 'Layered software architecture panels and API connections illustration',
    capabilitiesHeadline: 'Full-Lifecycle Software Engineering Capabilities',
    capabilitiesSubtitle:
      'Explore each layer of Callora’s software engineering stack—from backend APIs and SaaS platforms to interactive WebGL interfaces.',
    capabilities: [
      {
        id: 'fullstack-web',
        title: 'Full-Stack Web Development',
        description:
          'Responsive, SEO-friendly TypeScript and React web platforms engineered for fast load performance, clean accessibility, and intuitive UX.',
        features: [
          'Modern React & TypeScript frontends',
          'Server-rendered & SPA architectures',
          'Accessible responsive UI systems',
          'Clean state & API integration',
        ],
      },
      {
        id: 'mobile-app-dev',
        title: 'Mobile Application Development',
        description:
          'Cross-platform and mobile-first applications designed for smooth touch interactions, offline resilience, and seamless API synchronization.',
        features: [
          'Cross-platform iOS & Android delivery',
          'Responsive mobile-first UX patterns',
          'Secure auth & push notification flows',
          'Real-time backend API sync',
        ],
      },
      {
        id: 'saas-product-dev',
        title: 'SaaS Product Development',
        description:
          'Multi-tenant SaaS architectures with role-based permissions, subscription workflows, analytics views, and clean onboarding journeys.',
        features: [
          'Multi-tenant data isolation',
          'Role-based access & team workspaces',
          'Billing & plan management hooks',
          'Iterative MVP-to-enterprise scaling',
        ],
      },
      {
        id: 'custom-software',
        title: 'Custom Software Solutions',
        description:
          'Bespoke internal platforms, scheduling engines, and operational tools crafted around unique business workflows where off-the-shelf tools fall short.',
        features: [
          'Domain-tailored business logic',
          'Custom workflow & reporting modules',
          'Clean modular codebase ownership',
          'Automated validation & test suites',
        ],
      },
      {
        id: 'backend-api',
        title: 'Backend and API Development',
        description:
          'Resilient Node/TypeScript services, REST and WebSocket endpoints, database schemas, and third-party integrations built for predictable throughput.',
        features: [
          'Clean REST & real-time WebSocket APIs',
          'Strict input validation & rate limiting',
          'Relational & document data modeling',
          'Structured logging & error handling',
        ],
      },
      {
        id: 'interactive-3d-web',
        title: 'Interactive 3D Web Experiences',
        description:
          'Custom Three.js and React Three Fiber 3D product showcases, architectural worlds, and interactive telemetry visualizations with lightweight fallbacks.',
        features: [
          'Custom WebGL & Three.js scenes',
          'Scroll-driven camera choreography',
          'Reduced-motion & low-GPU fallbacks',
          'Smooth 60fps performance discipline',
        ],
      },
      {
        id: 'maintenance-support',
        title: 'Maintenance and Technical Support',
        description:
          'Ongoing dependency updates, bug resolution, performance profiling, security patches, and iterative feature enhancements after launch.',
        features: [
          'Proactive dependency & security updates',
          'Performance & Core Web Vitals tuning',
          'Regression verification & bug fixes',
          'Smooth feature iteration retainers',
        ],
      },
    ],
    useCases: [
      {
        id: 'td-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · WEB PLATFORM',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'talent-platform',
        headline: 'Custom TypeScript Platform for Evaluation & Onboarding Workflows',
        challenge:
          'Distributed teams needed a unified, fast web platform to inspect structured candidate scorecards, schedule technical interviews, and track onboarding.',
        solution:
          'Callora engineered a modular TypeScript and React portal with role-aware views, scheduling workflows, and standardized rubric checklists.',
        benefits: [
          'Shortlist-to-offer cycle compressed from 26 days to 9 days',
          '94% hiring manager adoption across international teams',
          'Standardized competency scoring across 14 operational roles',
        ],
        image: '/src/assets/images/project_talent_platform_1795775465703.jpg',
        imageAlt: 'Floating glass UI workspace showcasing custom web platform engineering',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'td-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · INTERACTIVE 3D WEB & SAAS',
        isVerifiedCaseStudy: false,
        headline: 'Interactive 3D Product Showcase & Connected Cloud Dashboard',
        challenge:
          'Complex technical products are difficult to explain through static brochures, while enterprise buyers expect live, responsive software quality.',
        solution:
          'Callora combines a fast full-stack TypeScript web platform with interactive Three.js product storytelling and accessible fallback modes across every device.',
        benefits: [
          'Distinctive, memorable digital brand presence without sacrificing readability',
          'Clean modular architecture supporting rapid ongoing product releases',
          'Smooth performance across desktop, tablet, and mobile browsers',
        ],
        image: '/src/assets/images/services/ai-automation-hero.jpg',
        imageAlt: 'Translucent optical glass 3D sculptural component in bright studio',
        ctaLabel: 'Start Your Software Build',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Architecture Spec',
        summary: 'Define data models, stack, and milestones.',
        detail:
          'We translate product goals into clean technical specifications, API contracts, and responsive UI component plans.',
        deliverable: 'Technical Architecture Spec',
      },
      {
        number: '02',
        title: 'UX & Prototyping',
        summary: 'Validate user flows and visual clarity.',
        detail:
          'Interactive prototypes establish crisp typography, responsive layouts, and motion behavior before full buildout.',
        deliverable: 'Approved Interface System',
      },
      {
        number: '03',
        title: 'Iterative Sprints',
        summary: 'Develop frontend, APIs, and 3D modules.',
        detail:
          'Engineers build clean, tested modules in transparent weekly increments with live staging previews.',
        deliverable: 'Working Staging Builds',
      },
      {
        number: '04',
        title: 'Quality Verification',
        summary: 'Automated checks and cross-device QA.',
        detail:
          'Every release undergoes TypeScript verification, unit/integration testing, accessibility checks, and mobile viewport audits.',
        deliverable: 'QA & Accessibility Sign-Off',
      },
      {
        number: '05',
        title: 'Production Launch',
        summary: 'Deploy cleanly with observability hooks.',
        detail:
          'We coordinate build optimization, SEO setup, and clean production release with zero-downtime deployment discipline.',
        deliverable: 'Live Production Application',
      },
      {
        number: '06',
        title: 'Ongoing Care',
        summary: 'Support, optimize, and iterate post-launch.',
        detail:
          'Continuous maintenance, security hygiene, and feature enhancements keep your software fast and dependable.',
        deliverable: 'Sustained Platform Reliability',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'Engineering choices align directly with product usability, maintainability, and commercial goals.',
      },
      {
        title: 'Flexible Engagement Models',
        description:
          'Work with a dedicated Callora delivery squad or blend engineers straight into your team via Staff Augmentation.',
      },
      {
        title: 'Scalable Technology',
        description:
          'Clean TypeScript modules, well-structured APIs, and decoupled storage make future scaling straightforward.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Clean git history, live staging links, and direct technical visibility throughout every sprint.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Reliable post-launch maintenance ensures your platform stays updated, responsive, and well-supported.',
      },
      {
        title: 'Customized Implementation',
        description:
          'No rigid cookie-cutter templates—interfaces, APIs, and 3D elements are tailored to your brand and domain.',
      },
    ],
    whyVisualImage: '/src/assets/images/services/digital-solutions-hero.jpg',
    whyVisualAlt: 'Layered frosted glass UI panes illustrating clean frontend architecture',
    whyVisualBadge: 'Full-Stack Engineering',
    whyVisualSummary:
      'Built with strict code quality, accessible UX, and responsive performance across every screen size.',
    faqs: [
      {
        question: 'What technology stack does Callora primarily use for web applications?',
        answer:
          'We specialize in modern TypeScript, React, Node.js/Express, Tailwind CSS, GSAP, Framer Motion, and Three.js / React Three Fiber for interactive 3D web experiences.',
      },
      {
        question: 'Can Callora build both the frontend interface and backend APIs?',
        answer:
          'Yes. Our full-stack engineers deliver cohesive user interfaces alongside resilient REST/WebSocket backends, input validation, database persistence, and third-party API integrations.',
      },
      {
        question: 'Will interactive 3D features slow down mobile devices?',
        answer:
          'No. We optimize 3D geometries, lazy-load WebGL modules below the fold, detect software rendering or reduced-motion preferences, and provide clean lightweight fallbacks where needed.',
      },
      {
        question: 'Do we receive full ownership of the custom code built for us?',
        answer:
          'Yes. Custom software developed for your engagement is cleanly structured, documented, and delivered for your organization’s ownership.',
      },
      {
        question: 'Can Callora maintain and extend an existing application?',
        answer:
          'Yes. We inspect existing codebases, fix bugs, improve performance or UI responsiveness, and ship new capabilities within your current architecture.',
      },
      {
        question: 'Can we add Callora engineers directly to our internal repo?',
        answer:
          'Yes—either through our Tech & Development delivery engagements or by embedding engineers directly into your sprints via Callora Staff Augmentation.',
      },
    ],
    relatedSlugs: ['staff-augmentation', 'digital-solutions', 'ai-automation'],
    relatedProjectIds: ['talent-platform', 'workflow-engine'],
  },

  'digital-marketing': {
    slug: 'digital-marketing',
    seoTitle: 'Digital Marketing — SEO, Paid Media & Growth Analytics | Callora',
    seoDescription:
      'Drive measurable pipeline with Callora Digital Marketing: SEO, social media marketing, paid advertising, content marketing, lead generation, CRO, and performance analytics.',
    categoryLabel: 'DIGITAL MARKETING',
    heroHeadline: 'Turn Digital Visibility into Business Growth.',
    heroSubtitle:
      'Align technical SEO, targeted acquisition campaigns, conversion architecture, and closed-loop analytics directly to qualified business pipeline.',
    heroImage: '/src/assets/images/project_growth_analytics_1795775465658.jpg',
    heroAlt: 'Sculpted blue optical glass growth pillars surrounded by brushed metal orbital rings',
    introOverview:
      'Callora Digital Marketing connects search visibility, targeted campaigns, high-clarity landing experiences, and attribution reporting so marketing contributes measurable pipeline rather than vanity clicks.',
    introChallenge:
      'Many businesses spend steadily on ads and content without clear attribution, consistent lead quality, or landing pages built to convert high-intent visitors.',
    introApproach:
      'We pair structured acquisition channels with conversion optimization and clean analytics telemetry so every campaign feeds qualified demand cleanly to your sales team.',
    introVisualImage: '/src/assets/images/services/digital-solutions-hero.jpg',
    introVisualAlt: 'Frosted glass growth and conversion analytics panes in bright studio',
    introVisualCaption: 'Demand Capture & Conversion Architecture',
    showcaseEyebrow: 'MEASURABLE GROWTH TELEMETRY',
    showcaseHeadline: 'Connect Acquisition Spend Directly to Qualified Pipeline.',
    showcaseDescription:
      'Unite technical SEO, paid campaigns, content clarity, and conversion testing inside one coherent revenue growth engine.',
    showcaseImage: '/src/assets/images/services/digital-marketing-showcase.svg',
    showcaseAlt: 'Rising luminous blue growth analytics bars and upward curve illustration',
    capabilitiesHeadline: 'Digital Marketing Capabilities Engineered for Pipeline Impact',
    capabilitiesSubtitle:
      'Inspect every growth lever Callora coordinates to attract, convert, and measure high-intent business demand.',
    capabilities: [
      {
        id: 'seo',
        title: 'Search Engine Optimization',
        description:
          'Technical site hygiene, structured metadata, schema markup, and intent-aligned service and landing pages built for sustainable organic discovery.',
        features: [
          'Technical SEO & site structure audits',
          'Service & intent keyword architecture',
          'Structured JSON-LD & metadata optimization',
          'Core Web Vitals & crawlability improvements',
        ],
      },
      {
        id: 'social-media',
        title: 'Social Media Marketing',
        description:
          'Consistent brand positioning, executive thought leadership, and audience engagement calendars tailored to B2B and modern service buyers.',
        features: [
          'Channel-specific content calendars',
          'Brand voice & visual consistency',
          'Organic reach & community engagement',
          'Campaign coordination across platforms',
        ],
      },
      {
        id: 'paid-advertising',
        title: 'Paid Advertising',
        description:
          'Targeted search and social ad campaigns structured around high-intent keywords, disciplined audience segmentation, and clear budget tracking.',
        features: [
          'Search & social paid campaign management',
          'High-intent audience & keyword targeting',
          'Ad copy & creative iteration',
          'Transparent spend & lead tracking',
        ],
      },
      {
        id: 'content-marketing',
        title: 'Content Marketing',
        description:
          'Clear, credible service pages, solution briefs, and educational resources that answer real buyer questions without fluff.',
        features: [
          'Conversion-focused service storytelling',
          'Educational guides & solution briefs',
          'Accurate, verifiable brand messaging',
          'Search-aligned editorial structure',
        ],
      },
      {
        id: 'lead-generation',
        title: 'Lead Generation',
        description:
          'Cohesive inquiry capture flows—linking campaigns to clean forms, WhatsApp engagement, and consultation scheduling.',
        features: [
          'Multi-channel inquiry capture flows',
          'WhatsApp & appointment funnel handoffs',
          'CRM-ready lead context collection',
          'Qualification aligned with sales criteria',
        ],
      },
      {
        id: 'conversion-optimization',
        title: 'Conversion Optimization',
        description:
          'Iterative refinement of headlines, page hierarchy, form friction, and CTA clarity so existing traffic converts at higher rates.',
        features: [
          'Landing page UX & messaging refinement',
          'Form & CTA friction reduction',
          'Mobile & desktop funnel optimization',
          'Clear value-proposition hierarchy',
        ],
      },
      {
        id: 'performance-analytics',
        title: 'Performance Analytics',
        description:
          'Transparent reporting dashboards connecting organic rankings, paid acquisition, landing conversions, and consultation bookings.',
        features: [
          'Multi-channel attribution visibility',
          'Conversion & funnel drop-off tracking',
          'Actionable monthly growth insights',
          'Alignment with operational capacity',
        ],
      },
    ],
    useCases: [
      {
        id: 'dm-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · GROWTH TELEMETRY',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'growth-analytics',
        headline: 'Executive Growth & Operations Telemetry Suite',
        challenge:
          'Marketing acquisition surged ahead of operations capacity, creating lead leakage and disconnected reporting between growth and delivery teams.',
        solution:
          'Callora aligned paid and organic demand pipelines with real-time operational capacity models and unified executive telemetry.',
        benefits: [
          '+138% qualified enterprise pipeline over two quarters',
          '31% improvement in lead-to-consultation conversion rate',
          'Single live executive view uniting acquisition and SLA load',
        ],
        image: '/src/assets/images/project_growth_analytics_1795775465658.jpg',
        imageAlt: 'Optical glass growth pillars illustrating unified marketing and operational telemetry',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'dm-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · B2B LEAD ARCHITECTURE',
        isVerifiedCaseStudy: false,
        headline: 'End-to-End Search, Landing Page, and WhatsApp Lead Funnel',
        challenge:
          'A B2B technology services firm attracts website visitors but loses prospects to generic contact pages with high drop-off.',
        solution:
          'Callora restructures service landing pages for high-intent search queries, sharpens conversion CTAs, and routes qualified inquiries smoothly to consultation booking or WhatsApp.',
        benefits: [
          'Clearer buyer journey from search impression to qualified inquiry',
          'Better alignment between ad messaging and landing page content',
          'Transparent analytics linking campaigns directly to booked consultations',
        ],
        image: '/src/assets/images/project_talent_platform_1795775465703.jpg',
        imageAlt: 'Connected glass analytics interfaces in bright modern studio',
        ctaLabel: 'Build Your Growth Engine',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Growth Audit',
        summary: 'Inspect rankings, funnels, and attribution gaps.',
        detail:
          'We evaluate current traffic sources, landing page conversion paths, SEO foundations, and lead handling workflows.',
        deliverable: 'Channel & Funnel Audit',
      },
      {
        number: '02',
        title: 'Channel Strategy',
        summary: 'Prioritize SEO, paid, and content levers.',
        detail:
          'We structure a practical acquisition roadmap matching your ideal customer profile, geography, and budget.',
        deliverable: 'Demand Strategy Plan',
      },
      {
        number: '03',
        title: 'Landing & Funnel Setup',
        summary: 'Optimize service pages, forms, and tracking.',
        detail:
          'High-clarity landing experiences and clean conversion telemetry go in place before scaling campaign spend.',
        deliverable: 'Conversion-Ready Pages',
      },
      {
        number: '04',
        title: 'Campaign Launch',
        summary: 'Activate search, social, and content execution.',
        detail:
          'SEO improvements, content publishing, and targeted paid campaigns launch with clean UTM and event tracking.',
        deliverable: 'Live Demand Campaigns',
      },
      {
        number: '05',
        title: 'CRO & Refinement',
        summary: 'Test messaging and reduce funnel friction.',
        detail:
          'Ongoing review of search intent, ad engagement, and page drop-offs informs crisp copy and UX refinements.',
        deliverable: 'Conversion Optimization Cycles',
      },
      {
        number: '06',
        title: 'Telemetry Reporting',
        summary: 'Report transparent pipeline and ROI signals.',
        detail:
          'Clear reporting focuses on qualified inquiries, consultation bookings, and pipeline contribution.',
        deliverable: 'Transparent Growth Reports',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'Every campaign optimizes for qualified inquiries and business fit rather than hollow impression counts.',
      },
      {
        title: 'Flexible Engagement Models',
        description:
          'Scale marketing execution across SEO, paid acquisition, and CRO smoothly as growth priorities evolve.',
      },
      {
        title: 'Technical + Creative Integration',
        description:
          'Because Callora also builds high-speed web platforms, SEO, Core Web Vitals, and CRO happen seamlessly without agency handoff delays.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Straightforward reporting on what is working, what is being adjusted, and where pipeline is generated.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Consistent collaboration between growth specialists and your internal sales or leadership leads.',
      },
      {
        title: 'Customized Implementation',
        description:
          'Channel mix and messaging are shaped specifically around your market, buyer cycle, and regional focus.',
      },
    ],
    whyVisualImage: '/src/assets/images/services/digital-marketing-showcase.svg',
    whyVisualAlt: 'Rising crystal growth telemetry bars illustrating measurable pipeline performance',
    whyVisualBadge: 'Pipeline-Aligned Growth',
    whyVisualSummary:
      'Connecting organic search, paid media, and conversion architecture directly to measurable business inquiries.',
    faqs: [
      {
        question: 'Does Callora handle both technical SEO and paid advertising?',
        answer:
          'Yes. We align technical on-page SEO, structured schema, and content clarity with targeted paid search and social campaigns so organic and paid channels reinforce one another.',
      },
      {
        question: 'How does Callora connect marketing campaigns to lead conversion?',
        answer:
          'We pair acquisition campaigns with conversion-optimized landing pages, clear consultation booking flows, and direct WhatsApp inquiry options backed by clean event tracking.',
      },
      {
        question: 'Can Callora improve our existing website’s conversion rate without a full rebuild?',
        answer:
          'Yes. Through Conversion Optimization, we refine page structure, headline clarity, CTA placement, and form flows directly within your existing site architecture.',
      },
      {
        question: 'What metrics does Callora emphasize in marketing reports?',
        answer:
          'We focus on qualified inquiries, conversion rates, search intent visibility, campaign efficiency, and pipeline contribution rather than vanity metrics alone.',
      },
      {
        question: 'Can marketing leads be routed directly into our CRM or WhatsApp workflow?',
        answer:
          'Yes. We connect inquiry forms, AI chat qualification, and WhatsApp deep links cleanly with your team’s response channels.',
      },
      {
        question: 'Can Digital Marketing work alongside Callora Tech & Development?',
        answer:
          'Yes—combining both ensures fast technical implementation of landing pages, structured SEO metadata, and analytics instrumentation.',
      },
    ],
    relatedSlugs: ['digital-solutions', 'tech-development', 'ai-automation'],
    relatedProjectIds: ['growth-analytics'],
  },

  'bpo-customer-operations': {
    slug: 'bpo-customer-operations',
    seoTitle: 'BPO & Customer Operations — Omnichannel Support & Back-Office | Callora',
    seoDescription:
      'Deliver consistent service with Callora BPO & Customer Operations: voice and non-voice support, customer service operations, email and chat desks, back-office processing, and technical support.',
    categoryLabel: 'BPO & CUSTOMER OPERATIONS',
    heroHeadline: 'Smarter Operations. Exceptional Customer Experiences.',
    heroSubtitle:
      'Dedicated voice, chat, email, and back-office operations teams united by structured quality governance and seamless multichannel customer support.',
    heroImage: '/src/assets/images/project_omnichannel_hub_1795775465762.jpg',
    heroAlt: 'Bright modern Callora omnichannel customer operations hub with support specialists',
    introOverview:
      'Callora BPO & Customer Operations builds and manages dedicated customer service and back-office teams that protect customer trust across every channel.',
    introChallenge:
      'Fragmented support queues, inconsistent response quality, and rising back-office ticket backlogs strain internal teams and erode customer confidence.',
    introApproach:
      'We combine trained human specialists with structured QA playbooks, omnichannel routing, and optional AI-assisted triage so customers receive timely, informed assistance.',
    introVisualImage: '/src/assets/images/services/staff-augmentation-hero.jpg',
    introVisualAlt: 'Trained operations specialists collaborating at dual-monitor workstations',
    introVisualCaption: 'Omnichannel Service & Back-Office Governance',
    showcaseEyebrow: 'MULTICHANNEL SERVICE EXCELLENCE',
    showcaseHeadline: 'Human Empathy Backed by Structured Operational Clarity.',
    showcaseDescription:
      'Unite voice, email, live chat, technical escalation, and back-office data workflows under consistent quality assurance and SLA discipline.',
    showcaseImage: '/src/assets/images/services/bpo-customer-operations-showcase.svg',
    showcaseAlt: 'Omnichannel global communication rings and connected support nodes illustration',
    capabilitiesHeadline: 'BPO & Customer Operations Capabilities',
    capabilitiesSubtitle:
      'Explore how Callora structures front-line customer care, technical escalation, and back-office operational reliability.',
    capabilities: [
      {
        id: 'voice-non-voice',
        title: 'Voice and Non-Voice Support',
        description:
          'Balanced inbound/outbound voice handling alongside dedicated non-voice digital queues tailored to your customer communication preferences.',
        features: [
          'Inbound & outbound customer voice desks',
          'Structured call scripts & tone coaching',
          'Non-voice digital queue resolution',
          'Bilingual & regional language coverage',
        ],
      },
      {
        id: 'customer-service-ops',
        title: 'Customer Service Operations',
        description:
          'Dedicated customer care teams operating inside your CRM and helpdesk tools with clear escalation paths and continuous quality audits.',
        features: [
          'Dedicated brand-trained support pods',
          'Clear Tier-1 & Tier-2 resolution workflows',
          'Continuous QA scoring & coaching',
          'Transparent daily operational reporting',
        ],
      },
      {
        id: 'email-chat-support',
        title: 'Email and Chat Support',
        description:
          'Responsive live web chat, WhatsApp support, and structured email ticket handling focused on accurate, clear first-contact resolution.',
        features: [
          'Live website & messaging chat desks',
          'Structured email inbox governance',
          'Unified ticket tagging & CRM logging',
          'Consistent response templates & tone',
        ],
      },
      {
        id: 'back-office-ops',
        title: 'Back-Office Operations',
        description:
          'Dependable execution for order verification, account updates, billing reconciliation, onboarding administration, and compliance workflows.',
        features: [
          'Order & account lifecycle processing',
          'Onboarding & verification checklists',
          'Exception triage & internal coordination',
          'Auditable process documentation',
        ],
      },
      {
        id: 'data-processing',
        title: 'Data Processing',
        description:
          'Accurate data validation, catalog maintenance, CRM hygiene, and structured record enrichment handled under clear quality checkpoints.',
        features: [
          'CRM & catalog record hygiene',
          'Multi-source verification workflows',
          'Structured spreadsheet & database entry',
          'Dual-check quality validation',
        ],
      },
      {
        id: 'technical-support',
        title: 'Technical Support',
        description:
          'Front-line troubleshooting, bug reproduction, guided user walkthroughs, and clean engineering escalation for software and tech products.',
        features: [
          'Guided troubleshooting & diagnostics',
          'Clean bug reproduction & ticket handoff',
          'Knowledge base authoring & updates',
          'Direct sync with engineering queues',
        ],
      },
      {
        id: 'multichannel-ops',
        title: 'Multichannel Customer Operations',
        description:
          'Unified routing across voice, email, chat, and WhatsApp so customer context carries seamlessly regardless of which channel they choose.',
        features: [
          'Unified omnichannel customer history',
          'Consistent experience across touchpoints',
          'Coordinated shift & coverage planning',
          'Optional AI-assist & auto-triage integration',
        ],
      },
    ],
    useCases: [
      {
        id: 'bpo-uc-1',
        badge: 'VERIFIED CALLORA CASE STUDY · OMNICHANNEL HUB',
        isVerifiedCaseStudy: true,
        linkedProjectId: 'omnichannel-hub',
        headline: 'Omnichannel Customer Operations Hub Across Four Regions',
        challenge:
          'Fragmented regional ticket queues caused inconsistent response times and blind spots in daily quality assurance across voice and chat.',
        solution:
          'Callora deployed a centralized omnichannel workspace uniting 24/7 specialist pods with automated routing, live agent response suggestions, and unified CRM logging.',
        benefits: [
          '42% faster average handling time within 60 days',
          '96.8% sustained customer satisfaction across 4 regions',
          'Zero manual ticket re-classification across CRM pipelines',
        ],
        image: '/src/assets/images/project_omnichannel_hub_1795775465762.jpg',
        imageAlt: 'Centralized Callora omnichannel customer operations hub',
        ctaLabel: 'Explore Case Study',
      },
      {
        id: 'bpo-uc-2',
        badge: 'ILLUSTRATIVE BUSINESS USE CASE · BACK-OFFICE & SUPPORT',
        isVerifiedCaseStudy: false,
        headline: 'Coordinated Email, Chat & Back-Office Verification Desk',
        challenge:
          'Rising order volume creates backlogs across customer chat questions and back-office document verification, forcing product specialists to handle routine support.',
        solution:
          'A dedicated Callora operations pod manages customer chat, email, and routine data verification inside your helpdesk—escalating only true engineering exceptions.',
        benefits: [
          'Consistent response quality across customer channels',
          'Internal product and engineering leads freed for core roadmap work',
          'Structured QA reviews and clear operational visibility',
        ],
        image: '/src/assets/images/project_workflow_engine_1795775464160.jpg',
        imageAlt: 'Structured back-office workflow pipelines and QA nodes',
        ctaLabel: 'Plan Operations Desk',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Operations Discovery',
        summary: 'Audit channels, ticket categories, and workflows.',
        detail:
          'We inspect your support channels, inquiry types, escalation paths, and back-office tasks to design the right operational playbook.',
        deliverable: 'Channel & Queue Map',
      },
      {
        number: '02',
        title: 'Playbook & QA Design',
        summary: 'Establish tone guidelines, macros, and QA rubrics.',
        detail:
          'We document escalation rules, tone standards, and quality evaluation rubrics aligned with your customer experience goals.',
        deliverable: 'Operations Playbook & QA Rubric',
      },
      {
        number: '03',
        title: 'Pod Assembly & Training',
        summary: 'Select and train specialists on your domain.',
        detail:
          'Specialists complete product training, tool walkthroughs, and simulated ticket handling prior to live queue access.',
        deliverable: 'Trained Operations Pod',
      },
      {
        number: '04',
        title: 'Guided Go-Live',
        summary: 'Launch with close supervisor coaching.',
        detail:
          'Initial live handling includes active supervisor review and rapid playbook refinements based on real customer interactions.',
        deliverable: 'Live Omnichannel Desk',
      },
      {
        number: '05',
        title: 'QA & Telemetry',
        summary: 'Track quality scores and channel trends.',
        detail:
          'Ongoing ticket audits, sentiment feedback, and root-cause tagging surface product and process improvements.',
        deliverable: 'Weekly Quality Reviews',
      },
      {
        number: '06',
        title: 'Scale & Automation',
        summary: 'Adapt capacity and layer AI efficiencies.',
        detail:
          'As volume evolves, we adjust shift coverage or integrate AI routing and summarization cleanly into the desk.',
        deliverable: 'Scalable Operations Model',
      },
    ],
    whyCalloraItems: [
      {
        title: 'Business-Focused Solutions',
        description:
          'Support workflows prioritize accurate first-contact resolution and customer clarity rather than rushed script reading.',
      },
      {
        title: 'Flexible Engagement Models',
        description:
          'Launch dedicated support pods or scale coverage smoothly across channels and shifts as customer volume fluctuates.',
      },
      {
        title: 'Human + AI Readiness',
        description:
          'When helpful, our BPO teams pair naturally with Callora AI triage and automated CRM workflows.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Clear weekly QA reviews, escalation logs, and open access to operational leads.',
      },
      {
        title: 'Dedicated Support',
        description:
          'Active supervisor coaching and ongoing refresher training maintain consistent service quality.',
      },
      {
        title: 'Customized Implementation',
        description:
          'Specialists operate directly inside your preferred CRM, helpdesk, and messaging tools.',
      },
    ],
    whyVisualImage: '/src/assets/images/services/bpo-customer-operations-showcase.svg',
    whyVisualAlt: 'Connected global customer support rings and communication satellites',
    whyVisualBadge: 'Omnichannel Governance',
    whyVisualSummary:
      'Designed so every customer interaction—voice, email, chat, or back-office—feels cohesive, informed, and dependable.',
    faqs: [
      {
        question: 'Which customer support channels can Callora operate?',
        answer:
          'Callora supports voice (inbound and outbound), email, live web chat, WhatsApp messaging, and back-office ticket queues within a unified multichannel workflow.',
      },
      {
        question: 'Can Callora agents work directly inside our existing CRM or helpdesk?',
        answer:
          'Yes. Our specialists work inside your existing ticketing, CRM, and communication systems so customer history remains centralized and transparent to your internal team.',
      },
      {
        question: 'Do you support both front-office customer care and back-office data processing?',
        answer:
          'Yes. Alongside voice, chat, and technical support desks, Callora manages back-office verification, CRM hygiene, onboarding administration, and structured data processing.',
      },
      {
        question: 'How does Callora monitor and maintain service quality?',
        answer:
          'Every operations desk follows documented escalation playbooks paired with structured QA audits, supervisor coaching, and regular operational reviews.',
      },
      {
        question: 'Can BPO operations integrate AI chat or automated ticket routing?',
        answer:
          'Yes. We can pair human support teams with Callora AI & Automation for initial intent triage, agent response assistance, and automated CRM categorization.',
      },
      {
        question: 'How is BPO & Customer Operations different from Staff Augmentation?',
        answer:
          'BPO & Customer Operations delivers managed service desk and back-office operations with structured QA governance, whereas Staff Augmentation embeds individual or team professionals directly into your internal management structure.',
      },
    ],
    relatedSlugs: ['staff-augmentation', 'ai-automation', 'digital-solutions'],
    relatedProjectIds: ['omnichannel-hub', 'workflow-engine'],
  },
};

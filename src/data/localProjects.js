export const featureCaseStudies = [
  {
    id: 'case-study-mobile-home-purchase-wizard',
    title: 'Mobile Home-Purchase Wizard & Resumable Offer Flow',
    subtitle: 'Case Study A · .NET MAUI Blazor Hybrid (.NET 10) & ASP.NET Web API',
    relatedProjectIds: ['drh-mobile-app'],
    problem:
      'Homebuyers needed a reliable, guided mobile workflow to configure, verify, and sign home purchase offers on iOS and Android without losing progress across sessions.',
    architecture: [
      'Built within the Customer Portal Mobile .NET MAUI Blazor Hybrid (.NET 10) app backed by mobile-facing ASP.NET Web API endpoints and shared DTOs.',
      'Designed stateful wizard steps covering buyer information capture, SMS/phone verification, dynamic offer pricing, and resumable draft offers.',
      'Integrated DocuSign for in-app document signing and migrated mobile API calls to dedicated web application endpoints.'
    ]
  },
  {
    id: 'case-study-geographic-home-search',
    title: 'Geographic Home Search & Interactive Map Experience',
    subtitle: 'Case Study B · React, Bing Maps, ASP.NET Web API & .NET MAUI',
    relatedProjectIds: ['drh-customer-portal', 'drh-mobile-app'],
    problem:
      'Prospective buyers needed fast, accurate discovery of available homes and communities by postal code and radial distance across both web and mobile platforms.',
    architecture: [
      'Extended backend inventory services with postal/radius spatial queries and division/community contact aggregation.',
      'Built the React + Bing Maps interactive frontend with community filters and distance-ranked results on the D.R. Horton Customer Portal, alongside native search and QR-code/app-link entry points in the Customer Portal Mobile app.'
    ]
  }
];

export const currentRole = {
  company: 'Apex Capital Corp',
  title: 'Software Engineer',
  summary:
    'Building and maintaining enterprise Java web applications deployed on WildFly and backed by Oracle Database, with automated JUnit test coverage, Docker Compose local orchestration, GitHub workflows, Jira sprint delivery, and Datadog production observability.',
  technologies: [
    'Java',
    'WildFly',
    'Oracle Database',
    'Struts',
    'Thymeleaf',
    'XMLC',
    'Lombok',
    'JUnit',
    'GitHub',
    'Docker Compose',
    'Jira',
    'Datadog'
  ]
};

export const localProjects = [
  {
    id: 'job-scheduling-land-development',
    company: 'D.R. Horton',
    title: 'Job Scheduling — Land Development',
    role: 'Prior Role · Application Developer I · D.R. Horton',
    subtitle: 'Enterprise Web Application · Full-Stack Feature Engineering',
    description:
      "Engineered six core scheduling, bulk data processing, PDF reporting, cost-code, and approval workflow modules within D.R. Horton's Land Development platform.",
    shortDescription: 'Interactive Gantt scheduling, 5,000-lot Excel batching & PDF engines.',
    categoryId: 'professional',
    technologies: [
      'C#',
      'ASP.NET MVC / Web API',
      'JavaScript',
      'SQL Server',
      'Dapper',
      'Entity Framework',
      'Kendo UI',
      'dhtmlxGantt',
      'EPPlus',
      'Aspose.PDF'
    ],
    imageUrl: '/images/job-scheduling-cover.svg',
    featured: true,
    images: null,
    imagesNote:
      'This is an internal enterprise platform and screenshots cannot be shared publicly. View the DETAILS tab for a full breakdown of the six engineered modules.',
    features: [
      'Development Scheduling & Gantt Interface: Implemented an interactive scheduling interface supporting task dependencies, progress tracking, event editing, and company/plan management with API-backed persistence. Contributed across the frontend UI, C# backend services, validation rules, and transactional SQL Server updates (Status: Near completion; financial integrations and export workflows pending).',
      'Excel Import & Bulk Lot Updates: Built an end-to-end Excel export/import workflow (EPPlus) for bulk-updating development lots with row-level validation, duplicate detection, skipped-row feedback, and ownership checks. Replaced individual persistence calls with a single transactional SQL Server batch using table-valued parameters (Dapper), verified by regression testing across a 5,000-lot scenario.',
      'Feasibility & Due Diligence PDF Reporting: Developed two downloadable checklist reports powered by a shared Aspose.PDF reporting engine, implementing data aggregation, site and team summaries, checklist responses, repeating table headers, pagination, and in-browser report actions.',
      'Reusable Cost-Code Administration: Built shared copy and removal workflows across General, Feasibility, and Due Diligence cost-code lists (Kendo UI, Entity Framework), supporting all six copy directions with duplicate detection, restoration of previously removed codes, and clear operation counts.',
      'Approval Workflow Versioning & Management: Enhanced approval-step editing and removal to generate new workflow versions and accurately copy role assignments. Resolved a role-version persistence defect and fixed a modal-overlay bug blocking removal confirmations.',
      'Feasibility Task & Vendor Workflows: Expanded feasibility task management, vendor selection, and attachment/invoice integrations while aligning UI behavior with backend API contracts and document-management services.'
    ],
    links: {}
  },
  {
    id: 'drh-mobile-app',
    company: 'D.R. Horton',
    aliases: ['customer-portal-mobile', 'customer-portal-apis-mobile-integration'],
    title: 'Customer Portal Mobile',
    role: 'Prior Role · Application Developer I · D.R. Horton',
    subtitle: 'Cross-Platform Mobile Application (.NET 10 / .NET MAUI Blazor Hybrid & Web API)',
    description:
      "Built major homebuyer and homeowner workflows in D.R. Horton's .NET MAUI Blazor Hybrid (.NET 10) mobile application and backend Web API layer, including an end-to-end resumable home-purchase wizard, DocuSign integration, QR/app-link routing, and warranty management.",
    shortDescription: 'Cross-platform .NET MAUI Blazor Hybrid mobile experience.',
    categoryId: 'professional',
    technologies: [
      'C#',
      '.NET MAUI',
      '.NET 10',
      'Blazor / Razor',
      'ASP.NET Web API',
      'Shared DTOs',
      'REST / HTTP Clients',
      'JavaScript Interop',
      'DocuSign',
      'iOS & Android'
    ],
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fdotnetmaui.png?alt=media',
    featured: true,
    images: [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fcustomerportalmobile_dashboard.png?alt=media',
        title: 'Mobile Dashboard',
        description: 'Native mobile dashboard with optimized touch interactions'
      },
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fcustomerportalmobile_constructionphotography.png?alt=media',
        title: 'Construction Photography',
        description: 'Photo gallery optimized for mobile viewing'
      },
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fcustomerportalmobile_videopreview.png?alt=media',
        title: 'Video Preview',
        description: 'Video playback and preview functionality'
      }
    ],
    features: [
      'Home-Purchase Wizard & DocuSign: Engineered a multi-step Home-Purchase Wizard supporting buyer profile entry, SMS/phone verification, offer pricing, resumable offer state, and embedded DocuSign contract execution.',
      'Mobile REST APIs & Shared DTO Contracts: Designed and exposed mobile-facing ASP.NET Web API endpoints—including home-purchase operations—and migrated the .NET MAUI mobile client to consume shared DTO contracts.',
      'Search, QR & Deep App Linking: Implemented interactive mobile home search, QR-code entry, and deep app linking across iOS and Android for seamless transitions between web and mobile experiences.',
      'Homeowner & Warranty Tools: Built homeowner tools including warranty request submission, appointment tracking (with deduplicated ticket- and task-level scheduling), payment pages with digital receipts, media galleries, and push/in-app notifications.'
    ],
    caseStudies: [featureCaseStudies[0], featureCaseStudies[1]],
    links: {}
  },
  {
    id: 'drh-customer-portal',
    company: 'D.R. Horton',
    aliases: ['customer-portal-web'],
    title: 'D.R. Horton Customer Portal',
    role: 'Prior Role · Application Developer I · D.R. Horton',
    subtitle: 'Consumer Web Platform · Full-Stack Frontend & Backend Modernization',
    description:
      "Delivered interactive geographic home search with Bing Maps, construction photo galleries with bulk ZIP downloads, and backend Web API orchestration across inventory, warranty, and notification systems for D.R. Horton's customer-facing portal.",
    shortDescription: 'Modernizing the homebuyer and homeowner web platform.',
    categoryId: 'professional',
    technologies: [
      'React',
      'JavaScript / JSX',
      'Sass',
      'C#',
      'ASP.NET MVC 5 / Web API',
      '.NET Framework 4.8',
      'Async Service Orchestration',
      'Bing Maps',
      'JSZip',
      'Webpack',
      'React Helmet'
    ],
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fspokane_exterior.jpg?alt=media',
    featured: true,
    images: [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fcustomerportal_dashboard.png?alt=media',
        title: 'Dashboard View',
        description: 'Main dashboard showing construction progress and updates'
      },
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fcustomerportal_sharemedia.png?alt=media',
        title: 'Share Media Feature',
        description: 'Social media sharing functionality with custom metadata'
      },
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/dr-horton%2Fcustomerportal_sharemedia2.png?alt=media',
        title: 'Share Media Preview',
        description: 'Preview of shared content with Open Graph tags'
      }
    ],
    features: [
      'Geographic Home Search & Spatial APIs: Built ZIP-code and radius-based home search with interactive Bing Maps integration, community filtering, distance-sorted inventory results, and backend division/community contact lookup services.',
      'Construction Galleries & Bulk ZIP Downloads: Created construction progress photo galleries featuring social/link sharing (Open Graph metadata with react-helmet-async) and client-side bulk ZIP archive downloads via JSZip.',
      'Warranty Appointment Aggregation & Backend Orchestration: Refactored warranty appointment retrieval across inventory, warranty, and Job Scheduling services to merge ticket- and task-level appointments, eliminate duplicates, and filter out canceled appointments.',
      'Homeowner Experience & Notifications: Upgraded video and document viewing experiences and implemented backend document notification services, item-level unread badges, and account management workflows.'
    ],
    caseStudies: [featureCaseStudies[1]],
    links: {
      live: 'https://customerportal.drhorton.com/'
    }
  },
  {
    id: 'codex-brain-knowledge-automation',
    company: 'D.R. Horton',
    title: 'Codex Brain — Engineering Knowledge Automation',
    role: 'Prior Role · Application Developer I · D.R. Horton',
    subtitle: 'AI-Assisted Developer Tooling & Knowledge Architecture',
    description:
      'Created an automated engineering knowledge system that captures development sessions, validates architectural context, and promotes verified insights into durable documentation.',
    shortDescription: 'Automated engineering knowledge capture & validation pipelines.',
    categoryId: 'professional',
    technologies: [
      'Python',
      'PowerShell',
      'Obsidian',
      'Markdown',
      'TOML',
      'Codex Hooks & Automations'
    ],
    imageUrl: '/images/codex-brain-cover.svg',
    featured: true,
    images: null,
    imagesNote:
      'This is an internal developer tooling and knowledge automation system. View the DETAILS tab to explore the verification pipeline and architecture.',
    features: [
      'Automated Session Capture & Verification Gates: Built automated pipelines to capture project sessions, structure architectural knowledge, and verify technical accuracy before promoting notes into permanent engineering documentation.',
      'Qualification, Schema Validation & Scoped Retrieval: Implemented automated qualification, ongoing maintenance, schema validation, and scoped context retrieval using Python, PowerShell, and Codex lifecycle hooks.'
    ],
    links: {}
  },
  {
    id: 'drh-warranty-system',
    company: 'D.R. Horton',
    title: 'Warranty System Modernization',
    role: 'Prior Role · Application Developer I · D.R. Horton',
    subtitle: 'Enterprise Web Application · Legacy Migration to React',
    description:
      'Transformed legacy jQuery-based customer care and warranty management system into a modern React 18 application.',
    shortDescription: 'Enterprise legacy migration to React 18.',
    categoryId: 'professional',
    technologies: ['React 18', 'Kendo UI', 'ASP.NET MVC 5', 'Gulp', 'SASS'],
    imageUrl: '/images/warranty-system-cover.svg',
    featured: true,
    images: null,
    imagesNote:
      'This is an internal application and screenshots cannot be shared publicly. View the DETAILS tab for modernization highlights.',
    features: [
      'Legacy Dashboard Migration: Converted legacy jQuery dashboard to modern React 18 functional components.',
      'Data Grid Modernization: Replaced legacy tables with interactive Kendo React Grids.',
      'Ticket & Workflow Components: Engineered interactive dashboard components and warranty ticket workflows.',
      'Build Pipeline Modernization: Upgraded the frontend build system with Gulp and Babel.'
    ],
    links: {}
  }
];

export const drHortonProjects = localProjects;

export const localCategories = [
  {
    id: 'professional',
    title: 'Professional Experience',
    description:
      'Enterprise full-stack Java, .NET, React, and mobile software engineering — currently at Apex Capital Corp, with prior enterprise work at D.R. Horton',
    order: 0
  },
  {
    id: 'personal',
    title: 'Personal Projects',
    description: 'Independent software, mobile apps, and creative engineering projects',
    order: 1
  }
];

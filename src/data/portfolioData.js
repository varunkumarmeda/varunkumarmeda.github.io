export const CHAT_API_URL =
  import.meta.env.VITE_CHAT_API_URL || 'https://varun-portfolio-chat.varunkumarmeda.workers.dev';

export const PROFILE = {
  name: 'Varun Kumar Meda',
  initials: 'VM',
  role: 'Associate Data Engineer',
  headline: 'Data Engineer building governed Snowflake & dbt ELT pipelines.',
  location: 'Bengaluru, India',
  email: 'varunkumarmeda02@gmail.com',
  github: 'https://github.com/varunkumarmeda',
  githubHandle: 'varunkumarmeda',
  linkedin: 'https://linkedin.com/in/meda-varun',
  linkedinHandle: 'in/meda-varun',
  summary:
    'Data Engineer with 2+ years of experience designing Snowflake data models and building scalable ELT pipelines with dbt and AWS. Migrated legacy SQL Server and R logic into 200+ governed, tested dbt models that feed accurate downstream reporting. SnowPro Core and AWS Certified Data Engineer leveraging AI tools (Claude, GitHub Copilot, Snowflake Cortex) to accelerate data engineering and documentation.',
  metrics: [
    { value: '2+', label: 'Years Experience', detail: 'Data Engineering & AI' },
    { value: '200+', label: 'dbt Models Built', detail: 'Governed & Tested ELT' },
    { value: '5x', label: 'Faster Runtime', detail: 'Post-Migration Speedup' },
    { value: '50+', label: 'Objects Retired', detail: 'Legacy DB Decommissioned' },
  ],
  pipelineStages: [
    { step: '01', name: 'SQL Server & R', sub: 'Legacy Source Logic', status: 'Migrated' },
    { step: '02', name: 'dbt Core', sub: '200+ Models & YAML Tests', status: 'Governed' },
    { step: '03', name: 'Snowflake', sub: 'Modular Data Models', status: '5x Faster' },
    { step: '04', name: 'Airflow + AWS', sub: 'Step Functions QA → Prod', status: 'CI/CD' },
  ],
};

export const EXPERIENCES = [
  {
    company: 'phData Solutions Pvt Ltd',
    role: 'Associate Data Engineer',
    period: 'Aug 2024 – Present',
    location: 'Bengaluru, India',
    current: true,
    tags: ['Snowflake', 'dbt', 'AWS Step Functions', 'Apache Airflow', 'Snowflake Cortex', 'SQL'],
    highlights: [
      {
        area: 'Migration & Data Modeling',
        text: 'Migrated proprietary R scripts on on-prem SQL Server into 200+ governed dbt (ELT) models on Snowflake, delivering 5x faster runtime and easier maintenance.',
      },
      {
        area: 'Legacy Decommissioning',
        text: 'Decommissioned a legacy sandbox database by retiring 50+ objects (stored procedures and functions) into modular dbt models, macros, and reusable functions with YAML schema documentation and data quality tests.',
      },
      {
        area: 'Data Quality & SQL Optimization',
        text: 'Resolved data parity issues through cross-platform data quality validation and optimized complex SQL queries during migration to reduce redundant logic and keep downstream reporting accurate.',
      },
      {
        area: 'Orchestration & CI/CD',
        text: 'Built and scheduled Apache Airflow DAGs with dependency-aware sequencing and failure alerting, and orchestrated QA-to-production dbt promotion using AWS Step Functions.',
      },
      {
        area: 'AI-Assisted Engineering',
        text: 'Used GitHub Copilot, Claude, and Snowflake Cortex to accelerate SQL authoring, dbt scaffolding, and technical documentation.',
      },
    ],
  },
  {
    company: 'Logituit',
    role: 'Software Intern',
    period: 'Feb 2024 – May 2024',
    location: 'Bengaluru, India',
    current: false,
    tags: ['OpenAI Whisper', 'Python', 'Voice Cloning', 'OTT Media'],
    highlights: [
      {
        area: 'Automated Subtitling',
        text: "Implemented automatic subtitle generation using OpenAI's Whisper model for an OTT streaming platform.",
      },
      {
        area: 'Regional AI Voice-Over',
        text: 'Developed AI-driven voice-over and voice cloning features for video content across multiple regional languages.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    title: 'groww-harvesting',
    subtitle: 'Tax-Loss Harvesting Planner (India 111A/112A)',
    category: 'GitHub Repos',
    categories: ['GitHub Repos', 'Data & Cloud'],
    badge: 'Open Source · Python',
    repoUrl: 'https://github.com/varunkumarmeda/groww-harvesting',
    description:
      'FIFO-aware tax-loss harvesting planner for Groww. Parses Groww Tax Loss Harvesting XLSX reports, verifies against live holdings, and generates dry-run or API-executed sell plans through the official Groww Trade API (growwapi).',
    tech: ['Python', 'growwapi', 'XLSX Processing', 'FIFO Logic'],
  },
  {
    title: 'rally-mcp-server',
    subtitle: 'Model Context Protocol Server for Broadcom Rally',
    category: 'GitHub Repos',
    categories: ['GitHub Repos', 'AI & ML'],
    badge: 'Open Source · MCP',
    repoUrl: 'https://github.com/varunkumarmeda/rally-mcp-server',
    description:
      'MCP server enabling AI assistants to inspect and update Broadcom Rally work items. Adds API-key authentication and two-step preview-confirm write safeguards with single-use 10-minute confirmation tokens and optimistic concurrency checks.',
    tech: ['Python', 'MCP', 'Rally API', 'Preview-Confirm Safeguards'],
  },
  {
    title: 'Enterprise R & SQL Server → Snowflake Migration',
    subtitle: '200+ Governed dbt ELT Models & CI/CD',
    category: 'Data & Cloud',
    categories: ['Data & Cloud'],
    badge: '5x Faster Runtime',
    repoUrl: null,
    description:
      'End-to-end modernization at phData: replaced legacy SQL Server & R pipelines and retired 50+ stored procedures/functions with modular dbt models on Snowflake, cross-platform parity tests, Airflow DAGs, and AWS Step Functions promotion.',
    tech: ['Snowflake', 'dbt', 'Apache Airflow', 'AWS Step Functions'],
  },
  {
    title: 'En-Ai-Bled Hackathon Winner',
    subtitle: '1st Place · ₹1 Lakh Prize (BT Group)',
    category: 'AI & ML',
    categories: ['AI & ML', 'Data & Cloud'],
    badge: '1st Place · ₹1L Prize',
    repoUrl: null,
    description:
      'Won 1st Place and a ₹1 Lakh prize in BT Group’s 36-hour En-Ai-Bled Hackathon, designing and shipping an AI-powered engineering prototype from concept to live demo under rapid hackathon constraints.',
    tech: ['Applied AI', 'Rapid Prototyping', '36-Hr Hackathon'],
  },
  {
    title: 'OTT AI Subtitling & Regional Voice Cloning',
    subtitle: 'Media Localization Pipeline at Logituit',
    category: 'AI & ML',
    categories: ['AI & ML'],
    badge: 'AI/ML Internship',
    repoUrl: null,
    description:
      'Automated subtitle generation pipeline built with OpenAI Whisper alongside multi-language AI voice-over and voice cloning capabilities for regional OTT video content.',
    tech: ['OpenAI Whisper', 'Voice Cloning', 'Speech-to-Text', 'Python'],
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Snowflake SnowPro Core',
    issuer: 'Snowflake',
    shortCode: 'SNOW-CORE',
    issued: 'Snowflake Certified',
    focus: 'Cloud Data Warehousing, Security, Snowpark & Performance Tuning',
  },
  {
    name: 'AWS Certified Data Engineer – Associate',
    issuer: 'Amazon Web Services (AWS)',
    shortCode: 'AWS-DE',
    issued: 'Issued Dec 2025 · Expires Dec 2028',
    focus: 'Data Ingestion, Transformation, Orchestration & Governance on AWS',
  },
  {
    name: 'AWS Certified AI Practitioner (Early Adopter)',
    issuer: 'Amazon Web Services (AWS)',
    shortCode: 'AWS-AI',
    issued: 'Issued Dec 2024',
    credentialId: 'fbad7855be934dfd903419cfe5fadd26',
    focus: 'Applied Generative AI, Foundation Models & Responsible AI Workflows',
  },
  {
    name: 'SPN: Snowflake Partner CoCo Foundation',
    issuer: 'Snowflake',
    shortCode: 'SNOW-COCO',
    issued: 'Issued Aug 2026',
    focus: 'Cortex Code, Snowflake Cloud & AI-assisted data engineering workflows',
  },
  {
    name: 'Fivetran HVR 6.0 Accreditation',
    issuer: 'Fivetran',
    shortCode: 'FIVETRAN',
    issued: 'Issued Jan 2025',
    focus: 'High-Volume Real-Time CDC Replication & Enterprise Data Integration',
  },
  {
    name: 'SnowPro Specialty: Native Apps Certification',
    issuer: 'Snowflake',
    shortCode: 'SNOW-APPS',
    issued: 'Issued Jun 2025',
    credentialId: 'S77264-250622-NAS',
    focus: 'Building, packaging, and securing Snowflake Native Applications',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Data & Cloud Platforms',
    items: ['Snowflake', 'dbt (Data Build Tool)', 'AWS', 'Apache Airflow', 'Snowpark', 'Fivetran', 'Databricks'],
  },
  {
    category: 'Languages',
    items: ['Python', 'SQL (MySQL)', 'R', 'C++'],
  },
  {
    category: 'AI Engineering & Developer Tools',
    items: ['Snowflake Cortex', 'Cortex-Code', 'Claude AI', 'GitHub Copilot', 'OpenAI Whisper'],
  },
  {
    category: 'Architecture, BI & Version Control',
    items: ['ELT / ETL', 'Data Modeling', 'Data Quality', 'CI/CD', 'SQL Optimization', 'Streamlit', 'Power BI (basic)', 'Git', 'GitHub', 'Bitbucket'],
  },
];

export const EDUCATION = {
  school: 'PES University',
  degree: 'Bachelor of Technology in Computer Science & Engineering',
  period: '2020 – 2024',
  cgpa: '8 / 10',
  location: 'Bengaluru, India',
};

export const ACHIEVEMENTS = [
  {
    title: 'En-Ai-Bled Hackathon — 1st Place',
    detail: 'Awarded 1st place and ₹1 Lakh prize in a 36-hour Hackathon organized by BT Group.',
  },
  {
    title: 'Datathon 1.0 — 1st Runner-up',
    detail: 'Secured 1st Runner-up position in Datathon 1.0 organized by Google Developer Student Club (GDSC).',
  },
  {
    title: 'MRD Scholarship',
    detail: 'Recipient of the merit-based MRD Scholarship at PES University.',
  },
  {
    title: 'Python Teaching Assistant',
    detail: 'Worked as a Teaching Assistant for an undergraduate Python programming course.',
  },
];

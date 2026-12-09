export const AUTHOR = {
  name: 'Varun Kumar Meda',
  role: 'Associate Data Engineer',
  location: 'Bengaluru, India',
  email: 'varunkumarmeda02@gmail.com',
  github: 'https://github.com/varunkumarmeda',
  githubHandle: 'varunkumarmeda',
  linkedin: 'https://linkedin.com/in/meda-varun',
  linkedinHandle: 'in/meda-varun',
  headline: 'I design Snowflake data models and turn legacy scripts into tested dbt pipelines.',
  introParagraphs: [
    'I am a Data Engineer with 2+ years of experience at phData Solutions in Bengaluru, focused on cloud data modeling with Snowflake, dbt, and AWS.',
    'Most of my day-to-day work involves replacing brittle on-prem SQL Server and R logic with governed, modular dbt models—retiring 50+ legacy database objects along the way—while wiring Airflow DAGs and AWS Step Functions for predictable QA-to-production promotion. Outside work, I build Python utilities, MCP integrations, and speech/AI prototypes.',
  ],
  ledgerFacts: [
    { label: 'Current Role', value: 'Associate Data Engineer, phData' },
    { label: 'Production Footprint', value: '200+ governed dbt models on Snowflake' },
    { label: 'Measured Impact', value: '5× faster runtime post-migration' },
    { label: 'Legacy Retired', value: '50+ stored procedures & functions' },
    { label: 'Education', value: 'B.Tech CSE, PES University (8/10)' },
  ],
};

export const WORK_HISTORY = [
  {
    company: 'phData Solutions Pvt Ltd',
    role: 'Associate Data Engineer',
    period: 'Aug 2024 – Present',
    location: 'Bengaluru',
    summary:
      'Leading migration and data modeling across enterprise analytical workloads on Snowflake and AWS.',
    points: [
      'Migrated proprietary R scripts running on on-prem SQL Server into 200+ governed dbt (ELT) models on Snowflake, achieving 5× faster runtime and simpler maintenance.',
      'Decommissioned a legacy sandbox database by retiring 50+ stored procedures and functions into modular dbt models, macros, and reusable functions backed by YAML schema docs and data quality tests.',
      'Resolved cross-platform data parity discrepancies through systematic validation and optimized complex SQL queries to eliminate redundant computation.',
      'Built and scheduled Apache Airflow DAGs with dependency-aware sequencing and failure alerting, and orchestrated environment-aware QA-to-production dbt promotion with AWS Step Functions.',
      'Adopted GitHub Copilot, Claude, and Snowflake Cortex to accelerate SQL authoring, dbt scaffolding, and documentation.',
    ],
    stack: ['Snowflake', 'dbt', 'AWS Step Functions', 'Apache Airflow', 'Snowflake Cortex', 'SQL', 'R'],
  },
  {
    company: 'Logituit',
    role: 'Software Intern',
    period: 'Feb 2024 – May 2024',
    location: 'Bengaluru',
    summary:
      'Worked on speech and audio AI pipelines for regional OTT video localization.',
    points: [
      "Built automated subtitle generation using OpenAI's Whisper model for an OTT streaming platform.",
      'Developed AI-driven voice-over and voice-cloning capabilities for video content across multiple regional languages.',
    ],
    stack: ['OpenAI Whisper', 'Python', 'Voice Cloning', 'OTT Media'],
  },
];

export const SELECTED_PROJECTS = [
  {
    id: 'groww-harvesting',
    title: 'groww-harvesting',
    context: 'Open Source · Python',
    year: '2026',
    categories: ['Open Source', 'Data Systems'],
    oneLiner: 'FIFO-aware tax-loss harvesting planner for Groww (India Sections 111A & 112A).',
    details:
      'Parses Groww Tax Loss Harvesting XLSX reports, reconciles proposed sells against live portfolio holdings, and generates dry-run or API-executed sell plans via the official Groww Trade API (growwapi). Dry-run is enforced by default to prevent accidental execution.',
    stack: ['Python', 'growwapi', 'XLSX Parsing', 'FIFO Accounting'],
    url: 'https://github.com/varunkumarmeda/groww-harvesting',
  },
  {
    id: 'rally-mcp-server',
    title: 'rally-mcp-server',
    context: 'Open Source · MCP',
    year: '2026',
    categories: ['Open Source', 'AI & ML'],
    oneLiner: 'Model Context Protocol server for Broadcom Rally with two-step write safeguards.',
    details:
      'Lets AI assistants query and update Rally (CA Agile Central) work items safely. Adds API-key auth and mandatory preview-confirm workflows: every create, update, comment, or delete validates fields first and issues a single-use 10-minute confirmation token with optimistic concurrency checks.',
    stack: ['Python', 'MCP', 'Broadcom Rally API', 'Unit Tests'],
    url: 'https://github.com/varunkumarmeda/rally-mcp-server',
  },
  {
    id: 'snowflake-dbt-migration',
    title: 'Legacy SQL Server & R → Snowflake Migration',
    context: 'phData · Data Systems',
    year: '2024–Present',
    categories: ['Data Systems'],
    oneLiner: 'Replaced legacy scripts and 50+ DB objects with 200+ tested dbt models (5× faster).',
    details:
      'Consolidated fragmented R scripts and on-prem SQL Server procedures into layered Snowflake data models managed in dbt. Paired cross-platform parity reconciliation with Airflow DAG scheduling and AWS Step Functions promotion gates between QA and production.',
    stack: ['Snowflake', 'dbt', 'Apache Airflow', 'AWS Step Functions', 'SQL'],
    url: null,
  },
  {
    id: 'en-ai-bled-hackathon',
    title: 'En-Ai-Bled Hackathon Winner',
    context: 'BT Group · 1st Place (₹1 Lakh)',
    year: 'College / Hackathon',
    categories: ['AI & ML', 'Data Systems'],
    oneLiner: '1st place and ₹1 Lakh prize in BT Group’s 36-hour engineering hackathon.',
    details:
      'Designed, built, and demoed an applied AI solution end-to-end in 36 hours, placing first among competing engineering teams.',
    stack: ['Applied AI', 'Rapid Prototyping', '36-Hr Hackathon'],
    url: null,
  },
  {
    id: 'ott-ai-localization',
    title: 'OTT AI Subtitling & Regional Voice Cloning',
    context: 'Logituit · AI/ML Internship',
    year: '2024',
    categories: ['AI & ML'],
    oneLiner: 'Automated multilingual subtitles and regional voice-over cloning for OTT video.',
    details:
      'Integrated OpenAI Whisper for automated subtitle generation and built AI voice-over / voice-cloning pipelines supporting multiple Indian regional languages for video content.',
    stack: ['OpenAI Whisper', 'Voice Cloning', 'Python', 'Audio AI'],
    url: null,
  },
];

export const CERTIFICATIONS_LIST = [
  {
    name: 'Snowflake SnowPro Core',
    issuer: 'Snowflake',
    issued: 'Verified Credential',
    credentialId: null,
  },
  {
    name: 'AWS Certified Data Engineer – Associate',
    issuer: 'Amazon Web Services',
    issued: 'Dec 2025 – Dec 2028',
    credentialId: null,
  },
  {
    name: 'AWS Certified AI Practitioner (Early Adopter)',
    issuer: 'Amazon Web Services',
    issued: 'Dec 2024',
    credentialId: 'fbad7855be934dfd903419cfe5fadd26',
  },
  {
    name: 'SPN: Snowflake Partner CoCo Foundation',
    issuer: 'Snowflake',
    issued: 'Aug 2026',
    credentialId: null,
  },
  {
    name: 'Fivetran HVR 6.0 Accreditation',
    issuer: 'Fivetran',
    issued: 'Jan 2025',
    credentialId: null,
  },
  {
    name: 'SnowPro Specialty: Native Apps Certification',
    issuer: 'Snowflake',
    issued: 'Jun 2025',
    credentialId: 'S77264-250622-NAS',
  },
];

export const TOOLKIT_SPEC = [
  { label: 'Languages', value: 'Python, SQL (MySQL), R, C++' },
  { label: 'Data & Cloud', value: 'Snowflake, dbt, AWS, Apache Airflow, Snowpark, Fivetran, Databricks' },
  { label: 'AI Tooling', value: 'Snowflake Cortex, Cortex-Code, Claude AI, GitHub Copilot, OpenAI Whisper' },
  { label: 'BI & Reporting', value: 'Streamlit, Power BI (basic)' },
  { label: 'Practices & VCS', value: 'ELT/ETL, Data Modeling, Data Quality, CI/CD, SQL Optimization, Git, GitHub, Bitbucket' },
];

export const BACKGROUND_ITEMS = [
  {
    title: 'PES University (2020 – 2024)',
    detail: 'B.Tech in Computer Science & Engineering · CGPA: 8/10',
  },
  {
    title: 'En-Ai-Bled Hackathon — 1st Place',
    detail: 'Awarded 1st place and ₹1 Lakh prize in BT Group’s 36-hour hackathon.',
  },
  {
    title: 'Datathon 1.0 (GDSC) — 1st Runner-up',
    detail: 'Placed 2nd in Google Developer Student Club’s data science competition.',
  },
  {
    title: 'MRD Scholarship & Teaching Assistant',
    detail: 'Merit scholarship recipient at PES University and Teaching Assistant for Python.',
  },
];

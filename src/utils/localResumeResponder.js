import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export function getLocalResumeReply(question) {
  const q = question.toLowerCase();

  if (/(certif|snowpro|aws|fivetran|coco|badge)/.test(q)) {
    const list = CERTIFICATIONS.map((c) => `• ${c.name} (${c.issuer}, ${c.issued})`).join('\n');
    return `Varun holds ${CERTIFICATIONS.length} verified certifications:\n${list}`;
  }

  if (/(snowflake|dbt|airflow|step functions|phdata|experience|work|job|sql|migration)/.test(q)) {
    const current = EXPERIENCES[0];
    return `Varun is an ${current.role} at ${current.company} (${current.period}). Key highlights:\n• Migrated legacy R scripts & on-prem SQL Server logic into 200+ governed dbt models on Snowflake (5x faster runtime).\n• Retired 50+ legacy DB objects into modular dbt models with YAML schema docs & data quality tests.\n• Orchestrates pipelines with Apache Airflow DAGs and AWS Step Functions (QA to production promotion), using GitHub Copilot, Claude, and Snowflake Cortex.`;
  }

  if (/(intern|logituit|whisper|voice|subtitle|ott)/.test(q)) {
    const intern = EXPERIENCES[1];
    return `During his ${intern.role} tenure at ${intern.company} (${intern.period}), Varun built automated subtitle generation using OpenAI's Whisper model for an OTT platform and developed AI voice-over & voice cloning features across multiple regional languages.`;
  }

  if (/(project|github|repo|groww|rally|mcp|hackathon|en-ai-bled)/.test(q)) {
    const repos = PROJECTS.filter((p) => p.repoUrl)
      .map((p) => `• ${p.title}: ${p.subtitle} (${p.repoUrl})`)
      .join('\n');
    return `Featured open-source repositories & highlights:\n${repos}\n• En-Ai-Bled Hackathon Winner: 1st Place & ₹1 Lakh prize (BT Group 36-hr hackathon)\n• Enterprise R & SQL Server → Snowflake Migration (200+ dbt models, 5x faster runtime)`;
  }

  if (/(skill|stack|tech|python|tool|bi|streamlit|databricks)/.test(q)) {
    return SKILL_GROUPS.map((g) => `• ${g.category}: ${g.items.join(', ')}`).join('\n');
  }

  if (/(educat|college|pes|degree|cgpa|award|scholarship|datathon|ta|teaching)/.test(q)) {
    const awards = ACHIEVEMENTS.map((a) => `• ${a.title}: ${a.detail}`).join('\n');
    return `Education: ${EDUCATION.degree} at ${EDUCATION.school} (${EDUCATION.period}, CGPA: ${EDUCATION.cgpa}).\n\nAchievements:\n${awards}`;
  }

  if (/(contact|email|linkedin|github|hire|reach|resume|cv)/.test(q)) {
    return `You can reach Varun directly at:\n• Email: ${PROFILE.email}\n• LinkedIn: ${PROFILE.linkedin}\n• GitHub: ${PROFILE.github}\n• Resume PDF: Use the "Download Resume" button in the header or footer.`;
  }

  return `${PROFILE.summary}\n\nTry asking about his Snowflake & dbt migration at phData, his 6 certifications, open-source projects (groww-harvesting, rally-mcp-server), education, or contact links.`;
}

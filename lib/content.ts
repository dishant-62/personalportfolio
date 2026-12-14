export const profile = {
  name: "Dishant Rathi",
  role: "Technical Associate",
  company: "GSK",
  location: "Bengaluru, India",
  joined: "26 August 2024",
  email: "dishantrathi0627@gmail.com",
  resume: "/Dishant_Rathi_Resume_Final.pdf",
  linkedin: "https://www.linkedin.com/in/dishantrathi02/",
  github: "https://github.com/dishant-62",
};

export const projects = [
  {
    number: "01",
    name: "MoveInSync Intelligence Layer",
    category: "Agentic AI · Mobility analytics · 2026",
    summary: "Designed an agentic AI intelligence layer to detect KPI anomalies, investigate root causes and recommend actions.",
    details: [
      "Built around a four-stage reasoning framework: Sense, Understand, Act and Prove.",
      "Demonstrated decision support for 146 employees across three routes, identifying two vendors responsible for 81% of SLA deterioration.",
    ],
    stack: ["Agentic AI", "Root-cause analysis", "Outcome tracking"],
  },
  {
    number: "02",
    name: "Reusable GenAI Framework",
    category: "GSK · Enterprise AI",
    summary: "Contributed to a reusable Python-based GenAI framework adopted as a standard for enterprise development.",
    details: [
      "Integrated agentic memory and context management, knowledge graphs, RAG, evaluation and observability.",
      "Powered more than five production-ready applications and reduced development lead time by approximately 35%.",
    ],
    stack: ["Python", "RAG", "Agentic AI", "Observability"],
  },
  {
    number: "03",
    name: "Azure Self-Audit Dashboard",
    category: "GSK · Cloud automation",
    summary: "Built and maintained Python automation for an organization-wide dashboard covering more than 15,000 Azure resources.",
    details: [
      "Created 30+ scripts capturing eight or more critical audit signals, including private endpoints and diagnostic settings.",
      "Improved script performance by 75% through parallel processing.",
    ],
    stack: ["Python", "Azure", "Parallel processing"],
  },
  {
    number: "04",
    name: "Personal Finance",
    category: "Personal tool · Local-only",
    summary: "A private budget and spending tracker that keeps financial data on the user's own machine.",
    details: [
      "Monthly and category budgets, plus daily, weekly and monthly spend rollups.",
      "Merchant-based categorization and read-only, allowlisted email import.",
    ],
    stack: ["Python", "Streamlit", "SQLite"],
  },
  {
    number: "05",
    name: "Happiness Index",
    category: "Personal tool · Local-only",
    summary: "A wellbeing tracker for noticing patterns in everyday life, without sending personal data to the cloud.",
    details: [
      "Daily check-ins and weekly WHO-5 and UCLA-3 reflections across seven domains.",
      "Correlation-based insights appear after 21 or more days of recorded check-ins.",
    ],
    stack: ["Python", "Streamlit", "SQLite"],
  },
  {
    number: "06",
    name: "Document Ingestion",
    category: "Educational build · Local-only",
    summary: "A document ingestion and vector-index validation pipeline built as an educational project.",
    details: [
      "Extracts text from PDF, DOCX and UTF-8 TXT files with source metadata.",
      "Creates deterministic, tokenizer-aware chunks for downstream indexing.",
    ],
    stack: ["Python", "LangChain", "ChromaDB"],
  },
];

export const experience = {
  focus: ["Generative AI", "Agentic AI", "Azure", "Python", "Full-stack engineering"],
  contributions: [
    "Contributed to a reusable GenAI framework supporting 5+ production-ready applications and reducing development lead time by approximately 35%.",
    "Built 30+ Azure automation scripts for a self-audit dashboard spanning 15,000+ resources, improving script performance by 75%.",
    "Developed a LangChain-based FinOps AI agent to identify idle or costly Azure resources and recommend decommissioning actions.",
    "Own a private endpoint remediation pipeline addressing security gaps across 6,000+ Azure resources in seven business units and eight nodes across three environments.",
    "Developed React, JavaScript and TypeScript interfaces integrated with Node.js and Python backend services through REST APIs.",
  ],
  bronzeAwards: 3,
  aheadTogetherAwards: 1,
};

export const education = {
  degree: "B.Tech · Electronics & Communication Engineering",
  school: "Malaviya National Institute of Technology Jaipur",
  cgpa: "8.17",
  secondarySchool: "Jawahar Navodaya Vidyalaya",
  classXII: "93.6%",
  classX: "93%",
};

export const campus = {
  role: "Marketing Secretary & Advisor",
  sponsorship: "Approximately ₹25 lakh",
  event: "Red Bull Off The Roof Tour featuring Mithoon",
};

export const athletics = [
  { level: "National level", detail: "Athletics · U-14" },
  { level: "Regional level", detail: "Handball" },
];

export const currentFocus = ["Generative AI", "RAG", "LangGraph", "Multi-agent systems", "Azure AI", "Python"];

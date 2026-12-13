export const profile = {
  name: 'Yousef Rashad',
  role: 'AI & ML Engineer and MSc Researcher in Computer Engineering',
  location: 'Based in Egypt',
  availability: 'Open to remote roles and relocation',
  email: 'yousefmrashad@proton.me',
  linkedin: 'https://linkedin.com/in/yousefmrashad',
  github: 'https://github.com/yousefmrashad'
};

export const experience = {
  title: 'CyberDefenders',
  meta: 'September 2025 to February 2026 · AI and Automation Engineer',
  detail:
    'I worked at CyberDefenders from September 2025 to February 2026 as an AI and Automation Engineer, contributing to production AI systems, including agentic workflows, and to cloud automation for a cybersecurity training platform. I was responsible for the full lifecycle of these initiatives, from research and evaluation through architectural design and implementation.'
};

export const heroFacts = [
  { label: 'Education', value: 'BSc 4.0 GPA with Honours, MSc in progress' },
  { label: 'Focus', value: 'Autonomous and embodied AI, retrieval-augmented and agentic LLM systems, and production Python services' },
  { label: 'Availability', value: 'Based in Egypt. Remote roles or relocation, immediate start' }
];

export type Project = {
  title: string;
  meta: string;
  description: string;
  points: string[];
  tags: string[];
  href: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    title: 'Edu-RAG',
    meta: 'Retrieval service',
    description:
      'A retrieval-augmented generation service for educational content. It ingests documents and streams cited answers to questions over them.',
    points: [
      'Async ingestion with docling parsing, Celery, and RabbitMQ',
      'Hybrid vector and full-text search fused with reciprocal rank fusion',
      'TEI embeddings and reranking, with resolved citations on streamed answers'
    ],
    tags: ['FastAPI', 'PostgreSQL', 'pgvector', 'TEI'],
    href: 'https://github.com/yousefmrashad/Edu-RAG',
    linkLabel: 'View Edu-RAG on GitHub'
  },
  {
    title: 'Bookipedia',
    meta: 'BSc graduation project · Grade A+',
    description:
      'An interactive reading platform using AI, built as a graduation project with a team at Mansoura University.',
    points: [
      'Hybrid OCR pipeline for scanned documents',
      'VAE-based TTS integration for read-aloud output',
      'Early RAG pipeline with a custom granularity-balancing algorithm'
    ],
    tags: ['FastAPI', 'Weaviate', 'LangChain'],
    href: 'https://github.com/bookipedia/ai-server',
    linkLabel: 'View Bookipedia on GitHub'
  },
  {
    title: 'ScreenSeekeR',
    meta: 'Visual grounding utility',
    description:
      'A Python automation utility for visual grounding. It takes a natural language description and locates the matching element on screen using a vision language model.',
    points: [
      'Accepts a natural language description of a screen element',
      'Uses a vision language model to find the element on screen'
    ],
    tags: ['Gemini API', 'Pydantic', 'PyAutoGUI'],
    href: 'https://github.com/yousefmrashad/screenseeker',
    linkLabel: 'View ScreenSeekeR on GitHub'
  }
];

export const background = [
  {
    title: 'MSc in Computer Engineering',
    institution: 'Mansoura University',
    detail:
      'Pre-master’s diploma completed. Research direction: world modeling, representation learning, embodied and autonomous systems.',
    subline:
      'Coursework seminar: Explainable AI in Autonomous Driving, a literature synthesis into a taxonomy of explainability methods, presented and evaluated against multimodal, foundation-model-driven directions.'
  },
  {
    title: 'BSc in Computer and Systems Engineering',
    institution: 'Mansoura University · 2024',
    detail: '4.0 GPA with Honours.',
    subline:
      'Graduation project: Bookipedia, an interactive reading platform using AI, completed with an A+.'
  }
];

export const skillGroups = [
  {
    title: 'Backend and data',
    skills: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Celery', 'RabbitMQ']
  },
  {
    title: 'AI and retrieval',
    skills: ['LLM applications', 'RAG architectures', 'pgvector', 'Weaviate', 'LangChain', 'TEI embeddings and reranking']
  },
  {
    title: 'ML and research',
    skills: ['PyTorch in research and coursework', 'Scikit-learn', 'Fine-tuning and quantization', 'Literature synthesis']
  }
];

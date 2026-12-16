export const profile = {
  name: 'Yousef Rashad',
  lede: "Building AI-powered systems is the work my hands know best. World modeling and embodied systems are where my research is headed. I bring engineering rigor and academic depth, and",
  ledeAsk: "I'm looking for opportunities where I can put both to use on novel problems.",
  role: 'AI & ML Engineer and MSc Researcher',
  location: 'Based in Egypt',
  availability: 'Open to remote roles and relocation',
  email: 'yousefmrashad@proton.me',
  linkedin: 'https://linkedin.com/in/yousefmrashad',
  github: 'https://github.com/yousefmrashad'
};

export const experience = {
  title: 'CyberDefenders',
  role: 'AI and Automation Engineer',
  meta: 'September 2025 to February 2026',
  detail:
    'I worked at CyberDefenders from September 2025 to February 2026 as an AI and Automation Engineer, contributing to production AI systems, including agentic workflows, and to cloud automation for a cybersecurity training platform. I was responsible for the full lifecycle of these initiatives, from research and evaluation through architectural design and implementation.'
};

export const heroFacts = [
  { label: 'Education', value: 'BSc 4.0 GPA with Honours, MSc candidate focusing on AI and deep learning' },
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
    institution: 'Mansoura University · Ongoing',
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
    skills: ['Python', 'Rust Fundamentals', 'FastAPI', 'REST APIs', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Celery', 'RabbitMQ']
  },
  {
    title: 'AI and retrieval',
    skills: ['LLM applications', 'RAG architectures', 'LangGraph', 'LangChain', 'Hugging Face Transformers', 'pgvector', 'Weaviate', 'TEI embeddings and reranking']
  },
  {
    title: 'ML and deep learning',
    skills: ['Advanced deep learning with PyTorch', 'Fine-tuning and quantization', 'Hugging Face ecosystem', 'Statistical machine learning', 'Scikit-learn']
  },
  {
    title: 'Cloud and infrastructure',
    skills: ['AWS', 'Infrastructure as code (Pulumi)', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'Linux']
  }
];

export type Certification = {
  title: string;
  meta: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: 'PyTorch for Deep Learning Professional Certificate',
    meta: 'DeepLearning.AI / Coursera · Aug 2026',
    href: 'https://coursera.org/verify/professional-cert/JL20UCXHJRZB'
  },
  {
    title: 'Deep Learning Specialization',
    meta: 'DeepLearning.AI / Coursera · Sep 2023',
    href: 'https://www.coursera.org/account/accomplishments/specialization/JGQQENEUHUQU'
  },
  {
    title: 'Machine Learning Specialization',
    meta: 'DeepLearning.AI / Coursera · May 2023',
    href: 'https://www.coursera.org/account/accomplishments/specialization/7R9DMF83DJ2Q'
  },
  {
    title: 'Introduction to Containers with Docker, Kubernetes & OpenShift',
    meta: 'IBM / Coursera · Apr 2025',
    href: 'https://www.coursera.org/account/accomplishments/verify/15ECKG7IS5SV'
  },
  {
    title: 'IELTS',
    meta: 'Band 8.0 · English proficiency'
  }
];

export const toyingProjects: Project[] = [
  {
    title: 'ydlx',
    meta: 'Side project · Python CLI · PyPI',
    description:
      'An interactive terminal dashboard and downloader built on yt-dlp, replacing raw parameter strings with guided menus, universal codec presets, and smart output routing.',
    points: [
      'Interactive dashboard for metadata, resolution choice, audio extraction, subtitles, and browser-cookie sources',
      'Universal MP4 preset (H.264 + AAC), SponsorBlock skipping, and separate audio and video download folders',
      'Published on PyPI for Python 3.11+; pytest, Ruff, and basedpyright checks in CI on Linux and Windows'
    ],
    tags: ['Python', 'yt-dlp', 'Rich', 'PyPI'],
    href: 'https://github.com/yousefmrashad/ydlx',
    linkLabel: 'View ydlx on GitHub'
  },
  {
    title: 'price-frontier',
    meta: 'Side project · Python CLI',
    description:
      'Cache-aware blended dollar-per-million-token pricing for OpenRouter models and providers, collapsing prompt, completion, and cache rates into one comparable number.',
    points: [
      'Parameterized blend for cache-hit rate, cache-write share, and output ratio, with provider-level deltas against the model headline price',
      'Table, JSON, and interactive cost-versus-throughput plot with the Pareto frontier drawn over live endpoint stats',
      '70+ network-free tests covering the blend arithmetic, percentile parsing, and intelligence-index discovery'
    ],
    tags: ['Python', 'OpenRouter', 'CLI'],
    href: 'https://github.com/yousefmrashad/price-frontier',
    linkLabel: 'View price-frontier on GitHub'
  },
  {
    title: 'scholar-pdf-porter',
    meta: 'Side experiment · Vibe-coded · Python patcher',
    description:
      'An automated Python patcher that ports the official Google Scholar PDF Reader extension from Chromium to Firefox-based browsers, without containing or distributing Google’s proprietary code.',
    points: [
      'Manifest adjustments, scripting API bypasses, and dynamic origin mapping applied programmatically with regex and heuristics',
      'Blocking header listener intercepts PDF navigations and redirects them to the custom reader before the built-in Firefox viewer takes over',
      'Injected IndexedDB helper adds a persistent local paper library with drag-and-drop and recursive folder import'
    ],
    tags: ['Python', 'JavaScript', 'IndexedDB', 'Firefox'],
    href: 'https://github.com/yousefmrashad/scholar-pdf-porter',
    linkLabel: 'View scholar-pdf-porter on GitHub'
  },
  {
    title: 'wlmount',
    meta: 'Side experiment · Vibe-coded · Shell script',
    description:
      'A bash utility that automates cryptsetup decryption, LVM activation, and mounting of LUKS-encrypted drives inside WSL2.',
    points: [
      'LUKS partition auto-detection with LVM physical and logical volume discovery inside the encrypted container',
      'Skips all ownership changes on system and boot drives, and prompts before recursive permission changes on data partitions',
      'Clean teardown unmounts the filesystem, deactivates LVM groups, and closes the LUKS mapper before detaching the disk'
    ],
    tags: ['Shell', 'WSL2', 'LUKS', 'LVM'],
    href: 'https://github.com/yousefmrashad/wlmount',
    linkLabel: 'View wlmount on GitHub'
  }
];

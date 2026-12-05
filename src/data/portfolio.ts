export const projects = [
  {
    id: '01',
    title: 'DFU Detection & Severity Classification',
    subtitle: 'Medical imaging with Vision-Language Models',
    description:
      'Diabetic Foot Ulcer detection and severity classification grading with Vision-Language Models. Combines image segmentation with VLM reasoning to classify wound severity, enabling early clinical intervention.',
    tags: ['VLM', 'PyTorch', 'Segment Anything', 'BLIP-2', 'OpenCV', 'Python'],
    metrics: [
      { label: 'Task', value: 'Medical CV' },
      { label: 'Modality', value: 'Vision + LLM' },
      { label: 'Impact', value: 'Clinical AI' },
    ],
    accent: '#00FF87',
    year: '2026',
    link: '#',
    github: 'https://github.com/adhi1702/DFU-Detection-and-Severity-Classification-with-VLM',
  },
  {
    id: '02',
    title: 'Endgame — Chess Review Platform',
    subtitle: 'Engine-backed game analysis with move classifications',
    description:
      'A local chess game review platform built with React, FastAPI, and PostgreSQL. Imports PGN games, runs Stockfish analysis jobs, and labels every move from Best to Blunder, with heuristic labels for Brilliant, Great, Book and Miss moves. Includes Google sign-in, game history, move navigation, and Chess.com sync.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Stockfish', 'Celery', 'Redis'],
    metrics: [
      { label: 'Engine', value: 'Stockfish' },
      { label: 'Analysis', value: 'Move classification' },
      { label: 'Stack', value: 'Full stack' },
    ],
    accent: '#00D1FF',
    year: '2026',
    link: 'https://chess-review-endgame.vercel.app/',
    github: 'https://github.com/adhi1702/Endgame---A-Chess-Review-Application-using-Stockfish-19',
  },
  {
    id: '03',
    title: 'AI Document Intelligence Agent RAG System',
    subtitle: 'RAG-based document QA pipeline',
    description:
      'Intelligent document understanding agent powered by Retrieval-Augmented Generation. Ingests PDFs and unstructured documents, builds a vector store, and answers natural language queries with source citations.',
    tags: ['NEXT.js', 'gemini-embedding-001', 'LlamaIndex', 'Python', 'RAG'],
    metrics: [
      { label: 'Approach', value: 'RAG' },
      { label: 'Sources', value: 'Multi-doc' },
      { label: 'Output', value: 'Cited answers' },
    ],
    accent: '#FF6B6B',
    year: '2026',
    link: 'https://ai-document-intelligence-agent-rag.vercel.app/',
    github: 'https://github.com/adhi1702/AI-Document-Intelligence-Agent-RAG-based-',
  },
  {
    id: '04',
    title: 'Criminal Suspects Face Generation',
    subtitle: 'Fine-tuned Stable Diffusion for suspect profiling',
    description:
      'This project leverages a fine-tuned Stable Diffusion model to generate facial images based on textual descriptions. It is specifically trained to create detailed suspect profiles, making it useful for criminal investigations and visualization of suspect descriptions.',
    tags: ['Stable Diffusion', 'PyTorch', 'Transformers', 'Diffusers', 'Python', 'Text-to-Image'],
    metrics: [
      { label: 'Architecture', value: 'Stable Diffusion' },
      { label: 'Features', value: 'Text-to-Image Generation' },
      { label: 'Domain', value: 'Computer Vision' },
    ],
    accent: '#FFB800',
    year: '2025',
    link: '#',
    github: 'https://github.com/adhi1702/Synthetic-Criminal-Suspect-Face-Generation',
  },
];

export const skills = [
  {
    category: 'ML & Deep Learning',
    items: [
      { name: 'PyTorch', level: 95 },
      { name: 'TensorFlow / Keras', level: 85 },
      { name: 'Hugging Face', level: 90 },
      { name: 'scikit-learn', level: 95 }
    ],
  },
  {
    category: 'Data & Infrastructure',
    items: [
      { name: 'Python', level: 97 },
      { name: 'SQL', level: 88 },
      { name: 'Docker', level: 82 },
      { name: 'AWS', level: 80 },
    ],
  },
  {
    category: 'Research & Analysis',
    items: [
      { name: 'LLM Fine-tuning', level: 88 },
      { name: 'Statistical Modeling', level: 92 },
      { name: 'NLP / NLU', level: 87 },
      { name: 'Computer Vision', level: 80 }
    ],
  },
];

export const marqueeItems = [
  'NEURAL NETWORKS',
  'TRANSFORMERS',
  'RAG SYSTEMS',
  'TIME SERIES',
  'NLP',
  'COMPUTER VISION',
  'MLOps',
  'DATA PIPELINES',
  'A/B TESTING',
  'CAUSAL INFERENCE',
  'REINFORCEMENT LEARNING',
  'FEATURE ENGINEERING',
  'LAMBDA',
  'API GATEWAY',
  'S3',
  'DYNAMODB'
];

export const about = {
  intro:
    'I build AI-powered products end to end: FastAPI and SQL back ends, LLM agents that query data in plain English, and Angular interfaces that show model outputs clearly. Also interested in medical imaging, VLMs, and RAG pipelines.',
  bio: "I am Adhithyaa Sabareeswaran, a Trainee Developer at Straive and a B.Tech CSE (AI & ML) graduate from SRMIST. I build the full path of AI products, from Python FastAPI services and SQL databases to LangGraph agents and Angular dashboards. Earlier, as a Machine Learning Intern at VCodez, I built and tested deep learning models with TensorFlow and PyTorch, and I have applied deep learning to problems like detecting diabetic foot ulcers with vision-language models.",
  location: 'Tamil Nadu, India',
  available: true,
  experience: [
    {
      role: 'Trainee Developer',
      company: 'Straive',
      period: 'Sep 2026 – Present',
      description:
        'Building the full stack of AI-powered products: Python FastAPI services and SQL databases, LangGraph agents that answer plain-English questions from data, and Angular components, services and dashboards connected to those APIs.',
    },
    {
      role: 'Python AI Developer Intern',
      company: 'Straive',
      period: 'Apr 2026 – Sep 2026',
      description:
        'Built Angular components and services connected to backend APIs, and an admin dashboard with reusable statistic cards for Total, Active and Disabled Users, plus a user management table showing roles and employee details.',
    },
    {
      role: 'Machine Learning Intern',
      company: 'VCodez',
      period: 'Jan 2025 – Apr 2025',
      description:
        'Designed, fine-tuned and tested deep learning models with TensorFlow and PyTorch, handled data preprocessing and feature engineering, and debugged model deployment issues to integrate with production pipelines.',
    },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science Engineering (AI & ML)',
      institution: 'SRM Institute of Science and Technology (SRMIST)',
      period: 'Sep 2022 – May 2026',
    },
  ],
};
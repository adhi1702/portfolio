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
    title: 'Hand Tracking & Gesture Recognition',
    subtitle: 'Touchless UI with real-time computer vision',
    description:
      'Real-time hand landmark tracking and gesture recognition system for touchless user interfaces. Uses MediaPipe and custom gesture classifiers to enable mouse-free interaction via webcam.',
    tags: ['MediaPipe', 'OpenCV', 'Python', 'TensorFlow', 'Computer Vision'],
    metrics: [
      { label: 'Gestures', value: '10+' },
      { label: 'Inference', value: 'Real-time' },
      { label: 'Input', value: 'Webcam only' },
    ],
    accent: '#7B61FF',
    year: '2023',
    link: '#',
    github: 'https://github.com/adhi1702/Hand-Tracking-and-Gesture-Recognition-for-Touchless-UI',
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
    'I build AI systems that span medical imaging, NLP, and multimodal intelligence — turning research ideas into working models. Currently focused on VLMs, RAG pipelines, and real-world health AI.',
  bio: "I am Adhithyaa Sabareeswaran, a Machine Learning Engineer and Data Scientist passionate about applying deep learning to problems that matter — from detecting diabetic foot ulcers with vision-language models to identifying depression patterns in speech. I love building end-to-end AI systems.",
  location: 'Tamil Nadu, India',
  available: true,
  experience: [
    {
      role: 'Python AI Develooper',
      company: 'Straive',
      period: '2026 – Present',
      description: 'Building AI systems for various clients with Python and AWS Services.',
    },
    {
      role: 'Software Intern',
      company: 'Cloudwave INC',
      period: '2026',
      description: 'Worked on building and deploying software solutions to production with AWS Services.',
    },
    {
      role: 'Machine Learning Intern',
      company: 'VCodez',
      period: '2025',
      description: 'Worked on building and deploying machine learning models to production.',
    },
  ],
};

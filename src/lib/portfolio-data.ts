import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';

export const portfolioData = {
  name: 'Om Prakash Mishra',
  title: 'Remote Backend Engineer | MLOps | Data Science',
  // Persona details: edit to match your real setup.
  basecamp: {
    location: 'Lucknow, India · weekends in the Himalayas',
    coordinates: '26.85° N, 80.95° E',
    elevation: 'Desk at 123m · trails up to 4,590m',
    uplink: 'Fibre at home · 4G + offline dev env on the trail',
    status: 'Open to remote backend / MLOps roles',
  },
  about:
    "Motivated Data Scientist and Backend Engineer pursuing an MSc in Information Technology at BBAU. Experienced in building and deploying ML/AI models for anomaly detection, advanced classification, and NLP pipelines using Python, Scikit-learn, TensorFlow, and PyTorch. Hands-on expertise in MLOps, cloud-native systems architecture, and production-ready AI application deployment on Google Cloud Platform (GCP) and Vertex AI.",
  // Persona placeholders: replace with your real climbs. season 'Planned' renders as a faded peak.
  climbs: [
    { peak: 'Kedarkantha', region: 'Garhwal, Uttarakhand', elevation: 3810, season: 'Winter', grade: 'Snow trek', note: 'Pre-dawn summit push through knee-deep snow.' },
    { peak: 'Hampta Pass', region: 'Pir Panjal, Himachal', elevation: 4270, season: 'Monsoon', grade: 'Pass crossing', note: 'Green Kullu valley to the stark Spiti desert in a day.' },
    { peak: 'Pangarchulla', region: 'Nanda Devi range', elevation: 4590, season: 'Spring', grade: 'Snow & boulder ridge', note: 'Long summit day with Nanda Devi on the horizon.' },
    { peak: 'Stok Kangri (next)', region: 'Ladakh', elevation: 6153, season: 'Planned', grade: 'Glaciated 6000er', note: 'Next objective: first 6,000m peak.' },
  ],
  projects: [
    {
      name: 'CortexOps',
      elevation: 'Grade V',
      description:
        'Vendor-neutral Operational Decision Support Platform. Transforms operational evidence into structured, AI-generated Situation Reports that reduce Time to Understanding (TTU) during production incidents.',
      images: [],
      skills: ['Go', 'React', 'Python', 'PostgreSQL', 'Docker', 'OpenTelemetry', 'gRPC'],
      demoUrl: '',
      sourceUrl: 'https://github.com/Ommishra2/CortexOps',
      dataAiHint: 'operational decision support platform'
    },
    {
      name: 'RAG Application - MongoDB Atlas',
      elevation: 'Grade IV',
      description:
        'Architected an end-to-end Retrieval-Augmented Generation pipeline using MongoDB Atlas Vector Search, achieving ~60% improvement in semantic query relevance.',
      images: [],
      skills: ['Python', 'MongoDB Atlas', 'Transformer Models', 'NLP', 'GCP Vertex AI'],
      demoUrl: '',
      sourceUrl: '',
      dataAiHint: 'AI integration'
    },
    {
      name: 'MealEase',
      elevation: 'Grade IV',
      description:
        'A full-stack web application with recipe search, meal planning calendar, and nutritional analytics. Integrated REST APIs and client-side data-fetching patterns.',
      images: [
        '/images/mealease-1.png',
        '/images/mealease-2.png',
        '/images/mealease-3.png',
        '/images/mealease-4.png',
      ],
      skills: ['React', 'Node.js', 'Express', 'TypeScript'],
      demoUrl: 'https://meal-ease.vercel.app/',
      sourceUrl: 'https://github.com/Ommishra2/MealEase',
      dataAiHint: 'analytics dashboard'
    },
    {
      name: 'CareerCompass',
      elevation: 'Grade III',
      description:
        'A tool to navigate and guide career paths.',
      images: [],
      skills: ['TypeScript', 'React'],
      demoUrl: '',
      sourceUrl: 'https://github.com/Ommishra2/CareerCompass',
      dataAiHint: 'career guidance'
    }
  ],
  skills: [
    { name: 'Python & FastAPI', category: 'Backend & Data', proficiency: 95 },
    { name: 'Node.js & TypeScript', category: 'Backend & Data', proficiency: 85 },
    { name: 'Databases (PostgreSQL, MongoDB Atlas)', category: 'Backend & Data', proficiency: 90 },
    { name: 'Machine Learning (PyTorch, Scikit-learn)', category: 'AI & MLOps', proficiency: 88 },
    { name: 'MLOps (GCP, Vertex AI, Docker)', category: 'AI & MLOps', proficiency: 85 },
    { name: 'NLP & RAG', category: 'AI & MLOps', proficiency: 85 },
    { name: 'Cloud & DevOps (Kubernetes, CI/CD)', category: 'Cloud & Frontend', proficiency: 80 },
    { name: 'React & Tailwind CSS', category: 'Cloud & Frontend', proficiency: 90 },
  ],
  // Persona placeholder: replace with your real kit.
  alpineKit: [
    { item: 'Mountaineering boots + crampons', spec: 'Snow slopes and glacier approaches', weight: '2.4 kg' },
    { item: 'Ice axe', spec: 'Self-arrest on steep snow', weight: '0.5 kg' },
    { item: 'Laptop + 20,000mAh powerbank', spec: 'Async work from teahouses', weight: '1.9 kg' },
    { item: 'Down jacket + shell', spec: 'Pre-dawn starts below -10°C', weight: '1.1 kg' },
    { item: 'Headlamp + first-aid kit', spec: 'Alpine starts and the unexpected', weight: '0.4 kg' },
  ],
  exploring: [
    'Designing robust MLOps pipelines on Vertex AI',
    'Orchestrating microservices with FastAPI',
    'LLM fine-tuning for domain-specific NLP (Finance)',
    'Implementing real-time streaming anomaly detection',
  ],
  certifications: [
    { name: 'Claude with GCP Vertex AI', issuer: 'Anthropic × Google', status: 'Completed' },
    { name: 'React Bootcamp', issuer: '-', status: 'Completed' },
    { name: 'GCP Fundamentals', issuer: 'Google Cloud', status: 'In Progress' },
  ],
  contact: {
    email: 'ommishra458@gmail.com',
  },
  education: [
    {
      degree: 'MSc Information Technology',
      institution: 'Babasaheb Bhimrao Ambedkar University (BBAU)',
      period: '2025 – 2027',
    },
    {
      degree: 'BSc Computer Science',
      institution: 'Gangadhar Meher University (GMU)',
      period: '2021 – 2024',
    },
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com/Ommishra2', icon: Github },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/om-prakash-mishra-b20766201', icon: Linkedin },
    { name: 'Twitter', url: 'https://x.com/OMPRAKASHM74960', icon: Twitter },
    { name: 'Instagram', url: 'https://www.instagram.com/om.1205_?igsh=MWplN3lhYno5cWJ2MQ==', icon: Instagram },
  ],
};

export type PortfolioData = typeof portfolioData;
export type Project = typeof portfolioData.projects[0];
export type Skill = typeof portfolioData.skills[0];

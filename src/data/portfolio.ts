import crystalProfilePhoto from '../../assets/crystal.jpg';
import crystalResumeFile from '../../assets/Crystal_Updated_Resume_100226_260727_122733.pdf?url';
import servicenowCsaLogo from '../../certification/servicenow_csa.png';
import servicenowCadLogo from '../../certification/servicenow_cad.png';
import jiraCertificationLogo from '../../certification/jira.png';
import awsSolutionsArchitectLogo from '../../certification/aws_solutions_architect.png';
import awsCloudPractitionerLogo from '../../certification/aws_cloud_practitioner.png';

/**
 * Central editable content file for Crystal Darling's portfolio.
 *
 * Update links, image paths, project details, career journey items, and
 * certification verification URLs right here — every section updates automatically.
 *
 * The profile portrait is imported from assets/. Event images can be placed in
 * `public/images/` and referenced as `"/images/your-file.jpg"`.
 */

export interface SocialLinks {
  linkedin: string;
  github: string | null;
  medium: string | null;
  email: string | null;
}

export interface ProfileData {
  name: string;
  monogram: string;
  roleLabel: string;
  tagline: string;
  headline: string;
  intro: string;
  location: string;
  availability: string;
  profileImageUrl: string | null;
  profileImageAlt: string;
  resumeUrl: string | null;
  social: SocialLinks;
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: 'cpu' | 'users' | 'sparkles' | 'book';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'brain' | 'code' | 'wrench' | 'cloud' | 'database';
  accent: 'violet' | 'blue' | 'slate';
  skills: string[];
}

export type ProjectCategory = 'All' | 'Agentic AI' | 'RAG & Research' | 'Automation' | 'Learning';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  details: string;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  status: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  imageUrl: string | null;
  imageAlt: string;
  aspectClass?: string;
  pattern: 'grid' | 'orbits' | 'bars' | 'spark' | 'dots';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface ProfessionalExperienceItem {
  id: string;
  title: string;
  company: string | null;
  employmentType: string;
  period: string;
  duration: string;
  location: string | null;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuerCode: string;
  logoUrl?: string;
  accent: 'violet' | 'blue' | 'indigo' | 'slate';
  issueDate: string | null;
  credentialUrl: string | null;
}

export interface SpeakingItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  icon: 'mic' | 'users' | 'award' | 'message' | 'heart';
  imageUrl: string | null;
  imageAlt: string;
}

export interface MediumArticle {
  title: string;
  publishedAt: string;
  description: string;
  url: string;
  imageUrl: string;
}

export const PORTFOLIO_PROFILE: ProfileData = {
  name: 'Crystal Darling',
  monogram: 'CD',
  roleLabel: 'AI Engineer | Community Leader | Technical Speaker',
  tagline: 'Building with AI. Leading Communities. Creating Impact.',
  headline: 'Building Intelligent Solutions. Empowering Communities. Shaping the Future with AI.',
  intro:
    'Building intelligent solutions, exploring emerging AI technologies, and creating opportunities through technology communities.',
  location: 'Chennai, India',
  availability: 'Available for collaborations & speaking',
  profileImageUrl: crystalProfilePhoto,
  profileImageAlt: 'Portrait of Crystal Darling, AI Engineer and Community Leader',
  resumeUrl: crystalResumeFile,
  social: {
    linkedin: 'https://www.linkedin.com/in/crystal-darling-0672171a4/',
    github: 'https://github.com/CrystalDarling2000',
    medium: 'https://medium.com/@crystaldarling.b2000',
    email: null, // Replace with your email, e.g. "hello@example.com"
  },
};

export const ABOUT_SECTION = {
  heading: 'Professional Summary',
  paragraphs: [
    'I’m Crystal Darling, an AI and technology enthusiast pursuing M.Tech in Computer Science at SRM Institute of Science and Technology.',
    'I have experience in IT, automation, AI engineering, and building intelligent applications. My interests include Generative AI, Agentic AI, RAG, Multi-Agent Systems, and emerging AI development tools.',
    'As the Lead Organizer of AI Geeks Chennai, I build technology communities through meetups, workshops, hackathons, and collaborative learning opportunities. I also contribute as a speaker, mentor, and jury member at technology events.',
  ],
  highlights: [
    {
      title: 'AI Engineering',
      description: 'Exploring LLM, RAG, Agentic AI, and multi-agent approaches to practical problems.',
      icon: 'cpu',
    },
    {
      title: 'Community Leadership',
      description: 'Leading AI Geeks Chennai through meetups, workshops, hackathons, and collaboration.',
      icon: 'users',
    },
    {
      title: 'Technology Innovation',
      description: 'Connecting ServiceNow, workflow automation, and emerging AI capabilities.',
      icon: 'sparkles',
    },
    {
      title: 'Continuous Learning',
      description: 'Pursuing an M.Tech in Computer Science while learning and sharing with the community.',
      icon: 'book',
    },
  ] satisfies AboutHighlight[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Generative AI',
    subtitle: 'LLMs, retrieval, prompting, and agent orchestration',
    icon: 'brain',
    accent: 'violet',
    skills: [
      'LLMs',
      'RAG',
      'Agentic AI',
      'Multi-Agent Systems',
      'LangChain',
      'LangGraph',
      'MCP',
      'Prompt Engineering',
    ],
  },
  {
    id: 'development',
    title: 'Programming',
    subtitle: 'Languages and application frameworks',
    icon: 'code',
    accent: 'blue',
    skills: ['Python', 'Java', 'JavaScript', 'React', 'Next.js', 'Flutter'],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    subtitle: 'AI tools, automation, and enterprise platforms',
    icon: 'wrench',
    accent: 'slate',
    skills: [
      'Claude',
      'OpenAI Codex',
      'Google Gemini',
      'Antigravity',
      'Ollama',
      'n8n',
      'ServiceNow',
      'HubSpot',
      'Apollo.io',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Agentic AI',
  'RAG & Research',
  'Automation',
  'Learning',
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'multi-agent-research',
    title: 'Multi-Agent AI Research System',
    category: 'Agentic AI',
    shortDescription:
      'Research automation using AI agents, LangChain, search tools, and web content extraction.',
    details:
      'A research-focused project exploring how AI agents can help gather and organize information from web sources.',
    technologies: ['LangChain', 'LangGraph', 'Python', 'LLMs'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'AI Research',
  },
  {
    id: 'tripmate-ai',
    title: 'TripMate AI — Multi-Agent Travel Planner',
    category: 'Agentic AI',
    shortDescription: 'A multi-agent travel-planning project built with LangGraph.',
    details: 'Explore the project source and implementation in the public GitHub repository.',
    technologies: ['LangGraph', 'Multi-Agent AI'],
    githubUrl:
      'https://github.com/CrystalDarling2000/TripMate-AI---Multi-Agent-Travel-Planner-with-Langgraph',
    liveDemoUrl: null,
    status: 'Public Repository',
  },
  {
    id: 'rag-applications',
    title: 'RAG-Based Applications',
    category: 'RAG & Research',
    shortDescription:
      'Building intelligent knowledge retrieval and question-answering applications.',
    details:
      'Exploring retrieval-augmented generation for grounding answers in relevant source material.',
    technologies: ['Python', 'Embeddings', 'Vector Search', 'LLMs'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'RAG',
  },
  {
    id: 'llm-medical-chatbot',
    title: 'LLM Medical Chatbot',
    category: 'RAG & Research',
    shortDescription:
      'A medical chatbot project using LLMs, LangChain, Pinecone, Flask, and AWS.',
    details: 'The public repository includes the project source for this LLM chatbot.',
    technologies: ['LLMs', 'LangChain', 'Pinecone', 'Flask', 'AWS'],
    githubUrl:
      'https://github.com/CrystalDarling2000/Build-Complete-Medical-Chatbot-with-LLMs-LangChain-Pinecone-Flask-AWS',
    liveDemoUrl: null,
    status: 'Public Repository',
  },
  {
    id: 'ai-automation',
    title: 'AI-Powered Automation',
    category: 'Automation',
    shortDescription:
      'Workflow automation using n8n, Apollo.io, and CRM integrations including HubSpot.',
    details:
      'Combines workflow automation and CRM tools to streamline connected processes.',
    technologies: ['n8n', 'Apollo.io', 'HubSpot', 'APIs'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Automation',
  },
  {
    id: 'softhsm-pos-key-management',
    title: 'SoftHSM POS Key Management Microservice',
    category: 'Automation',
    shortDescription:
      'A secure key-management microservice project involving SoftHSM and Docker.',
    details:
      'Focuses on a POS key-management workflow using SoftHSM and containerization.',
    technologies: ['SoftHSM', 'Docker', 'Microservices'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Microservice',
  },
  {
    id: 'cardiovascular-disease-detection',
    title: 'Cardiovascular Disease Detection',
    category: 'RAG & Research',
    shortDescription:
      'A research-oriented project exploring retinal images and AI-based analysis.',
    details:
      'Investigates AI-based analysis of retinal images for cardiovascular disease research.',
    technologies: ['Computer Vision', 'Medical Imaging', 'AI Research'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Research',
  },
  {
    id: 'ai-learning-platform',
    title: 'AI-Powered Learning Platform',
    category: 'Learning',
    shortDescription:
      'Exploring an intelligent learning experience using modern web technologies and AI.',
    details:
      'An exploratory concept for applying AI to personalized learning experiences.',
    technologies: ['Generative AI', 'Web Development', 'EdTech'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Exploration',
  },
];

export const COMMUNITY_SECTION = {
  heading: 'Building Communities, Empowering Innovation',
  organization: 'AI Geeks Chennai',
  role: 'Founder & Lead Organizer',
  since: 'December 14, 2024',
  description:
    'Founded and lead AI Geeks Chennai, a growing technology community bringing together students, developers, professionals and AI enthusiasts to learn, collaborate and build together.',
  partners: ['IBM', 'Thoughtworks', 'YUNIQ', 'Synergech', 'Talentship'],
  milestones: [
    {
      date: 'December 2024',
      title: 'Founded AI Geeks Chennai',
      description: 'Started a community for students, developers, professionals, and AI enthusiasts.',
    },
    {
      date: null,
      title: 'Meetups, workshops & hackathons',
      description: 'Organized technical learning and build experiences, including Prompt Wars and AI Geeks Buildathon.',
    },
    {
      date: null,
      title: 'Community collaborations',
      description: 'Worked with IBM, Thoughtworks, YUNIQ, Synergech, and Talentship.',
    },
    {
      date: 'December 2026',
      title: 'AI Geeks Chennai second anniversary',
      description: 'Celebrated two years of community building and shared learning.',
    },
  ],
  exploreUrl: null as string | null, // Replace with AI Geeks Chennai website, Meetup, or LinkedIn page URL
  activities: [
    'Organizing AI and technology meetups.',
    'Building partnerships with technology companies and institutions.',
    'Hosting workshops and hackathons.',
    'Creating networking opportunities.',
    'Encouraging open-source contributions.',
    'Supporting emerging developers and women in technology.',
  ],
  gallery: [
    {
      id: 'ai-geeks-meetups',
      title: 'AI Geeks Chennai Meetups',
      subtitle: 'Regular knowledge-sharing sessions bringing the Chennai AI ecosystem together.',
      tag: 'Meetups',
      imageUrl: null,
      imageAlt: 'AI Geeks Meetups photograph placeholder',
      pattern: 'grid',
    },
    {
      id: 'prompt-war',
      title: 'Prompt Wars',
      subtitle: 'A community hackathon focused on collaborative AI building.',
      tag: 'Hackathon',
      imageUrl: null,
      imageAlt: 'Prompt War 24-Hour AI Hackathon photograph placeholder',
      pattern: 'orbits',
    },
    {
      id: 'ai-geeks-buildathon',
      title: 'AI Geeks Buildathon',
      subtitle: 'A collaborative build experience for the AI Geeks Chennai community.',
      tag: 'Flagship Event',
      imageUrl: null,
      imageAlt: 'Chennai AI Sangamam photograph placeholder',
      pattern: 'bars',
    },
    {
      id: 'anniversary-meetup',
      title: 'AI Geeks Chennai — Second Anniversary',
      subtitle: 'Celebrating the community milestone in December 2026.',
      tag: 'Milestone',
      imageUrl: null,
      imageAlt: 'AI Geeks 2nd Anniversary Meetup photograph placeholder',
      pattern: 'spark',
    },
    {
      id: 'technical-workshops',
      title: 'Technical Workshops & Community Events',
      subtitle: 'Hands-on sessions, live demos, and interactive peer learning.',
      tag: 'Workshops',
      imageUrl: null,
      imageAlt: 'Technical workshops and community events photograph placeholder',
      pattern: 'dots',
    },
  ] satisfies CommunityEvent[],
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'mtech-srm',
    degree: 'Master of Technology (M.Tech) — Computer Science',
    institution: 'SRM IST, Vadapalani Campus',
    period: 'Aug 2025 – Aug 2027',
    details: '',
  },
  {
    id: 'be-loyola-icam',
    degree: 'Bachelor of Engineering (B.E.) — Computer Science',
    institution: 'Loyola-ICAM College of Engineering and Technology',
    period: '2019 – 2023',
    details: '',
  },
];

export const PROFESSIONAL_EXPERIENCE: ProfessionalExperienceItem[] = [
  {
    id: 'synergech-associate-engineer',
    title: 'Associate Engineer',
    company: 'Synergech',
    employmentType: 'Full-time',
    period: 'Mar 2025 – Aug 2025',
    duration: '6 mos',
    location: null,
    skills: ['ServiceNow', 'ServiceNow Administration'],
  },
  {
    id: 'cloud-kinetics-associate-engineer',
    title: 'Associate Engineer',
    company: 'Cloud Kinetics',
    employmentType: 'Full-time',
    period: 'Sep 2023 – Feb 2025',
    duration: '1 yr 6 mos',
    location: 'Chennai, Tamil Nadu, India',
    skills: ['ServiceNow Administration', 'ServiceNow'],
  },
  {
    id: 'junior-trainee-internship',
    title: 'Junior Trainee',
    company: null,
    employmentType: 'Internship',
    period: 'Jun 2023 – Aug 2023',
    duration: '3 mos',
    location: null,
    skills: [],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'sn-cad',
    title: 'ServiceNow Certified Application Developer',
    issuer: 'ServiceNow',
    issuerCode: 'SN',
    logoUrl: servicenowCadLogo,
    accent: 'indigo',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'sn-csa',
    title: 'ServiceNow Certified System Administrator',
    issuer: 'ServiceNow',
    issuerCode: 'SN',
    logoUrl: servicenowCsaLogo,
    accent: 'indigo',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'aws-saa',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    issuerCode: 'AWS',
    logoUrl: awsSolutionsArchitectLogo,
    accent: 'violet',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    issuerCode: 'AWS',
    logoUrl: awsCloudPractitionerLogo,
    accent: 'violet',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'azure-fundamentals',
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    issuerCode: 'AZ',
    accent: 'blue',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'gcp-fundamentals',
    title: 'Google Cloud Fundamentals: Core Infrastructure',
    issuer: 'Google Cloud',
    issuerCode: 'GCP',
    accent: 'blue',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'aws-academy-arch',
    title: 'AWS Academy Graduate – Cloud Architecting',
    issuer: 'AWS Academy',
    issuerCode: 'AWS',
    accent: 'slate',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'aws-academy-foundations',
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'AWS Academy',
    issuerCode: 'AWS',
    accent: 'slate',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'atlassian-itsm',
    title: 'Atlassian Certified in ITSM with Jira Service Management Foundations',
    issuer: 'Atlassian',
    issuerCode: 'ATL',
    logoUrl: jiraCertificationLogo,
    accent: 'blue',
    issueDate: null,
    credentialUrl: null,
  },
  {
    id: 'skillsoft-flutter',
    title: 'Layouts in Flutter',
    issuer: 'Skillsoft',
    issuerCode: 'FL',
    accent: 'blue',
    issueDate: null,
    credentialUrl: null,
  },
];

export const SPEAKING_SECTION = {
  heading: 'Sharing Knowledge. Empowering Innovators.',
  subtitle:
    'Speaking, mentorship, and jury contributions across AI, technology, and collaborative learning.',
  items: [
    {
      id: 'technical-speaking',
      title: 'Speaker',
      description:
        'Sharing sessions on AI and Generative AI, LangChain, LangGraph, Agentic AI, multi-agent systems, and AI-powered development.',
      tag: 'Speaking',
      icon: 'mic',
      imageUrl: null,
      imageAlt: 'Crystal Darling speaking at a technology event',
    },
    {
      id: 'mentoring',
      title: 'Mentor',
      description:
        'Guiding aspiring developers and hackathon participants through project development and technical learning.',
      tag: 'Mentorship',
      icon: 'users',
      imageUrl: null,
      imageAlt: 'Crystal Darling mentoring developers',
    },
    {
      id: 'jury-member',
      title: 'Jury Member',
      description:
        'Evaluating innovative projects, offering technical feedback, and encouraging creative problem-solving.',
      tag: 'Jury',
      icon: 'award',
      imageUrl: null,
      imageAlt: 'Crystal Darling serving as a jury member at a technology event',
    },
  ] satisfies SpeakingItem[],
};

export const TECHNICAL_WRITING = {
  profileUrl: 'https://medium.com/@crystaldarling.b2000',
  articles: [
    {
      title: 'Responsible AI in action Ethics, Fairness, Transparency and Trust in AI',
      publishedAt: '2026-12-04',
      description:
        'Exploring responsible AI principles, ethical AI development, fairness, transparency, and building trustworthy AI systems.',
      url: 'https://medium.com/@crystaldarling.b2000/responsible-ai-in-action-ethics-fairness-transparency-and-trust-in-ai-fe29767f1606',
      imageUrl: 'https://cdn-images-1.medium.com/max/919/1*bM8NlVYryeSyoM53sC4Dqg.png',
    },
    {
      title: 'Running your First LLM with Ollama locally and Open Source Models',
      publishedAt: '2026-10-23',
      description:
        'A practical introduction to running Large Language Models locally using Ollama and exploring open-source AI models.',
      url: 'https://medium.com/@crystaldarling.b2000/running-your-first-llm-with-ollama-locally-and-open-source-models-96e49c780e55',
      imageUrl: 'https://cdn-images-1.medium.com/max/1000/1*ZT_N96493TtDCa_FLid8jA.jpeg',
    },
    {
      title: 'Build your first agent, ReAct Agent',
      publishedAt: '2026-09-25',
      description:
        'A ReAct agent tutorial combining reasoning with tools for web search, math, and data fetching.',
      url: 'https://medium.com/@crystaldarling.b2000/build-your-first-agent-react-agent-270f0f599f32',
      imageUrl: 'https://cdn-images-1.medium.com/max/578/1*LbatCg-XYIutKqC9b5tkeg.png',
    },
    {
      title: 'Build TripMate AI End-to-End: Multi-Agent Travel Planner with Groq, LangGraph, PostgreSQL & FastAPI',
      publishedAt: '2026-09-17',
      description:
        'An end-to-end multi-agent travel planner using Groq, LangGraph, PostgreSQL, and FastAPI.',
      url: 'https://medium.com/@crystaldarling.b2000/build-tripmate-ai-end-to-end-multi-agent-travel-planner-with-groq-langgraph-postgresql-fastapi-81244994fe04',
      imageUrl: 'https://cdn-images-1.medium.com/max/828/1*Pd08r_dxQ0nUGudFkMaV5A.png',
    },
    {
      title: 'Multi agent System Collaboration',
      publishedAt: '2026-09-16',
      description:
        'A walkthrough of a collaborative multi-agent system with research, writing, note-taking, and chart-generation agents.',
      url: 'https://medium.com/@crystaldarling.b2000/multi-agent-system-collaboration-76b5c9adf9fb',
      imageUrl: 'https://cdn-images-1.medium.com/max/1024/1*NGPVt5vA6_j08V1Ty7VEcA.png',
    },
    {
      title: 'Building Single Agent',
      publishedAt: '2026-09-16',
      description: 'A single agent that searches the web and fetches weather details.',
      url: 'https://medium.com/@crystaldarling.b2000/building-single-agent-e49ab418a386',
      imageUrl: 'https://cdn-images-1.medium.com/max/512/1*ux3IcJ6zrJoaCkriSQdQRQ.jpeg',
    },
  ],
  topics: [
    'AI and technology insights',
    'Technical tutorials',
    'Project learnings',
    'Community experiences',
  ],
};

export const COMMUNITY_IMPACT = [
  {
    id: 'founded-community',
    label: 'Community founded',
    value: 'December 14, 2024',
    description: 'Founded AI Geeks Chennai and continue to lead its community journey.',
  },
  {
    id: 'meetups-workshops',
    label: 'Learning experiences',
    value: 'Meetups & workshops',
    description: 'Organized technical meetups and workshops for the AI community.',
  },
  {
    id: 'build-events',
    label: 'Builder events',
    value: 'Prompt Wars & Buildathon',
    description: 'Created collaborative opportunities to experiment, build, and learn.',
  },
  {
    id: 'community-partners',
    label: 'Collaborations',
    value: 'Technology organizations',
    description: 'IBM, Thoughtworks, YUNIQ, Synergech, and Talentship.',
  },
  {
    id: 'anniversary',
    label: 'Community milestone',
    value: 'Second anniversary · December 2026',
    description: 'Celebrated two years of AI Geeks Chennai.',
  },
];

export const CONTACT_INTERESTS = [
  'AI Engineering opportunities',
  'Speaking engagements',
  'Mentorship',
  'Hackathon collaborations',
  'Community partnerships',
  'Technical projects',
];

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Community', href: '#community' },
  { label: 'Impact', href: '#impact' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

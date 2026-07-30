export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Research Papers", to: "/research-papers" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 150, suffix: "+", label: "Research Papers" },
  { value: 300, suffix: "+", label: "Happy Students" },
  { value: 98, suffix: "%", label: "Success Rate" },
];

export const SERVICES = [
  {
    slug: "project-development",
    title: "Project Development",
    icon: "Laptop",
    description: "We develop customized academic projects based on your university requirements.",
    features: [
      "Mini Projects",
      "Major Projects",
      "Final Year Projects",
      "Web Development",
      "Full Stack Applications",
      "Python Projects",
      "Java Projects",
      "MERN Stack",
      "AI & Machine Learning",
      "Blockchain",
      "Cloud Computing",
      "Data Science",
      "Dashboard Applications",
      "Custom Software",
    ],
  },
  {
    slug: "research-paper-support",
    title: "Research Paper Support",
    icon: "FileText",
    description:
      "Professional research paper assistance with proper formatting and academic standards.",
    features: [
      "IEEE Papers",
      "Literature Review",
      "Research Guidance",
      "Paper Writing",
      "Citation Support",
      "Formatting",
      "Project + Paper Packages",
      "Journal Assistance",
    ],
  },
  {
    slug: "complete-project-support",
    title: "Complete Project Support",
    icon: "BookOpen",
    description: "Everything required to successfully complete your academic project.",
    features: [
      "Documentation",
      "Reports",
      "PPT Preparation",
      "Presentation Guidance",
      "Installation Support",
      "Deployment",
      "Code Explanation",
      "GitHub Setup",
      "Demo Assistance",
      "Viva Preparation",
    ],
  },
];

export const TECHNOLOGIES: { name: string; logo: string }[] = [
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
  { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
  { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
  { name: "Scikit Learn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "OpenCV", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
  { name: "Solidity", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/solidity/solidity-original.svg" },
  { name: "Ethereum", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ethereum/ethereum-original.svg" },
  { name: "Hardhat", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hardhat/hardhat-original.svg" },
  { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
];

export const WHY_US = [
  { title: "Customized Projects", icon: "Settings", text: "Built around your syllabus and guide's requirements." },
  { title: "Latest Technologies", icon: "Cpu", text: "Modern, industry-relevant stacks — never outdated code." },
  { title: "Clean Professional Work", icon: "Sparkles", text: "Readable, structured and well-commented codebases." },
  { title: "Affordable Pricing", icon: "Tag", text: "Student-friendly pricing with transparent quotes." },
  { title: "End-to-End Assistance", icon: "Handshake", text: "From idea validation to final submission day." },
  { title: "Documentation Included", icon: "FileText", text: "Complete reports in your university format." },
  { title: "Presentation Guidance", icon: "Presentation", text: "Polished PPTs plus delivery coaching." },
  { title: "Code Explanation", icon: "Code2", text: "Line-by-line walkthroughs until you own it." },
  { title: "Viva Training", icon: "MessagesSquare", text: "Mock viva sessions with likely question banks." },
  { title: "Fast Delivery", icon: "Rocket", text: "Milestone-based delivery that beats your deadline." },
  { title: "Student Friendly Support", icon: "Heart", text: "Responsive chat support throughout the project." },
  { title: "Expert Mentorship", icon: "GraduationCap", text: "Guidance from working engineers and researchers." },
];

export const WORKFLOW = [
  { step: "Idea", text: "Share your topic or let us suggest one that fits your branch." },
  { step: "Requirement Discussion", text: "We map your university rubric into a clear scope." },
  { step: "Technology Selection", text: "The right stack for your skill level and evaluation." },
  { step: "Development", text: "Modular builds with regular progress checkpoints." },
  { step: "Research Paper", text: "IEEE-style drafting alongside the implementation." },
  { step: "Testing", text: "Functional, edge-case and performance validation." },
  { step: "Documentation", text: "Reports, diagrams and references in your format." },
  { step: "Presentation", text: "PPT design plus a rehearsal walkthrough." },
  { step: "Delivery", text: "Handover, setup support and viva preparation." },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Web Development",
  "AI",
  "Machine Learning",
  "Python",
  "Java",
  "Blockchain",
  "Cloud",
  "Data Science",
  "MERN",
  "Mobile Apps",
];

export type Project = {
  title: string;
  category: string;
  tech: string[];
  description: string;
  icon: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Smart Campus Portal",
    category: "Web Development",
    tech: ["React", "Node.js", "MySQL"],
    description: "Attendance, results and notices for an entire college in one dashboard.",
    icon: "LayoutDashboard",
  },
  {
    title: "AI Resume Screener",
    category: "AI",
    tech: ["Python", "NLP", "Flask"],
    description: "Ranks candidate resumes against a job description using semantic scoring.",
    icon: "BrainCircuit",
  },
  {
    title: "Crop Disease Detector",
    category: "Machine Learning",
    tech: ["TensorFlow", "OpenCV", "Streamlit"],
    description: "CNN model detecting 14 leaf diseases from a phone photograph.",
    icon: "Leaf",
  },
  {
    title: "Expense Insight Engine",
    category: "Python",
    tech: ["Python", "Pandas", "Plotly"],
    description: "Automated spend classification with monthly forecasting reports.",
    icon: "LineChart",
  },
  {
    title: "Library Management System",
    category: "Java",
    tech: ["Java", "Spring Boot", "MySQL"],
    description: "Role-based issue, return and fine workflow with reporting module.",
    icon: "Library",
  },
  {
    title: "Decentralized Voting DApp",
    category: "Blockchain",
    tech: ["Solidity", "Hardhat", "Ethers.js"],
    description: "Tamper-proof campus elections on an Ethereum test network.",
    icon: "Vote",
  },
  {
    title: "Serverless File Vault",
    category: "Cloud",
    tech: ["AWS", "Lambda", "S3"],
    description: "Encrypted document storage with signed URLs and access logs.",
    icon: "CloudCog",
  },
  {
    title: "Student Dropout Predictor",
    category: "Data Science",
    tech: ["Scikit Learn", "Pandas", "Power BI"],
    description: "Risk scoring model with an interactive institutional dashboard.",
    icon: "ChartSpline",
  },
  {
    title: "MERN Job Board",
    category: "MERN",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    description: "Recruiter and applicant portals with real-time application tracking.",
    icon: "Briefcase",
  },
  {
    title: "Fitness Tracker App",
    category: "Mobile Apps",
    tech: ["Flutter", "Firebase"],
    description: "Cross-platform workout logging with streaks and cloud sync.",
    icon: "Activity",
  },
  {
    title: "Chat Support Bot",
    category: "AI",
    tech: ["Python", "LLM API", "FastAPI"],
    description: "Retrieval-augmented assistant answering from college documents.",
    icon: "Bot",
  },
  {
    title: "E-Commerce Analytics",
    category: "Web Development",
    tech: ["Next.js", "TypeScript", "Postgres"],
    description: "Storefront plus admin analytics with cohort and funnel views.",
    icon: "ShoppingCart",
  },
];

export const TESTIMONIALS = [
  {
    name: "Ananya Reddy",
    university: "JNTU Hyderabad",
    text: "My final-year ML project and IEEE paper were both handled end to end. The viva prep session was the reason I scored an A.",
  },
  {
    name: "Rahul Mehta",
    university: "Pune University",
    text: "They explained every line of the MERN code. I could confidently answer anything my guide asked.",
  },
  {
    name: "Sneha Nair",
    university: "Anna University",
    text: "Documentation matched our exact college format. Zero corrections from my department.",
  },
  {
    name: "Karthik Iyer",
    university: "VIT Vellore",
    text: "Got my blockchain project and paper as a package. Delivered a week before the deadline.",
  },
  {
    name: "Priya Sharma",
    university: "Delhi Technological University",
    text: "Affordable, responsive and genuinely helpful. They treated my project like their own.",
  },
  {
    name: "Mohammed Faiz",
    university: "Osmania University",
    text: "The presentation deck they built made my demo look professional in front of the panel.",
  },
];

export const FAQS = [
  {
    q: "How long does a project take?",
    a: "Most mini projects take 5–10 days, while major and final-year projects typically take 2–4 weeks. Urgent timelines can be accommodated after a quick scope discussion.",
  },
  {
    q: "Can projects be customized?",
    a: "Yes. Every project is built around your university requirements, your guide's feedback and your preferred technology stack.",
  },
  {
    q: "Do you provide source code?",
    a: "Absolutely. You receive the complete, well-commented source code along with setup instructions and a GitHub repository if you want one.",
  },
  {
    q: "Do you help in viva?",
    a: "Yes. We run code explanation walkthroughs and mock viva sessions with the questions panels usually ask.",
  },
  {
    q: "Can I purchase only a research paper?",
    a: "Yes. Standalone research paper support starts at ₹1750 and includes literature review, IEEE formatting and citation support.",
  },
];

export const FUTURE_FEATURES = [
  { title: "AI Project Idea Generator", text: "Describe your branch and interests, get vetted project ideas.", icon: "Lightbulb" },
  { title: "Technology Stack Recommender", text: "Match your skill level and timeline to the right stack.", icon: "Layers" },
  { title: "Project Cost Estimator", text: "Instant indicative pricing from your requirement inputs.", icon: "Calculator" },
  { title: "Research Topic Suggestion", text: "Trending, publishable topics with reference starting points.", icon: "Search" },
  { title: "Student Dashboard", text: "One place for files, invoices, chats and deliverables.", icon: "LayoutDashboard" },
  { title: "Project Progress Tracker", text: "Live milestone tracking from kickoff to final delivery.", icon: "GaugeCircle" },
];

export const CONTACT = {
  email: "projecthiveforus@gmail.com",
  link: "https://tinyurl.com/projecthiveforus",
  location: "Hyderabad, India — serving students across the country",
};

export const PROJECT_TYPES = [
  "Academic Project",
  "Research Paper",
  "Project + Research Paper",
  "Documentation & Report",
  "Presentation / PPT",
  "Deployment & Setup",
  "Other",
];
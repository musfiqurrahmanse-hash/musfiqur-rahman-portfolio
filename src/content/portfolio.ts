import projectData from "./projects.json";

export const profile = {
  name: "Md. Musfiqur Rahman",
  initials: "MR",
  tagline: "CSE Undergraduate | AI/ML Research | Software Engineering",
  intro:
    "Computer Science and Engineering undergraduate at AIUB with a 3.93/4.00 CGPA, five Dean's Awards, conference research experience, and hands-on work across machine learning, data analysis, and software development.",
  about: [
    "I am an undergraduate student in Computer Science and Engineering at American International University-Bangladesh (AIUB). My interests span applied machine learning, Explainable AI, Bangla NLP, cybersecurity, computer vision, and software engineering.",
    "Alongside research, I develop programming and application projects using Python, C#, .NET, Java, and web technologies. I have also contributed to an extended Bangladesh electricity dataset published on Mendeley Data and have around three years of experience tutoring school and university students.",
  ],
  email: "rahmanmdmusfiqur3@gmail.com",
  phone: "+8801540189560",
  location: "Dhaka, Bangladesh",
  photo: "images/profile-photo.jpg",
  portfolio: "https://musfiqurrahmanse-hash.github.io/musfiqur-rahman-portfolio/",
};

export type SocialLink = { label: string; href: string };
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Musfiq53062" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/md-musfiqur-rahman-060623248/" },
  { label: "ResearchGate", href: "https://www.researchgate.net/profile/Md-Musfiqur-Rahman-12" },
];

export const interests = [
  "Machine Learning", "Explainable AI", "Software Engineering",
  "Data Science", "Natural Language Processing", "Cybersecurity",
  "Computer Vision", "Research & Development",
];

export type SkillGroup = { title: string; items: string[] };
export const skills: SkillGroup[] = [
  { title: "Programming Languages", items: ["Python", "C", "C++", "C#", "Java", "JavaScript", "R"] },
  { title: "Machine Learning & AI", items: ["Machine Learning", "Deep Learning", "Ensemble Learning", "Explainable AI (SHAP)", "Model Evaluation", "Few-Shot Learning"] },
  { title: "NLP & Computer Vision", items: ["Bangla NLP", "Text Classification", "Transformer-Based Models", "Image Processing", "Object Detection"] },
  { title: "Web & Databases", items: ["HTML", "CSS", "JavaScript", "Node.js", ".NET", "MySQL", "SQL"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Linux", "VS Code", "Google Colab", "Kaggle", "RStudio", "LaTeX"] },
  { title: "Core CS", items: ["Object-Oriented Programming", "Data Structures & Algorithms", "Database Management Systems", "Software Engineering"] },
];

export type ProjectCategory = "ml" | "software" | "coursework";
export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ml", label: "AI / ML & Research" },
  { id: "software", label: "Software Development" },
  { id: "coursework", label: "Coursework" },
];

export type Project = {
  title: string; description: string; category: ProjectCategory;
  repo?: string; liveDemo?: string; image?: string; gallery?: string[];
  tags?: string[]; note?: string;
};
export const projects: Project[] = projectData as Project[];

export type ResearchStatus = "Accepted & Presented" | "Accepted" | "Under Review" | "In Progress" | "Ongoing";
export type ResearchKind = "Publication" | "Ongoing Research" | "Conference Presentation";
export type ResearchItem = {
  kind: ResearchKind; title: string; status: ResearchStatus; year?: string;
  authorship?: string; abstract: string; venue?: string; paperLink?: string; code?: string;
};

export const research: ResearchItem[] = [
  {
    kind: "Conference Presentation",
    title: "Explainable Machine Learning for Regional Load-Shedding Severity Classification Using Supply-Side Constraints in Bangladesh",
    status: "Accepted & Presented",
    year: "2026",
    authorship: "First Author",
    venue: "12th IEEE International Conference on Sustainable Technology and Engineering (i-COSTE 2026), Cox's Bazar, Bangladesh — presented 2 November 2026",
    abstract: "Applies explainable machine learning to classify regional load-shedding severity in Bangladesh using electricity generation and supply-side constraints.",
    code: "https://github.com/Musfiq53062/Load-Shedding-Severity-Classification",
  },
  {
    kind: "Publication",
    title: "Compact and Explainable Multi-Class Cyber-Attack Detection: A Comparative Evaluation of Ensemble and Deep Learning Models",
    status: "Accepted",
    year: "2026",
    authorship: "Third Author",
    venue: "ICCIT 2026 — as stated in the current CV draft",
    abstract: "Comparative research on explainable multi-class cyber-attack detection using ensemble and deep learning approaches.",
  },
  {
    kind: "Publication",
    title: "Binary Detection of National Load-Shedding Events in Bangladesh Using Subnational Electricity Demand–Supply Indicators",
    status: "Accepted",
    year: "2026",
    authorship: "Author position to be confirmed",
    venue: "ICCIT 2026 — as stated in the current CV draft",
    abstract: "Investigates national load-shedding event detection using subnational electricity demand and supply indicators.",
  },
  {
    kind: "Ongoing Research",
    title: "Emotion-Enriched Hate Speech Detection in Bangla: A Multi-Task, Imbalance-Aware Framework with Transformer-Based Models",
    status: "Under Review",
    year: "2026",
    authorship: "Second Author",
    abstract: "Bangla NLP research combining emotion-aware learning, multi-task modelling, imbalance handling, and transformer-based methods.",
  },
  {
    kind: "Ongoing Research",
    title: "Quality-Aware Adaptive Image Correction for Robust and Efficient Object Detection Under Adverse Visual Conditions",
    status: "In Progress",
    abstract: "Journal manuscript in progress on image correction strategies and robust object detection under adverse visual conditions.",
  },
  {
    kind: "Ongoing Research",
    title: "Degradation-Aware CCTV Object Detection — Keep, Fix, Resize or Tile?",
    status: "Ongoing",
    abstract: "Undergraduate thesis investigating adaptive selection of image restoration and inference configurations to improve object detection in degraded CCTV surveillance conditions.",
  },
  {
    kind: "Ongoing Research",
    title: "PawSight — Few-Shot Canine Eye Disease Classification",
    status: "Ongoing",
    year: "2026",
    abstract: "Few-shot classification research using prototype learning on ResNet-18 embeddings. Presented at the AIUB Interdisciplinary Research Poster Competition 2026 Grand Finale.",
  },
  {
    kind: "Ongoing Research",
    title: "Bangla Hate Speech and Emotion Classification",
    status: "Ongoing",
    abstract: "Explores text classification using Naive Bayes, Logistic Regression, and Linear SVM with multiple text-representation techniques.",
  },
];

export type Dataset = { title: string; description: string; link?: string };
export const datasets: Dataset[] = [
  {
    title: "Extended Bangladesh Electricity Dataset: Daily Demand, Generation, Load Shedding, and Supply Constraints (2019–2026)",
    description: "A 2,428-row, 45-column dataset covering 21 November 2019 to 3 August 2026. Extended historical Bangladesh electricity data with additional BPDB daily generation archive records and adapted the data to changes in reporting formats.",
    link: "https://data.mendeley.com/datasets/yp5y4thtfm/1",
  },
];

export type Education = { institution: string; degree: string; period: string; details?: string };
export const education: Education[] = [
  { institution: "American International University-Bangladesh (AIUB)", degree: "B.Sc. in Computer Science and Engineering | CGPA: 3.93/4.00", period: "2023–2027 (Expected)", details: "Dhaka, Bangladesh" },
  { institution: "Dhaka Residential Model College", degree: "Higher Secondary Certificate (HSC) — Science | GPA: 5.00/5.00", period: "2021", details: "Dhaka, Bangladesh" },
  { institution: "Patuakhali Government Jubilee High School", degree: "Secondary School Certificate (SSC) — Science | GPA: 5.00/5.00", period: "2019", details: "Patuakhali, Bangladesh" },
];

export type Achievement = { title: string; issuer?: string; year?: string; details?: string; link?: string };
export const certifications: Achievement[] = [];
export const achievements: Achievement[] = [
  { title: "Dean's Award for Academic Excellence", issuer: "American International University-Bangladesh (AIUB)", details: "Received five times for academic excellence." },
  { title: "General Grade Scholarships — PSC, JSC, SSC and HSC", details: "Awarded general-grade scholarships at all four public examination levels." },
  { title: "AIUB Interdisciplinary Research Poster Competition 2026", issuer: "AIUB Research and Development Club", year: "2026", details: "Team selected among 30 teams from 156 submissions; PawSight research poster presented at the Grand Finale." },
  { title: "AIUB Sustainable Futures 2026", year: "2026", details: "Participated in the student research poster competition." },
];

export type ExperienceItem = { role: string; organization: string; period: string; details: string[] };
export const experience: ExperienceItem[] = [
  {
    role: "Private Tutor and Academic Peer Tutor",
    organization: "Self-Employed · Part-Time",
    period: "Approximately 3 Years",
    details: [
      "Tutored school students in Mathematics, Science, and ICT for Classes 6–11.",
      "Supported university students in Introductory Programming, Java, Data Structures, DBMS, Discrete Mathematics, Theory of Computation, OOAAD, Computer Networks, Compiler Design, Computer Graphics, Accounting, Economics, and selected Mathematics and EEE subjects.",
      "Explained complex concepts through structured lessons and worked problems, strengthening communication, mentoring, and analytical skills.",
    ],
  },
];

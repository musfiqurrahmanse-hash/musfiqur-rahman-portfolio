import projectData from "./projects.json";

export const profile = {
  "name": "Md. Musfiqur Rahman",
  "initials": "MR",
  "tagline": "CSE Undergraduate | AI/ML Research | Software Engineering",
  "intro": "Computer Science and Engineering undergraduate at AIUB (CGPA 3.93/4.00), with five Dean’s List awards, three accepted and presented IEEE conference papers, a published research dataset, and hands-on software engineering projects. Open to internships and entry-level roles.",
  "about": [
    "I study Computer Science and Engineering at AIUB, with a focus in Computational Theory and a .NET minor. My primary interest is AI/ML engineering: building data pipelines, training and evaluating models, and making predictions interpretable. Through research in computer vision, NLP and explainable AI, I develop reproducible experiments and communicate evidence. My software engineering projects complement this work with secure databases, REST APIs and practical user-facing systems.",
    "My coursework is complete, and my B.Sc. degree is still in progress (expected 2027). I’m open to AI/ML, research, software engineering and data-focused internships and entry-level opportunities."
  ],
  "email": "rahmanmdmusfiqur3@gmail.com",
  "phone": "+8801540189560",
  "location": "Dhaka, Bangladesh",
  "photo": "images/profile-photo.jpg",
  "portfolio": "https://musfiq53062.github.io/Portfolio/",
  "cv": "documents/Md-Musfiqur-Rahman-CV.pdf"
};
export type SocialLink = { label: string; href: string };
export const socials: SocialLink[] = [
  {
    "label": "Primary portfolio",
    "href": "https://musfiq53062.github.io/Portfolio/"
  },
  {
    "label": "GitHub",
    "href": "https://github.com/Musfiq53062"
  },
  {
    "label": "LinkedIn",
    "href": "https://www.linkedin.com/in/md-musfiqur-rahman-060623248/"
  },
  {
    "label": "ORCID",
    "href": "https://orcid.org/0009-0003-5287-8755"
  },
  {
    "label": "CMS portfolio",
    "href": "https://cms-musfiq53062.vercel.app/"
  }
];
export const interests = [
  "Applied Machine Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Explainable AI",
  "Trustworthy AI",
  "Data Science",
  "Software Engineering",
  "Computational Theory"
];
export type SkillGroup = { title: string; items: string[] };
export const skills: SkillGroup[] = [
  {
    "title": "Programming",
    "items": [
      "Python",
      "C++17",
      "C#",
      "Java",
      "PHP",
      "JavaScript",
      "TypeScript",
      "SQL",
      "MATLAB (coursework)"
    ]
  },
  {
    "title": "AI / Machine Learning",
    "items": [
      "PyTorch",
      "scikit-learn",
      "ResNet-18",
      "XGBoost",
      "LightGBM",
      "Random Forest",
      "SHAP",
      "Few-shot prototypes",
      "Model evaluation"
    ]
  },
  {
    "title": "Data Science & NLP",
    "items": [
      "pandas",
      "NumPy",
      "Data preprocessing",
      "Feature engineering",
      "EDA",
      "Bangla NLP",
      "Transformers",
      "BanglaBERT",
      "XLM-R",
      "Extractive QA"
    ]
  },
  {
    "title": "Web Development",
    "items": [
      "React",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "REST APIs",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "PHP MVC",
      "AJAX"
    ]
  },
  {
    "title": "Databases & Security",
    "items": [
      "PostgreSQL",
      "Supabase Auth",
      "Row-level security",
      "MySQL",
      "SQL Server",
      "ADO.NET",
      "Access control",
      "Validation"
    ]
  },
  {
    "title": "Engineering & Research Tools",
    "items": [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Vite",
      "Vercel",
      "Playwright",
      "Jupyter",
      "Kaggle",
      "Google Colab",
      "LaTeX",
      "OpenGL",
      "OOP",
      "Data structures and algorithms"
    ]
  },
  {
    "title": "Languages",
    "items": [
      "Bangla",
      "English"
    ]
  }
];
export type ProjectCategory = "ml" | "software" | "coursework" | "planned";
export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
 { id: "all", label: "All Projects" }, { id: "ml", label: "AI / ML & Research" }, { id: "software", label: "Software Development" }, { id: "coursework", label: "Coursework" }, { id: "planned", label: "Planned" },
];
export type Project = { title: string; description: string; category: ProjectCategory; repo?: string; liveDemo?: string; image?: string; gallery?: string[]; tags?: string[]; note?: string };
export const projects: Project[] = projectData as Project[];
export type ResearchStatus = "Accepted & Presented" | "Accepted" | "Under Review" | "In Progress" | "Ongoing";
export type ResearchKind = "Publication" | "Ongoing Research" | "Conference Presentation";
export type ResearchItem = { kind: ResearchKind; title: string; status: ResearchStatus; year?: string; authorship?: string; abstract: string; venue?: string; paperLink?: string; code?: string; certificate?: string };
export const research: ResearchItem[] = [
  {
    "kind": "Conference Presentation",
    "title": "Explainable Machine Learning for Regional Load-Shedding Severity Classification Using Supply-Side Constraints in Bangladesh",
    "status": "Accepted & Presented",
    "year": "2026",
    "authorship": "First author · presenter",
    "venue": "12th IEEE International Conference on Sustainable Technology and Engineering (i-COSTE 2026)",
    "abstract": "Classifies three levels of regional load shedding from electricity supply constraints and temporal features, compares machine-learning classifiers and applies SHAP explanations across nine regions. AIUB reports 92.24% accuracy and 0.7766 macro-F1 in the study experiment; the results are descriptive, not prospective forecasting.",
    "code": "https://github.com/Musfiq53062/Load-Shedding-Severity-Classification",
    "paperLink": "https://vpc.aiub.edu/Files/student-research/Explainable_Machine_Learning_for_Regional_Load-Shedding_Severity_Classification_Using_Supply-Side_Co.html",
    "certificate": "https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/icoste-2026-presentation.jpg"
  },
  {
    "kind": "Conference Presentation",
    "title": "Compact and Explainable Multi-Class Cyber-Attack Detection: A Comparative Evaluation of Ensemble and Deep Learning Models",
    "status": "Accepted & Presented",
    "year": "2026",
    "authorship": "Second author",
    "venue": "29th IEEE International Conference on Computer and Information Technology (ICCIT 2026) · Paper ID 1610 · 18–20 December 2026 · Long Beach Hotel, Cox’s Bazar · IEEE Bangladesh Section",
    "abstract": "Compared ensemble and deep learning classifiers for five-class cyber-attack detection. XGBoost achieved a reported 99.09% macro-F1. Certificate of Presentation confirms the paper was presented. Proceedings citation and DOI have not been independently verified.",
    "certificate": "https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/iccit-2026-paper-1610.jpg"
  },
  {
    "kind": "Conference Presentation",
    "title": "Binary Detection of National Load-Shedding Events in Bangladesh Using Subnational Electricity Demand-Supply Indicators",
    "status": "Accepted & Presented",
    "year": "2026",
    "authorship": "Third author",
    "venue": "29th IEEE International Conference on Computer and Information Technology (ICCIT 2026) · Paper ID 2253 · 18–20 December 2026 · Long Beach Hotel, Cox’s Bazar · IEEE Bangladesh Section",
    "abstract": "Compared ten classifiers with feature engineering and SHAP; Random Forest achieved a reported 98.38% accuracy and 97.37% F1. Certificate of Presentation confirms the paper was presented. Proceedings citation and DOI have not been independently verified.",
    "certificate": "https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/iccit-2026-paper-2253.jpg"
  }
];
export const ongoingResearch: {title: string; status: string}[] = [
  {
    "title": "Reducing Defect Escapes in Multi-View Industrial Inspection Through Visibility Prediction and Selective Processing",
    "status": "Implementation and experimental validation in progress."
  },
  {
    "title": "Position-Sensitive Evidence Extraction for Long-Context Bangla Question Answering",
    "status": "Manuscript under revision."
  },
  {
    "title": "Gene Expression Prediction",
    "status": "Research in progress."
  }
];
export type Dataset = { title: string; description: string; link?: string };
export const datasets: Dataset[] = [
  {
    "title": "Extended Bangladesh Electricity Dataset: Daily Demand, Generation, Load Shedding, and Supply Constraints (2019–2026)",
    "description": "2,428 daily records × 45 variables · 21 Nov 2019–3 Aug 2026 · published 29 Sep 2026. Co-authored with Md Ramim Islam. Additional daily records were collected from the Bangladesh Power Development Board (BPDB) Daily Generation Archive through 3 August 2026. Extracted PDF records, adapted to reporting-format changes, standardized dates and validated consistency. Full source attribution and reproduction details are documented in the published Mendeley Data record. License: CC BY 4.0.",
    "link": "https://doi.org/10.17632/yp5y4thtfm.1"
  }
];
export type Education = { institution: string; degree: string; period: string; details?: string; certificates?: {src: string; title: string}[] };
export const education: Education[] = [
  {
    "institution": "American International University–Bangladesh (AIUB)",
    "degree": "B.Sc. in Computer Science and Engineering | CGPA 3.93/4.00",
    "period": "2023–2027 (Expected)",
    "details": "Dhaka, Bangladesh",
    "certificates": [{"src":"https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/aiub-deans-list-2025.jpg","title":"AIUB Dean's List Honors · Fall 2024–25 · GPA 3.96 · Issued 26 June 2025"}]
  },
  {
    "institution": "Dhaka Residential Model College",
    "degree": "Higher Secondary Certificate (Science) | GPA 5.00/5.00",
    "period": "2021",
    "details": "Dhaka, Bangladesh",
    "certificates": [{"src":"https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/hsc-certificate-2021.jpg?v=privacy-grey-20261231","title":"Higher Secondary Certificate · Dhaka Board · 2021 · Public copy — sensitive personal information redacted"}]
  },
  {
    "institution": "Patuakhali Government Jubilee High School",
    "degree": "Secondary School Certificate (Science) | GPA 5.00/5.00",
    "period": "2019",
    "details": "Patuakhali, Bangladesh",
    "certificates": [{"src":"https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/ssc-certificate-2019.jpg?v=privacy-grey-20261231","title":"Secondary School Certificate · Barisal Board · 2019 · Public copy — sensitive personal information redacted"},{"src":"https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/ssc-transcript-2019.jpg?v=privacy-grey-20261231","title":"SSC Academic Transcript · Barisal Board · 2019 · Public copy — sensitive personal information redacted"}]
  }
];
export type Achievement = { title: string; issuer?: string; year?: string; details?: string; link?: string; certificate?: string };
export const certifications: Achievement[] = [{title:"HackerRank SQL (Basic)", issuer:"HackerRank", year:"2025", details:"Issued March 2025."}];
export const achievements: Achievement[] = [
  {
    "title": "Five-time Dean’s List Award recipient",
    "details": "American International University-Bangladesh · academic excellence"
  },
  {
    "title": "AIUB IRPC 2026 Grand Finale — Top 30",
    "details": "PawSight team selected among 30 of 156 submissions. Certificate of Participation · AIUB Research and Development Club · 26 November 2026.",
    "certificate": "https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/aiub-irpc-2026.jpg",
    "link": "https://www.aiub.edu/aiub-research-and-development-club-interdisciplinary-research-poster-competition-2026-"
  },
  {
    "title": "BUET NSysS 2026 — Poster accepted",
    "details": "PawSight few-shot canine eye disease classification prototype."
  },
  {
    "title": "Certificate of Participation — Vision to Action: Responsible AI, Climate Tech, and Empowering the Next Generation",
    "issuer": "AIUB Data Science Club (ADSC), Office of Student Affairs, AIUB",
    "year": "20 December 2026",
    "details": "Seminar attendance (Certificate of Participation).",
    "certificate": "https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/adsc-responsible-ai-2026.jpg"
  },
  {
    "title": "Certificate of Appreciation — AIUB Sustainable Futures 2026 (“Be The Change”)",
    "issuer": "American International University-Bangladesh (AIUB), AIUB-IQAC",
    "year": "2026",
    "details": "Poster competition participation; recognized for creating and presenting a poster communicating sustainability ideas.",
    "certificate": "https://raw.githubusercontent.com/Musfiq53062/Portfolio/main/public/assets/certificates/aiub-sustainable-futures-2026.jpg"
  }
];
export type ExperienceItem = { role: string; organization: string; period: string; details: string[] };
export const experience: ExperienceItem[] = [
  {
    "role": "University Course Tutor & Peer Mentor (Part-Time)",
    "organization": "Self-employed",
    "period": "Nov 2023–Dec 2026",
    "details": [
      "Supported university students in programming, computer science and mathematics through paid and informal peer tutoring, structured explanations and worked examples."
    ]
  },
  {
    "role": "Private Home Tutor (Part-Time)",
    "organization": "Self-employed",
    "period": "Oct 2022–Nov 2024",
    "details": [
      "Self-employed tutor supporting Classes 7–8, SSC and HSC students in mathematics, science and ICT."
    ]
  }
];

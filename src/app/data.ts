const gh = "https://github.com/alaasek/";
export const FILTERS = ["All", "AI","Computer Vision", "Machine Learning", "Full-Stack", "Web", "Mobile"];

type Project = { title: string; category: string; desc: string; stack: string; repo?: string; live?: string; status?: string };

export const projects: Project[] = [
  { title: "KnowFlow AI — RAG Document Assistant", category: "AI", status: "In Progress", repo: gh + "RAG-chatbot",
    desc: "Indexes PDF, DOCX, Markdown and TXT files with semantic embeddings and answers questions with document references.",
    stack: "FastAPI • Next.js • ChromaDB • Sentence Transformers • Ollama" },
  { title: "Climate Data Mining — Algeria", category: "Machine Learning", repo: gh + "algeria-climate-data-mining", // TODO: confirm repo
    desc: "ERA5-Land monthly data since 2015: preprocessing, 3-class 2 m temperature classification (KNN, SVM, Random Forest, ensembles) and clustering (K-Means, DBSCAN, AGNES, AutoEncoder-KMeans).",
    stack: "Python • Pandas • NumPy • Scikit-learn" },
  { title: "Crop Classification from Satellite Imagery", category: "Machine Learning", repo: gh + "crop-classificationML",
    desc: "Sentinel-2 multispectral time series classified with ML, deep learning and Transformer architectures, compared on Accuracy, Precision, Recall, F1 and Kappa.",
    stack: "Python • PyTorch • Transformers" },
  { title: "Smart Interactive Whiteboard", category: "Computer Vision", repo: gh + "smart-whiteboard", // TODO: confirm repo
    desc: "Camera-driven whiteboard: hand or pointer tracking, geometric calibration, two-button remote, menus, annotation and drawing.",
    stack: "Python • NumPy • OpenCV" },
  { title: "Information Retrieval Evaluation", category: "AI", repo: gh + "IR-Systems-Evaluation-", // TODO: confirm repo
    desc: "Compares VSM, LSI, BM25, BIR and language models on MEDLINE (1,033 documents, 30 queries) with MAP, nDCG, MRR and Precision-Recall curves.",
    stack: "Python • NLP • Streamlit" },
  { title: "Bank Guarantee Management", category: "Full-Stack", status: "Completed", repo: gh + "PFE", live: gh + "PFE/releases",
    desc: "Desktop application (MVVM) for international bank guarantees, with PDF/Excel processing, analytics and authentication.",
    stack: "C# • .NET 8 • WPF • SQL Server" },
  { title: "Ticketing Platform", category: "Full-Stack", status: "In Progress", repo: gh + "TicketingPlatform", live: "https://ticketing-platform-nu.vercel.app/",
    desc: "Event ticketing with booking flows, QR-code validation and an admin dashboard.", stack: "Next.js • PostgreSQL • Tailwind CSS" },
  { title: "E-Commerce Platform", category: "Full-Stack", status: "Completed", repo: gh + "e-comWeb", live: "https://business-frontend-alaasekiou21-5696s-projects.vercel.app/",
    desc: "Online shop for Algeria with CCP payment, WhatsApp order handoff and customer accounts.", stack: "Next.js • TypeScript • Supabase" },
  { title: "Restaurant & Coffee E-Menu", category: "Web", status: "Completed", repo: gh + "menu", live: "https://menu-coral-kappa.vercel.app/",
    desc: "Mobile-first digital menu with QR access and categorized dishes.", stack: "Next.js • TypeScript • Tailwind CSS" },
  { title: "Long-Term Treatment Companion", category: "Mobile", status: "In Progress", repo: gh + "PexinovaHealth",
    desc: "Medication schedules, reminders and progress tracking for long-term patients.", stack: "React Native • TypeScript" },
  { title: "HR Management", category: "Full-Stack",
    desc: "Tool for tracking employee records and internal workflows.", stack: "HTML • Tailwind CSS • JavaScript" },
];

export const skills = [
  ["Frontend", ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS"]],
  ["Backend & Systems", ["Python", "FastAPI", "Django", "C# / .NET", "Java", "C", "SQL", "Linux"]],
  ["AI & Data", ["Scikit-learn", "PyTorch", "Transformers", "Data Mining", "Computer Vision", "Information Retrieval", "RAG & LLMs", "ChromaDB"]],
] as const;

export const achievements = [
  ["Startup Hackathon Winner", "Djazpora × USTHB — winning project: Exploridz."],
  ["Data Science Club", "Founding member and AI Department member at USTHB."],
  ["Open Minds Club", "Member at USTHB."],
  ["Certifications", "Huawei AI Courses and Mentor Academy 'Vendeuse en Pharmacie'."],
  ["Pexilis Hackathon", "Built and pitched a healthcare prototype."],
  ["Ideathon", "Developed and presented a product concept."],
];

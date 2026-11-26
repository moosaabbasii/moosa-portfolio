// ─── Identity ────────────────────────────────────────────────────────────────
export const info = {
  name: 'Moosa Abbasi',
  firstName: 'Moosa',
  role: 'Undergraduate CS Researcher',
  affil: 'University of South Florida · Bellini College of AI, Cybersecurity and Computing',
  degree: 'B.S. Computer Science, Honors College · May 2027',
  bio: "I'm an undergraduate researcher at USF focused on securing AI-enabled systems and using AI to improve security analysis. My work spans security assessment of LLM-integrated platforms, vision-language models for medical imaging, and ML-based financial reconciliation.",
  location: 'Tampa, FL',
  email: 'moosaabbasi@usf.edu',
  github: 'https://github.com/moosaabbasii',
  linkedin: 'https://linkedin.com/in/moosaabbasi',
  resume: '/Moosa_Abbasi_Resume.pdf',
  website: 'moosaabbasi.com',
  lastUpdated: 'November 2026',
}

export const researchInterests = [
  'AI & LLM Security',
  'Security Testing & Assessment',
  'Vision-Language Models',
  'Systems Security',
  'Privacy-Preserving Systems',
]

// ─── Achievements (About page stats) ─────────────────────────────────────────
export const achievements = [
  { label: 'GPA', value: '3.86', suffix: '' },
  { label: 'Research Projects', value: '4', suffix: '+' },
  { label: 'Honors Scholar', value: '4', suffix: 'yr' },
]

export const badges = [
  { text: "Dean's List" },
  { text: 'Green & Gold Presidential Scholar' },
  { text: 'USF Honors College' },
  { text: 'CRA UR2PhD Program' },
]

// ─── News / upcoming ─────────────────────────────────────────────────────────
export const news = [
  {
    date: 'Dec 2026',
    text: 'The December 4 program at the USF Bellini College REU Symposium includes four posters I authored and co-authored.',
  },
  {
    date: 'Nov 2026',
    text: 'Our financial reconciliation abstract was approved for a poster presentation at the 2027 Florida Undergraduate Research Conference (FURC).',
  },
  {
    date: 'Aug 2026',
    text: 'Joined Dr. Lawrence O. Hall\'s lab through the CRA UR2PhD program, working on VLMs for endometriosis detection with USF Health.',
  },
  {
    date: 'Aug 2026',
    text: 'Joined AICC as a software developer to remediate findings from the security assessment and build new platform features.',
  },
]

// ─── Presentations & abstracts ───────────────────────────────────────────────
const belliniSymposium = {
  venue: 'USF Bellini College REU Symposium',
  status: 'Scheduled',
}
const belliniSymposiumDate = 'Dec 4, 2026'

export const presentations = [
  {
    date: belliniSymposiumDate,
    kind: 'Poster',
    title: 'Testing the Tutor: Automated Security Assessment of an LLM-Powered Course Assistant',
    authors: ['Moosa Abbasi', 'Daud Ahmad Nisar', 'Harshavardan Yuvaraj', 'Oguzhan Topsakal'],
    venues: [belliniSymposium],
  },
  {
    date: belliniSymposiumDate,
    kind: 'Poster',
    title: 'Finding the Lesion: AI for Endometriosis Detection in Laparoscopic Surgery',
    authors: ['Moosa Abbasi', 'Nguyen Phuc Tran', 'Lawrence O. Hall'],
    venues: [belliniSymposium],
  },
  {
    date: belliniSymposiumDate,
    kind: 'Poster',
    title: 'Teaching Machines to Balance the Books: Automating Financial Reconciliation with Machine Learning',
    authors: ['Syed Abdullah M J Shah', 'Adesh Kessani', 'Moosa Abbasi', 'David Tahmoush'],
    venues: [
      belliniSymposium,
      {
        venue: 'Florida Undergraduate Research Conference (FURC 2027)',
        status: 'Abstract approved for poster presentation',
      },
    ],
  },
  {
    date: belliniSymposiumDate,
    kind: 'Poster',
    title: 'Adversarial Single and Multi-Turn Prompting to Evaluate the AI Course Companion’s Safety and Ethical Guardrails',
    authors: ['Daud Ahmad Nisar', 'Moosa Abbasi', 'Razim Mammadli', 'Harshavardan Yuvaraj', 'Oguzhan Topsakal'],
    venues: [belliniSymposium],
  },
]

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skills = [
  {
    category: 'Languages & Databases',
    items: ['Python', 'C', 'C++', 'JavaScript', 'TypeScript', 'PHP', 'SQL', 'DynamoDB', 'MySQL', 'SQLite'],
  },
  {
    category: 'AI & Machine Learning',
    items: ['Large Language Models', 'Vision-Language Models', 'Prompt Engineering', 'scikit-learn', 'XGBoost', 'Prophet', 'Pandas', 'NumPy', 'OpenCV'],
  },
  {
    category: 'Web & Frameworks',
    items: ['React', 'FastAPI', 'Flask', 'Streamlit', 'Plotly'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS (Lambda, DynamoDB, API Gateway, Cognito, SNS)', 'Google Cloud (Cloud Run, Secret Manager, GCS)', 'Docker', 'Git', 'GitHub Actions'],
  },
  {
    category: 'Security',
    items: ['OWASP WSTG v4.2', 'Burp Suite', 'OWASP ZAP', 'Playwright', 'Prompt Injection Testing', 'HTTP Traffic Analysis', 'XSS/SQLi'],
  },
]

// ─── Certifications & Programs ────────────────────────────────────────────────
export const certifications = [
  {
    title: 'Undergraduate Research to Ph.D. Program (UR2PhD)',
    issuer: 'Computing Research Association · University of South Florida',
    year: '2026 – Present',
    courses: ['Vision-Language Models', 'Medical AI Research', 'Endometriosis Detection'],
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    year: '2026',
    courses: ['Supervised Machine Learning', 'Advanced Learning Algorithms', 'Unsupervised Learning & Recommenders'],
  },
]

// ─── Coursework ───────────────────────────────────────────────────────────────
export const coursework = [
  'Analysis of Algorithms',
  'Discrete Structures',
  'Computer Architecture',
  'Software Engineering',
  'Secure Coding',
  'Operating Systems',
  'Automata Theory',
  'Introduction to AI',
  'Probability & Statistics',
  'Linear Systems',
]

// ─── Research & Experience ────────────────────────────────────────────────────
export const experience = [
  {
    role: 'Undergraduate Security Researcher',
    company: 'AI Course Companion (AICC)',
    org: 'University of South Florida',
    advisor: 'Dr. Oguzhan Topsakal',
    period: 'May 2026 – Present',
    type: 'Research',
    bullets: [
      'Designed a two-stage security assessment of AICC, a Canvas-integrated LLM tutor used across 40+ courses, combining black-box testing, authorized source review, and 98 Python/Playwright tests based on OWASP WSTG v4.2.',
      'Developed Gemini-assisted response triage to replace brittle keyword matching, resolving false positives driven by multi-second model latency and error responses; manually verified every retained finding.',
      'Proposed and implemented a prompt-injection evaluation phase beyond WSTG v4.2, using 30+ handcrafted and model-generated payloads to test instruction overrides, scope bypasses, and system-prompt extraction.',
      'Developing a configurable security-testing suite for other AI tutors, with explicit outcome categories and per-trial evidence collection, built on the assessment\'s Docker and Google Cloud Run pipeline.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'AI Course Companion (AICC)',
    org: 'University of South Florida',
    advisor: '',
    period: 'Aug 2026 – Present',
    type: 'Industry',
    showInCurrentWork: true,
    bullets: [
      'Build features across AICC\'s PHP 8.1 backend and JavaScript interface, including multilingual workflows and admin dashboards; help scale the platform to more courses and colleges, shipping changes through peer code review.',
      'Implemented peer-reviewed fixes for the security assessment\'s findings, strengthening session validation, API authorization, response minimization, HTTP security headers, and cloud-storage access controls.',
      'Designed and shipped the Canvas OAuth reauthorization flow for cross-course access — enrollment derived from the identity provider, access token not persisted, and each round trip bound to the caller\'s session by a single-use nonce.',
      'Built privacy-preserving usage analytics with a normalized event taxonomy, hashed identifiers, no direct personal identifiers in event payloads, and Analytics Data API aggregation with per-course filtering and caching.',
    ],
  },
  {
    role: 'Undergraduate Researcher',
    company: 'Vision-Language Models for Endometriosis Detection',
    org: 'University of South Florida (with USF Health)',
    advisor: 'Dr. Lawrence O. Hall · CRA UR2PhD Program',
    period: 'Aug 2026 – Present',
    type: 'Research',
    workSummary: 'Testing whether vision-language models can detect endometriosis in laparoscopic images from only a few expert-labeled examples, reducing the annotation burden that keeps dedicated detectors out of most hospitals. I build the evaluation datasets and pipeline, run the few-shot experiments, and am extending the work to USF Health clinical images, toward active prompt tuning that selects which frames clinicians verify.',
    bullets: [
      'Built a patient-level evaluation dataset of 573 frames across 100+ patients for laparoscopic endometriosis detection, reconciling patient identity across dataset releases and identifying five clean videos overlapping with positive-set patients.',
      'Developed a reproducible GPT-4o/Gemini evaluation harness with cached responses, exact model-version logging, zero- and few-shot inference, reporting sensitivity, specificity, and 95% Wilson confidence intervals.',
      'Designed and ran GPT-4o experiments with 50% zero-shot and 21% few-shot false-alarm rates; CLIP-based and hard-negative example selection did not reduce false alarms more than random selection, laying groundwork for active prompt tuning.',
      'Extending evaluation to USF Health clinical data using open-weight models; planning to combine active prompt tuning and dedicated-detector training through clinician-verified labels.',
    ],
  },
  {
    role: 'Undergraduate Research Assistant',
    company: 'Cash Reconciliation Digital Twin',
    org: 'USF Bellini College of AI, Cybersecurity and Computing',
    advisor: 'Prof. David Tahmoush',
    period: 'Aug 2026 – Present',
    type: 'Research',
    bullets: [
      'Designed and built a digital-twin cash-reconciliation system that matches ledger-to-bank transactions, detects and classifies reconciliation exceptions, and traces root causes through a configurable rule-based matching and scoring engine.',
      'Benchmarked against BenchRec (ICAIF 2023), a real-world Tier 1 bank dataset of ~150,000 transaction records across ~56,000 match clusters, building a schema adapter to derive pair-level ground truth.',
      'Improved exact-group matching from 40% to 55% over the team\'s initial method by refining candidate retention and transaction-group construction, evaluated on BenchRec development data using time-blocked cross-validation.',
    ],
  },
  {
    role: 'Undergraduate Researcher',
    company: 'Data Center Modernization Dashboard',
    org: 'USF Patel College of Global Sustainability',
    advisor: 'Dr. Kaleemunnisa',
    period: 'Fall 2026',
    type: 'Research',
    bullets: [
      'Co-developed an interactive Streamlit dashboard in a three-person technical team to compare data center modernization opportunities across 16 U.S. states through maps, power metrics, and side-by-side state profiles.',
      'Structured state profiles and scoring workbooks into versioned datasets and integrated a preliminary five-factor scoring model that recalculates ratings from 80 evidence records.',
      'Labeled the sources and verification status of power metrics, surfaced missing values, and kept legacy ratings separate from the current analysis.',
    ],
  },
  {
    role: 'Undergraduate Researcher',
    company: 'GHG Emissions Analytics',
    org: 'USF Patel College of Global Sustainability',
    advisor: 'Dr. Kaleemunnisa',
    period: 'Mar 2026 – Jun 2026',
    type: 'Research',
    showInCurrentWork: false,
    bullets: [
      'Built a full-stack GHG analytics dashboard for ~50,000 synthetic transportation records, calculating ~83.8M kg CO₂ across five Scope 1 and Scope 3 categories using GHG Protocol and EPA SmartWay emission factors.',
      'Developed IsolationForest anomaly detection, Prophet time-series forecasting, and XGBoost emissions prediction (R² = 0.9965 on synthetic data), with interactive visualizations for transportation-emissions analysis.',
      'Deployed to Streamlit Cloud for stakeholder access; contributed analyses and visualizations presented by the Patel College consulting team to an airport-sector client.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Vorniqo Solutions',
    org: '',
    advisor: '',
    period: 'May 2025 – Aug 2025',
    type: 'Industry',
    bullets: [
      'Engineered and shipped 3 client-facing web features using React and TypeScript, reducing average page load time by 30% through lazy loading and component-level code splitting.',
      'Built a RESTful analytics dashboard with Python and Flask, aggregating usage metrics from multiple data sources and enabling the team to cut manual reporting time by 60%.',
      'Designed and implemented a PostgreSQL schema for client project tracking, writing optimized queries that reduced report generation time from 8s to under 1s.',
      'Integrated third-party APIs (Stripe, SendGrid) handling webhook events and edge-case error flows to ensure reliable transaction and notification pipelines.',
    ],
  },
  {
    role: 'Project Management Intern',
    company: 'Huawei Technologies',
    org: '',
    advisor: '',
    period: 'May 2024 – Aug 2024',
    type: 'Industry',
    bullets: [
      'Coordinated and tracked 5+ concurrent projects via structured dashboards that standardized reporting cycles and cross-team workflows, improving on-time delivery by 20%.',
      'Introduced a data-driven reporting system and standardized project-documentation workflow, reducing delays by 25% and improving team efficiency by 15%.',
    ],
  },
  {
    role: 'Senator',
    company: 'USF Student Government Association',
    org: '',
    advisor: '',
    period: 'Aug 2024 – May 2025',
    type: 'Leadership',
    bullets: [
      'Elected to represent 50,000+ students in the USF Student Government Senate.',
      'Drafted and co-sponsored 4 pieces of legislation targeting mental health resource expansion and academic support, with 2 bills passing into official university policy.',
      'Served on the Academic Affairs Committee, reviewing faculty proposals and advocating for student-centered curriculum changes impacting over 12,000 undergraduates.',
      'Secured over $15,000 in additional funding for student organizations through negotiations with university administrators.',
    ],
  },
]

// ─── Projects ────────────────────────────────────────────────────────────────
export const projects = [
  {
    name: 'Smart Job Tracker',
    tagline: 'Serverless AWS job application platform',
    description:
      'Serverless job tracker with a Chrome Extension (MV3) that automatically logs applications through network interception and DOM detection, backed by five AWS Lambda functions and user-scoped DynamoDB storage. Implements Cognito JWT auth, persistent retry queues, EventBridge/SNS reminders, and a Streamlit management dashboard — entirely within AWS Free Tier.',
    tech: ['Python', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'Cognito', 'EventBridge', 'SNS', 'Chrome Extension (MV3)', 'Streamlit'],
    github: 'https://github.com/moosaabbasii/Smart-Job-Tracker',
    live: '',
    featured: true,
    emoji: '🎯',
    year: '2025 – Present',
  },
  {
    name: 'MOPS — Class Scheduling System',
    tagline: 'Full-stack scheduling platform · FastAPI + React',
    description:
      'Full-stack class-scheduling platform built for USF Bellini College in a four-person Agile team. Features a layered FastAPI backend with Pydantic validation, a versioned REST API, and a React/TypeScript frontend. Implements conflict-detection audits, room-utilization views, three-semester enrollment analytics, committee/chair workflows, schedule locking, modification history, and PDF exports.',
    tech: ['Python', 'FastAPI', 'Pydantic', 'React', 'TypeScript', 'SQLite'],
    github: 'https://github.com/moosaabbasii/Class-Scheduling-System-USF',
    live: '',
    featured: true,
    emoji: '📋',
    year: 'Jan – Apr 2026',
  },
  {
    name: 'Digital Image Processing',
    tagline: 'Road-scene processing pipeline with OpenCV',
    description:
      'OpenCV/NumPy road-scene processing pipeline combining Gaussian smoothing, gamma correction, Canny edge detection, ROI masking, and Hough transforms to identify lane boundaries. Implements HSV-based obstacle detection, contour filtering, and lane direction estimation, displaying annotated lane boundaries, obstacle boxes, and movement indicators across video and image-folder processing modes.',
    tech: ['Python', 'OpenCV', 'NumPy'],
    github: 'https://github.com/moosaabbasii/Digital-Image-Processing-DIP-',
    live: '',
    featured: false,
    emoji: '🖼️',
    year: '2025',
  },
  {
    name: 'Data Center Modernization Dashboard',
    tagline: 'Interactive 16-state infrastructure analysis',
    description:
      'Streamlit dashboard for a USF Patel College of Global Sustainability research collaboration. Interactive maps, state comparisons, and power metrics help users explore data center modernization opportunities, with preliminary scores and visible evidence gaps.',
    tech: ['Python', 'Streamlit', 'Plotly', 'Pandas', 'openpyxl'],
    github: '',
    live: 'https://data-center-modernization-dashboard.streamlit.app/',
    featured: true,
    emoji: '🏢',
    year: 'Fall 2026',
  },
  {
    name: 'USF Emissions Dashboard',
    tagline: 'GHG Protocol sustainability analytics · Live',
    description:
      'Full-stack sustainability dashboard quantifying ~83.8M kg CO₂ across five Scope 1 & Scope 3 transportation categories using GHG Protocol emission factors over ~50,000 synthetic records. Includes IsolationForest anomaly detection, Prophet 24-month forecasting, and XGBoost emissions prediction (R² = 0.9965 on synthetic data). Deployed to Streamlit Cloud.',
    tech: ['Python', 'Streamlit', 'Plotly', 'Pandas', 'scikit-learn', 'Prophet', 'XGBoost'],
    github: 'https://github.com/moosaabbasii/usf-emissions-dashboard',
    live: 'https://usf-emissions-dashboard.streamlit.app',
    featured: true,
    emoji: '🌿',
    year: 'Mar – Jun 2026',
  },
  {
    name: "Dijkstra's Shortest Path",
    tagline: 'Graph ADT + custom min-heap in C++',
    description:
      'Undirected weighted graph with a hand-built min-heap implementing Dijkstra\'s algorithm. Finds shortest paths with O((V+E) log V) complexity. No STL priority_queue used.',
    tech: ['C++', 'Graph Theory', 'Min-Heap', 'OOP'],
    github: 'https://github.com/moosaabbasii/Dijkstra-Shortest-Path',
    live: '',
    featured: false,
    emoji: '🗺️',
  },
  {
    name: 'Static Huffman Coding',
    tagline: 'Lossless data compression in C++',
    description:
      'Static Huffman Coding for lossless text compression. Builds frequency tables, priority queues, and the optimal prefix-free code tree.',
    tech: ['C++', 'Priority Queue', 'Binary Trees'],
    github: 'https://github.com/moosaabbasii/Static-Huffman-Coding-Algorithm',
    live: '',
    featured: false,
    emoji: '🗜️',
  },
  {
    name: 'Maze Solver',
    tagline: 'Recursive backtracking visualizer',
    description:
      'Python maze generator and solver using recursive backtracking DFS. Visualizes the pathfinding process step-by-step.',
    tech: ['Python', 'Recursive DFS', 'Matplotlib'],
    github: 'https://github.com/moosaabbasii/Maze-Solver',
    live: '',
    featured: false,
    emoji: '🌀',
  },
  {
    name: 'Arithmetic Notation Converter',
    tagline: 'Infix / postfix / prefix using deque',
    description:
      'Converts arithmetic expressions between infix, postfix, and prefix notation using a custom deque-based stack implementation.',
    tech: ['C++', 'Deque', 'Stack', 'Data Structures'],
    github: 'https://github.com/moosaabbasii/Arithmetic-Notation-Converter-using-Deque',
    live: '',
    featured: false,
    emoji: '🔢',
  },
  {
    name: 'Mini Search Engine & Browser',
    tagline: 'Custom indexing & boolean search in C++',
    description:
      'Lightweight search engine using AVL trees, hash tables, and query caching for fast keyword retrieval. Supports AND/OR Boolean operators and constructs hyperlink graphs backed by SQLite.',
    tech: ['C++', 'SQLite', 'AVL Trees', 'Hash Tables'],
    github: 'https://github.com/moosaabbasii/Mini-Search-Engine-Web-browser',
    live: '',
    featured: false,
    emoji: '🔍',
  },
  {
    name: 'Pac-Man Game',
    tagline: 'C++ OOP game with ghost AI',
    description:
      'Full Pac-Man clone in C++ with ghost pathfinding AI, collision detection, power-up mechanics, multi-level progression, and a real-time game loop.',
    tech: ['C++', 'OOP', 'Pathfinding', 'Game Loop'],
    github: 'https://github.com/moosaabbasii/Pacman-Game',
    live: '',
    featured: false,
    emoji: '👾',
  },
  {
    name: 'Linked List Calculator',
    tagline: 'Dynamic arithmetic with undo history in C++',
    description:
      'Arithmetic calculator on a custom linked-list structure with chained operations, full undo functionality, and operation history tracking.',
    tech: ['C++', 'Linked Lists', 'OOP'],
    github: 'https://github.com/moosaabbasii/Linked-List-Arithmetic-Calculator',
    live: '',
    featured: false,
    emoji: '🧮',
  },
  {
    name: 'Algorithm Design & Analysis',
    tagline: 'Merge sort · activity selection · 0/1 knapsack',
    description:
      'Implementations of Divide & Conquer (Merge Sort), Greedy (Activity Selection), and Dynamic Programming (0/1 Knapsack) with empirical timing benchmarks validating theoretical complexity.',
    tech: ['Python', 'Divide & Conquer', 'Greedy', 'Dynamic Programming'],
    github: 'https://github.com/moosaabbasii/Algorithm-Design-Analysis',
    live: '',
    featured: false,
    emoji: '📐',
  },
]

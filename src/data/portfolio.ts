export interface Project {
  title: string;
  description: string;
  tags: string[];
  type: string;
  githubUrl?: string;
  projectUrl?: string;
}

export interface Employment {
  title: string;
  company: string;
  location: string;
  date: string;
  details: string[];
  url?: string;
}

export interface Education {
  title: string;
  school: string;
  location?: string;
  date: string;
  details: Array<{ label: string; value: string }>;
}

export interface Honor {
  title: string;
  organization: string;
  date: string;
  category: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  resume: string;
}

export const projects: Project[] = [
  {
    title: "Lexical Triggers in LLM Refusals",
    description:
      "Tested whether LLM refusals track meaning or surface wording by rewriting 163 XSTest prompts with only the trigger word changed and comparing paired responses from Qwen3-4B and Phi-3.5-mini. Softened harmful prompts cut Qwen's refusal rate from 97.3% to 86.3% (exact McNemar p = 0.02), driven by benign reinterpretation rather than harmful compliance (1 of 292 responses). A keyword-based refusal detector exaggerated the effect for Phi (a 16-point drop vs. 1 point under careful labels); LLM-judge labels agreed with hand labels on 39 of 40 responses.",
    tags: ["Python", "Transformers", "SciPy", "Statistical Inference"],
    type: "AI Safety Research",
    githubUrl: "https://github.com/ianjkim08/refusal-words",
    projectUrl: "/writing/scary-words-refusals/",
  },
  {
    title: "Cue Audit",
    description:
      "Tested whether a language model's internal activations could predict safety policy violations before generation across Qwen3 and SmolLM2 models (360M–1.7B parameters). Built an evaluation pipeline that recorded predictions before generation and tested their reliability using shuffled labels and changes to safety policies. Identified overconfidence under distribution shift and reduced mean Brier loss by 35.5% across 768 new responses (p < 0.001), though a simple lookup baseline still performed best overall.",
    tags: ["Python", "PyTorch", "Transformers", "Statistical Inference"],
    type: "AI Safety Research",
    githubUrl: "https://github.com/ianjkim08/cue-audit",
  },
  {
    title: "Deterministic Low-Latency Matching Engine & TCP Gateway",
    description:
      "Engineered a single-writer limit-order-book supporting limit, market, IOC, and FOK orders with price-time priority, preallocated storage, fixed-capacity order indexing, journaling, snapshots, and deterministic replay. Built a nonblocking Linux epoll TCP gateway and versioned binary protocol with per-session sequencing, pre-trade limits, bounded SPSC transport, and explicit backpressure handling. Benchmarked 17.70M orders/sec median across nine CPU-pinned 20M-operation trials with 100 ns p50 and 600 ns worst-trial p99.9 core latency, verified through 50K-command differential testing, 100K malformed frames, ASan/UBSan, and Linux/Windows CI.",
    tags: ["C++20", "Linux epoll", "SPSC", "CMake"],
    type: "Systems Engine",
    githubUrl: "https://github.com/ianjkim08/deterministic-matching-engine",
  },
  {
    title: "Crash-Resilient Sharded Time-Series Engine",
    description:
      "Built a sharded time-series storage engine with independent write-ahead logs, atomic manifests, immutable segments, indexed tag/regex queries, bounded subscriptions, and disk-aware multi-level compaction. Designed a durable primary-replica protocol with global log positions, gap rejection, idempotent retries, offline replica catch-up, and checkpoint-based replication-journal garbage collection. Benchmarked 95.1K median points/sec and 289 µs p99 exact-query latency, validated by 47 tests, process-level crash/fault injection, and GCC/Clang/MSVC sanitizer CI.",
    tags: ["C++20", "CMake", "TCP/IP", "Storage Engines", "Replication"],
    type: "Storage Engine",
    githubUrl:
      "https://github.com/ianjkim08/crash-resilient-sharded-time-series-engine",
  },
  {
    title: "UC Santa Cruz AIEA Lab",
    description:
      "Researched large language model interpretability at the UCSC AIEA Laboratory by reproducing published experiments, analyzing neuron-level representations, and evaluating transformer models on NLI benchmarks.",
    tags: ["PyTorch", "Hugging Face", "Transformers", "NLI"],
    type: "AI Research",
    githubUrl: "https://github.com/aiea-lab",
    projectUrl: "https://aiea-lab.github.io/",
  },
  {
    title: "GeoGrub",
    description:
      "Built an interactive location-planning MVP for food trucks and pop-up vendors, scoring candidate stops by weather, access, demand, competition, and permit readiness. Integrated Leaflet maps and the Weather.gov API to capture real coordinates, auto-score weather fit, generate route recommendations, and export reports.",
    tags: ["JavaScript", "Leaflet", "OpenStreetMap", "Weather.gov API"],
    type: "Location Tool",
    githubUrl: "https://github.com/ianjkim08/geogrub",
    projectUrl: "https://ianjkim08.github.io/geogrub/",
  },
  {
    title: "Hanistry",
    description:
      "Built an interactive historical mapping project that visualizes historical and geographic data using Mapbox and QGIS. The project involved collecting and organizing datasets, building map layers, and creating a web interface that lets users explore historical information spatially.",
    tags: ["Mapbox", "QGIS", "GIS", "Data Visualization"],
    type: "Historical GIS",
    githubUrl: "https://github.com/ianjkim08/hanistry",
    projectUrl: "https://hanistry.vercel.app/",
  },
  {
    title: "Korean-American Reunification Study",
    description:
      "Original mixed-methods research paper examining generational differences in Korean-American perspectives on Korean reunification, using bilingual survey design and statistical analysis.",
    tags: ["Research", "SPSS", "ANOVA", "Chi-Square"],
    type: "Data Research",
  },
  {
    title: "GPA Calculator",
    description:
      "Built and maintained an academic planning spreadsheet on Google Sheets for over two years. The spreadsheet can model GPA outcomes, course schedules, degree requirements, and extracurricular opportunities.",
    tags: ["Google Sheets", "Academic Planning", "GPA Modeling", "Data"],
    type: "Planning Tool",
    projectUrl:
      "https://docs.google.com/spreadsheets/d/1u1f6z8dBc8fN4yZkzcDT-5kYe9kXJv7D0OjQvS-LYjs/edit?usp=sharing",
  },
];

export const employment: Employment[] = [
  {
    title: "AI Researcher",
    company: "Algoverse AI Research Program",
    location: "Remote",
    date: "July 2026 – Present",
    details: [
      "Co-leading two research manuscripts on sparse autoencoders (SAEs) and state space models (SSMs) with a focus on mechanistic interpretability and neural representations, both in preparation for workshop submission.",
      "Investigating how sparse autoencoders identify interpretable features in neural networks and how these features relate to model behavior.",
    ],
  },
  {
    title: "Machine Learning Research Intern",
    company: "University of California, Santa Cruz AIEA Laboratory",
    location: "Santa Cruz, CA",
    date: "June 2026 – Sept. 2026",
    details: [
      "Reproduced published experiments on how individual neurons encode information in language models under Dr. Leilani Gilpin.",
      "Fine-tuned and evaluated transformer models on natural language inference (NLI) benchmarks using PyTorch and Hugging Face Transformers.",
    ],
    url: "https://aiea-lab.github.io/",
  },
  {
    title: "Research Intern",
    company: "University of Notre Dame",
    location: "South Bend, IN",
    date: "June 2025 – Aug. 2025",
    details: [
      "Investigated how corporate governance, compensation, and investment decisions relate to financial and social performance.",
      "Applied linear regression and data visualization in R to examine links between corporate practices and stakeholder outcomes.",
      "Presented research findings, methodological limitations, and business implications to faculty and fellows at a research symposium.",
    ],
  },
  {
    title: "Independent Researcher",
    company: "Peaceful Unification Advisory Council",
    location: "Houston, TX",
    date: "Sept. 2024 – Apr. 2025",
    details: [
      "Authored a mixed-methods study of generational differences in Korean-American views on reunification.",
      "Performed statistical analyses (ANOVA, chi-square, Cohen’s d) in SPSS to identify significant generational differences.",
    ],
  },
  {
    title: "Mathematics Instructor",
    company: "Mathnasium",
    location: "Houston, TX",
    date: "July 2024 – Feb. 2025",
    details: [
      "Taught 200+ students, ranging from grades K-12, in small group instruction across arithmetic, algebra, and geometry.",
      "Adapted explanations to individual learning needs while instructing up to six students simultaneously.",
    ],
  },
];

export const education: Education[] = [
  {
    title: "B.S. in Computational & Applied Mathematics and Computer Science",
    school: "University of Chicago",
    location: "Chicago, IL",
    date: "Expected June 2029",
    details: [
      { label: "Specializations", value: "Machine Learning" },
      { label: "Activities", value: "AI, CS, & Data Science Career Cohort; UChicago ACM; Derivatives of Data Science; UChicago Poker Group" },
      { label: "Planned Coursework", value: "Data Structures & Algorithms; Systems Programming; Abstract Linear Algebra; Statistical Methods & Applications; Honors Proof-Based Calculus I–III" },
      { label: "Honors", value: "University Scholar (Merit Scholarship)" },
    ],
  },
  {
    title: "High School Diploma, GPA 4.86/4.0, SAT 1600",
    school: "Jordan High School",
    date: "",
    details: [
      { label: "Relevant Coursework", value: "Multivariable Calculus; Computer Science III: Data Structures; Elements of Data Science; AWS Advanced Cloud Computing; AP Computer Science A (5); AP Calculus BC (5); AP Statistics (5); AP Physics 1 (5)" },
    ],
  },
];

export const honors: Honor[] = [
  {
    title: "University Scholar",
    organization: "University of Chicago",
    date: "Merit Scholarship",
    category: "Scholarship",
    description:
      "Received a University of Chicago merit scholarship as an incoming undergraduate.",
  },
  {
    title: "National Merit Finalist",
    organization: "National Merit Scholarship Program",
    date: "2026",
    category: "Academic",
    description:
      "Recognized nationally for academic achievement based on PSAT/NMSQT performance.",
  },
  {
    title: "U.S. Presidential Scholars Candidate",
    organization: "U.S. Presidential Scholars Program",
    date: "2026",
    category: "Academic",
    description:
      "Named a candidate for one of the nation's highest honors for graduating high school seniors.",
  },
  {
    title: "AP Scholar with Distinction",
    organization: "College Board",
    date: "14 AP Exams",
    category: "Academic",
    description:
      "Earned 5s on 14 AP exams and received AP Scholar with Distinction recognition.",
  },
  {
    title: "Economics State Finalist",
    organization: "Future Business Leaders of America - Texas State",
    date: "State Competition",
    category: "Economics",
    description:
      "Placed 2nd in Economics at the Texas State FBLA competition after placing 1st in Economics at Texas Area V.",
  },
  {
    title: "International History Olympiad Qualifier",
    organization: "National History Bee",
    date: "3x National, 1x International",
    category: "History",
    description:
      "Qualified three times for National History Bee and once for the International History Olympiad.",
  },
  {
    title: "Academic Decathlon Awards",
    organization: "Academic Decathlon",
    date: "Texas",
    category: "Competition",
    description:
      "Earned 3rd Place in Art at Texas Frisco State and 3rd Place in Essay at Texas Region VII.",
  },
  {
    title: "Quiz Bowl Nationals Qualifier (5x)",
    organization: "Quiz Bowl",
    date: "State and National",
    category: "Quiz Bowl",
    description:
      "Placed in the top 12% individually at the 2022 High School National Championship Tournament and earned 2nd Place at 2021 State.",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "AI Safety & ML",
    items: ["Mechanistic Interpretability", "Sparse Autoencoders", "Activation Probing", "LLM Evaluation", "Fine-Tuning"],
  },
  {
    category: "Statistics",
    items: ["Hypothesis Testing", "Linear Regression", "Experimental Design", "Calibration Analysis", "ANOVA"],
  },
  {
    category: "Languages & Tools",
    items: ["Python", "C++", "R", "SQL", "Java", "PyTorch", "Hugging Face Transformers", "NumPy", "Pandas", "Git", "Linux", "Docker"],
  },
  {
    category: "Certifications",
    items: ["AWS Certified Cloud Practitioner", "Certiport IT Specialist - Java"],
  },
];

export const socialLinks: SocialLinks = {
  github: "https://github.com/ianjkim08",
  linkedin: "https://linkedin.com/in/ianjkim08",
  resume: "/Ian_Kim_Resume.pdf",
};

export const about =
  "hi, i'm ian. i study math + cs at uchicago (mostly into ml, ai, and quant stuff). this past summer i did llm interpretability research at ucsc's aiea lab";

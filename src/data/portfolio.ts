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
      "Evaluated 652 responses from Qwen3-4B and Phi-3.5-mini across 163 paired XSTest prompts to isolate the effect of wording on refusal behavior. Softening harmful prompts reduced Qwen's refusal rate from 97.3% to 86.3% (p = 0.02), driven by benign reinterpretation rather than harmful compliance (1 of 292 responses across both models). A keyword-based detector reported a 16-point drop in Phi's refusal rate versus 1 point under reviewed labels; LLM-judge labels were verified against manual annotations (39/40 agreement).",
    tags: ["Python", "Transformers", "SciPy", "Statistical Inference"],
    type: "AI Safety Research",
    githubUrl: "https://github.com/ianjkim08/refusal-words",
    projectUrl: "/writing/scary-words-refusals/",
  },
  {
    title: "Cue Audit",
    description:
      "Evaluated whether internal LLM activations could predict confidential information disclosure before generation across 1,536 responses from Qwen3 and SmolLM2. Removing prompt length as a forecast feature reduced Brier loss by 34% but decreased detected disclosures from 144 to 102 at a fixed 192-review budget. Under new policies and prompt wording, both forecasts detected 133 disclosures despite lower Brier loss for the revised forecast.",
    tags: ["Python", "PyTorch", "Transformers", "Statistical Inference"],
    type: "AI Safety Research",
    githubUrl: "https://github.com/ianjkim08/cue-audit",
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
      "Co-authoring two research manuscripts on sparse autoencoder (SAE) steering under quantization and memory interventions in state-space models (SSMs), targeting workshop submission.",
      "Testing whether steering effects persist across 5 quantization settings using 14 SAE features in Gemma 2 2B and 200 evaluation prompts.",
    ],
  },
  {
    title: "Machine Learning Research Intern",
    company: "University of California, Santa Cruz AIEA Laboratory",
    location: "Santa Cruz, CA",
    date: "June 2026 – Sept. 2026",
    details: [
      "Evaluated compositional explanations for 30 classifier neurons across 3,000 examples under Dr. Leilani Gilpin.",
      "Identified prediction bias in fine-tuned SmolLM2, which classified 98.4% of 192 SNLI examples as entailment.",
    ],
    url: "https://aiea-lab.github.io/",
  },
  {
    title: "Leadership Seminar Scholar",
    company: "University of Notre Dame",
    location: "South Bend, IN",
    date: "June 2025 – Aug. 2025",
    details: [
      "Selected as 1 of 30 students for the fully funded “Business: What Is It Good For?” seminar (< 6% acceptance rate).",
      "Applied linear regression in R to examine how corporate governance, compensation, and investment relate to firm performance.",
      "Presented findings and methodological limitations to faculty and fellows at a research symposium.",
    ],
  },
  {
    title: "Independent Researcher",
    company: "Peaceful Unification Advisory Council",
    location: "Houston, TX",
    date: "Sept. 2024 – Apr. 2025",
    details: [
      "Authored a bilingual survey of 50 Korean Americans across four generations in Greater Houston on Korean reunification.",
      "Used ANOVA in SPSS to identify generational differences in perceived importance (p < 0.001), with mean ratings of 3.63 vs. 1.50 out of 5 for the oldest and youngest cohorts.",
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
  "hi, i'm ian. i study math and computer science at uchicago. i'm interested in mechanistic interpretability, scalable oversight, and understanding when we can trust language models. this past summer i did llm interpretability research at ucsc's aiea lab.";

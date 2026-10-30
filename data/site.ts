// Edit project details here. All case-study pages and project cards update automatically.
// Only publish information you are comfortable sharing publicly.

export const site = {
  name: "Bhavya Bhatt",
  email: "bhavya.p.bhatt@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhavya-bhatt-79555a215",
  github: "https://github.com/Bhavya1435",
  location: "Ontario, Canada",
  headline: "Honours B.Sc. double degree in Computer Science and Physics.",
  subheadline:
    "Undergraduate research and software projects in machine learning, optimization, and engineering.",
};

export type Category = "Research" | "AI / ML" | "Software" | "Aerospace" | "Embedded";
export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  category: Category;
  period: string;
  featured?: boolean;
  description: string;
  overview: string;
  problem: string;
  contributions: string[];
  outcome: string;
  stack: string[];
  proof?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "eeg-privacy-research",
    title: "Privacy-Aware EEG Classification",
    eyebrow: "Undergraduate Research · Lakehead University",
    category: "Research",
    period: "2026 – Present",
    featured: true,
    description:
      "Exploring what dementia classification models learn about the person behind the EEG signal — and how to measure the privacy tradeoff.",
    overview:
      "Research with Dr. Garima Bajwa examining subject-identity leakage and predictive performance in EEG-based dementia classification, across Alzheimer's disease, frontotemporal dementia, and healthy controls.",
    problem:
      "A diagnostic model can perform well while retaining unintended subject-identifying information. Measuring both outcomes requires careful data splitting and reproducible evaluation.",
    contributions: [
      "Developed subject-wise EEG preprocessing and train/validation/test pipelines.",
      "Implemented and evaluated deep-learning baselines including EEGNet and ShallowFBCSPNet with Python and PyTorch.",
      "Designed experiments to investigate subject-identity leakage alongside diagnostic performance.",
      "Presented the research at the Rita Nicholas Undergraduate Research Conference (February 2026)."
    ],
    outcome:
      "Established experimental workflows to study the relationship between diagnosis performance and privacy risk. Research is ongoing; private study data and unpublished results are not displayed.",
    stack: ["Python", "PyTorch", "EEGNet", "EEG analysis", "Experimental design"]
  },
  {
    slug: "see-2-sound",
    title: "SEE-2-SOUND",
    eyebrow: "Award-winning Hackathon · Spatial AI",
    category: "AI / ML",
    period: "2024",
    featured: true,
    description:
      "Zero-shot pipeline exploring how visual scenes can be translated into spatial audio.",
    overview:
      "An MLH hackathon-winning project combining visual-region detection, 3D localization, audio generation, and spatial mixing to represent scenes through sound.",
    problem:
      "How can a system take different kinds of visual content and produce meaningful spatialized audio without being tuned to each new scene?",
    contributions: [
      "Contributed to the project paper and development of the zero-shot visual-to-spatial-audio pipeline.",
      "Built reproducible evaluation scripts to test the pipeline across varied visual media.",
      "Helped generalize the workflow to images, videos, graphics, and AI-generated content."
    ],
    outcome:
      "MLH hackathon winner. The project demonstrates spatial scene understanding and cross-modal generation; detailed quantitative results are not publicly listed here.",
    stack: ["Python", "Computer vision", "3D localization", "Audio generation", "Evaluation"]
  },
  {
    slug: "ask-canada",
    title: "Ask Canada · Opinion Atlas",
    eyebrow: "Thunder Bay AI Hackathon · Retrieval-Augmented Generation",
    category: "AI / ML",
    period: "January 2026",
    featured: true,
    description:
      "Searchable opinion atlas that retrieves Canadian public discussions and turns sources into grounded summaries.",
    overview:
      "A hackathon application that indexed Canada-focused Reddit discussions for retrieval and produced evidence-grounded AI summaries via a Streamlit interface.",
    problem:
      "Large collections of public discussion are hard to search and summarize without losing the connection between an answer and the underlying evidence.",
    contributions: [
      "Developed and integrated a searchable retrieval/indexing workflow for a large discussion corpus.",
      "Connected retrieval results to a Streamlit frontend and visualization output.",
      "Resolved Git merge conflicts and helped get the complete backend-to-UI demo functioning."
    ],
    outcome:
      "Delivered a working hackathon demonstration designed for kiosk or Raspberry Pi display. Focused on explainable, source-connected summaries.",
    stack: ["Python", "RAG", "Streamlit", "Retrieval", "Git"]
  },
  {
    slug: "zomigo",
    title: "Zomigo · Remote Logistics",
    eyebrow: "Thunder Bay AI Hackathon · Runner-up",
    category: "Software",
    period: "September 2026",
    featured: true,
    description:
      "Constraint-aware flight planning for grocery deliveries to remote northern communities.",
    overview:
      "A team hackathon solution tackling the practical challenge of transporting grocery orders by aircraft to remote northern communities.",
    problem:
      "A proposed delivery plan is only useful if its aircraft can actually carry the assigned cargo. Totes, payload weight, and cargo volume impose hard constraints.",
    contributions: [
      "Worked on parsing capacity data from CSV files.",
      "Implemented or supported aircraft loading checks for tote count, weight, and available cargo volume.",
      "Helped translate operational constraints into testable application logic while coordinating with teammates."
    ],
    outcome:
      "Team placed second in the Zomigo Challenge. The result illustrates applied problem-solving under a short deadline.",
    stack: ["TypeScript", "CSV processing", "Constraint checking", "Logistics"]
  },
  {
    slug: "finch-cubesat",
    title: "FINCH 3U CubeSat · ML Tooling",
    eyebrow: "University of Toronto Aerospace Team",
    category: "Aerospace",
    period: "2023 – 2024",
    featured: true,
    description:
      "Reference-data automation, synthetic image-shift generation, and ML validation tooling for a student satellite program.",
    overview:
      "Machine Learning Engineer within the University of Toronto Aerospace Team (UTAT), contributing tools supporting the FINCH 3U CubeSat program.",
    problem:
      "Engineering teams need repeatable experiments and efficient validation tools to work confidently with imaging and calibration-related data.",
    contributions: [
      "Automated reference-data extraction and generated synthetic SMILE shifts.",
      "Built tools for repeatable machine learning validation.",
      "Optimized an algorithm workflow to approximately 65 seconds of runtime.",
      "Collaborated with thermal and imaging subteams using Git, testing, and review practices."
    ],
    outcome:
      "Improved repeatability and runtime of project tooling for collaborative engineering research.",
    stack: ["Python", "Machine learning", "Data automation", "Testing", "Git"]
  },
  {
    slug: "graph-optimization",
    title: "Graph Ordering & Integer Programming",
    eyebrow: "Undergraduate Research · Lakehead University",
    category: "Research",
    period: "2026 – Present",
    featured: true,
    description:
      "Mathematical formulations for graph vertex-ordering under precedence and budget constraints.",
    overview:
      "Research with Dr. Moira MacNeil on exact optimization approaches for ordering vertices in bipartite graphs.",
    problem:
      "A valid ordering must respect precedence relationships while keeping a running budget feasible, creating a challenging discrete optimization problem.",
    contributions: [
      "Developed position-based and prefix-based binary-variable formulations.",
      "Derived ILP constraints for permutations, precedence relations, and running-budget feasibility.",
      "Investigated LP relaxation strength and compared alternative formulations."
    ],
    outcome:
      "Developing and comparing mathematical models to better understand the underlying combinatorial problem; research is ongoing.",
    stack: ["Integer linear programming", "Graph theory", "Optimization", "Algorithms"]
  },
  {
    slug: "dygnostech",
    title: "DygnosTech · Side-Effect Prediction",
    eyebrow: "MetroHacks · Winner",
    category: "AI / ML",
    period: "November 2022",
    description:
      "Graph-based drug side-effect prediction combining molecular structure and patient-history information.",
    overview:
      "MetroHacks 2022 winning project exploring explainable predictions from molecular graphs and patient history.",
    problem:
      "Drug side-effect prediction combines structured chemical information with person-level context and benefits from interpretable outputs.",
    contributions: [
      "Worked on a graph-attention model representing molecular graphs alongside patient history.",
      "Built explainability output using Streamlit and Graphviz.",
      "Contributed to inference optimization using WebAssembly."
    ],
    outcome: "Winner at MetroHacks 2022; hackathon prototype, not a clinical diagnostic product.",
    stack: ["Graph attention networks", "Streamlit", "Graphviz", "WebAssembly"]
  },
  {
    slug: "robotrix",
    title: "Robotics & Embedded Prototypes",
    eyebrow: "Robotrix India · Developer Internship",
    category: "Embedded",
    period: "2021",
    description:
      "Connected software and hardware in IoT lab automation and a low-cost quadcopter control prototype.",
    overview:
      "Embedded Systems Developer Intern working with microcontrollers, single-board computers, and robotics prototypes.",
    problem:
      "Build practical control and automation systems using low-cost hardware and maintainable code.",
    contributions: [
      "Built IoT lab-automation prototypes using Arduino/NodeMCU and Raspberry Pi.",
      "Developed and tested elements of a low-cost quadcopter control system with C/C++ and Python."
    ],
    outcome: "Gained experience connecting control logic, embedded devices, and physical systems.",
    stack: ["C/C++", "Python", "Arduino", "NodeMCU", "Raspberry Pi"]
  }
];

export const otherExperience = [
  {
    organization: "Indian Space Society",
    role: "Research Fellow",
    date: "2021 – 2022",
    text: "Co-authored a literature review on quasars as standard candles, synthesizing research findings and open questions."
  },
  {
    organization: "University of Toronto Aerospace Team",
    role: "Thermal Team Researcher",
    date: "2022 – 2023",
    text: "Researched thermo-optical tape properties for spacecraft thermal applications and documented findings for the engineering team."
  }
];

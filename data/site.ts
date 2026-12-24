// Edit project details here. All case-study pages and project cards update automatically.
// Only publish information you are comfortable sharing publicly.

export const site = {
  name: "Bhavya Bhatt",
  email: "bhavya.p.bhatt@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhavya-bhatt-79555a215",
  github: "https://github.com/Bhavya1435",
  location: "Ontario, Canada",
  resumeUrl: "/Bhavya_Bhatt_Resume.pdf",
  academicCvUrl: "/Bhavya_Bhatt_Academic_CV.pdf",
  headline: "Honours B.Sc. double degree in Computer Science and Physics.",
  subheadline:
    "Undergraduate research and software projects in machine learning, optimization, and engineering.",
};

const cvis2026 = {
  conference: "12th Annual Conference on Vision and Intelligent Systems — University of Waterloo, Canada (2026)",
  status: "Accepted poster",
};

export const publications = [
  {
    id: "intellisys-2027",
    title: "Beyond Task Accuracy: Representation, Architecture and Task Effects on Privacy–Utility Trade-offs in Differentially Private EEG Learning",
    authors: "Bhavya Bhatt and Garima Bajwa",
    conference: "13th Intelligent Systems Conference (IntelliSys 2027)",
    location: "Amsterdam, Netherlands",
    status: "Accepted for oral presentation and publication",
    authorPosition: 1,
  },
  {
    id: "cvis-2026-eeg",
    title: "Representation Matters: Privacy-Utility Trade-offs of Raw and Grayscale EEG under Differential Privacy",
    authors: "B. Bhatt, P. Ravishankar, and G. Bajwa",
    ...cvis2026,
    authorPosition: 1,
  },
  {
    id: "cvis-2026-mnist",
    title: "When Does Adversarial Training Stop a Backdoor Attack? A Study on MNIST",
    authors: "P. Ravishankar, B. Bhatt, and G. Bajwa",
    ...cvis2026,
    authorPosition: 2,
  },
];

export type Category = "Research" | "AI / ML" | "Software" | "Scientific computing" | "Aerospace" | "Embedded";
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
    title: "EEG Privacy & Trustworthy Machine Learning",
    eyebrow: "Undergraduate Researcher · Supervisor: Dr. Garima Bajwa",
    category: "Research",
    period: "Jan 2026 – Present",
    featured: true,
    description:
      "Studying how representation, model architecture, and task affect privacy–utility trade-offs in differentially private EEG learning.",
    overview:
      "Research with Dr. Garima Bajwa on privacy and predictive utility in EEG learning. The IntelliSys 2027 study compares representations, architectures, and task effects across four EEG classification tasks from ERP CORE and PhysioNet. Related work compares raw and grayscale N170 representations and examines identity leakage in EEG-based dementia classification across Alzheimer's disease, frontotemporal dementia, and healthy controls.",
    problem:
      "A diagnostic model can perform well while retaining unintended subject-identifying information. Measuring both outcomes requires careful data splitting and reproducible evaluation.",
    contributions: [
      "Built reproducible EEG preprocessing, training, and evaluation pipelines with participant-disjoint data splits.",
      "Ran an N170 sweep across 19 nominal privacy budgets, with architecture and clipping ablations and selected three-seed comparisons.",
      "Implemented baselines including EEGNet and ShallowFBCSPNet and investigated subject-identity leakage alongside diagnostic performance.",
      "Presented “Balancing Privacy and Utility in EEG-Based Dementia Classification” at the Rita Nicholas Undergraduate Research Conference at Lakehead University in February 2026."
    ],
    outcome:
      "In one single-seed N170 comparison under differentially private SGD, compact complex Fourier inputs reduced closed-set identity balanced accuracy from 52.54% to 30.54% for enrolled participants unseen by the encoder. Default-threshold validation task balanced accuracy was 57.36% versus 57.32%. These identity scores measure empirical predictability. The formal differential privacy guarantee applies at the trial level. The first-author IntelliSys 2027 paper was accepted for oral presentation and publication.",
    stack: ["Python", "PyTorch", "MNE-Python", "scikit-learn", "Opacus", "Trial-level differential privacy", "Participant-disjoint evaluation"]
  },
  {
    slug: "charged-particle-dynamics",
    title: "Charged Particle Dynamics · Numerical Simulation",
    eyebrow: "Classical Mechanics II · Lakehead University · Dr. Hubert de Guise",
    category: "Scientific computing",
    period: "Fall 2026",
    description: "A collaborative course project on charged-particle trajectories and guiding-center approximations.",
    overview: "Implemented five numerical investigations of Lorentz-force dynamics and validated the simulations against theoretical predictions.",
    problem: "How accurately does the guiding-center approximation represent full particle trajectories in the prescribed magnetic fields?",
    contributions: [
      "Implemented and validated numerical simulations using Python, NumPy, SciPy, and Matplotlib.",
      "Compared full trajectories with guiding-center approximations and tested convergence, conservation, and sensitivity."
    ],
    outcome: "In the prescribed off-axis magnetic bottle simulation, gyro-averaging reduced maximum position error from 1.505 to 0.111, a 13.6-fold reduction.",
    stack: ["Python", "NumPy", "SciPy", "Matplotlib", "Numerical ODE integration"]
  },
  {
    slug: "see-2-sound",
    title: "SEE-2-SOUND",
    eyebrow: "Award-winning Hackathon · Spatial AI",
    category: "AI / ML",
    period: "Apr – Jun 2024",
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
      "Implemented flight-capacity CSV parsing and load-planning constraints.",
      "Checked aircraft loading against tote count, weight, and available cargo volume.",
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
    period: "May 2023 – Sep 2024",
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
    eyebrow: "Undergraduate Researcher · Supervisor: Dr. Moira MacNeil",
    category: "Research",
    period: "May 2026 – Present",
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
    slug: "software-repository-mining",
    title: "Software Repository Mining",
    eyebrow: "Undergraduate Researcher · Supervisor: Dr. Saikat Mondal",
    category: "Research",
    period: "Sep 2026 – Present",
    description: "Exploring software repository and developer-skills data for the MSR 2027 Mining Challenge.",
    overview: "Undergraduate research at Lakehead University with Dr. Saikat Mondal on empirical questions about software development.",
    problem: "What empirical questions about developer skills can be studied with the repository data available for the MSR 2027 Mining Challenge?",
    contributions: ["Exploring repository and developer-skills data and identifying empirical research questions."],
    outcome: "Research is ongoing.",
    stack: ["Software repository mining", "Empirical research"]
  },
  {
    slug: "into-the-reviewverse",
    title: "Into the ReviewVerse — AI-Powered Product Review Analysis",
    eyebrow: "Collaborative hackathon project",
    category: "AI / ML",
    period: "July 2023",
    description: "A machine learning web app that analyzes product reviews and summarizes their pros and cons to help shoppers compare products.",
    overview: "The team combined a Flask web app with a review analysis pipeline based on LLaMA and LoRA.",
    problem: "Key product advantages and disadvantages can be hard to find across many individual reviews.",
    contributions: [
      "Developed backend functionality using Python and Flask.",
      "Assisted with dataset preparation for the machine learning pipeline.",
      "Collaborated on integrating AI-powered review analysis into a functional web application."
    ],
    outcome: "The application returns a concise list of product advantages and disadvantages from the reviews it analyzes.",
    stack: ["Python", "Flask", "LLaMA", "LoRA", "PyTorch", "JavaScript", "WebAssembly"],
    proof: { label: "View project on Devpost", href: "https://devpost.com/software/into-the-reviewverse" }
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
    period: "Jan – Apr 2021",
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

export const quantumVolunteerResearch = {
  organization: "Lakehead University",
  supervisor: "Dr. Saad Bin Ahmed",
  role: "Volunteer Researcher — Quantum Computing & Quantum Machine Learning",
  period: "January 2026 – May 2026",
  activities: [
    "Assisted with literature reviews on quantum computing approaches to Transformer architectures and attention mechanisms.",
    "Took part in research discussions and preliminary exploration of how the attention architecture introduced in Attention Is All You Need could be implemented in a quantum computing framework.",
    "Gained foundational research experience in quantum machine learning, quantum information processing, and quantum attention mechanisms.",
  ],
};

export const otherExperience = [
  {
    organization: "University of Toronto Aerospace Team",
    role: "Thermal Team Researcher",
    date: "Oct 2022 – May 2023",
    text: "Researched thermo-optical tape properties for spacecraft thermal applications and documented findings for the engineering team."
  },
  {
    organization: "Indian Space Society",
    role: "Research Fellow (Remote)",
    date: "Nov 2021 – Feb 2022",
    text: "Contributed to a literature review on quasars as standard candles, synthesizing prior work and open questions."
  }
];

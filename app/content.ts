// All the words on the site live here. Edit this file to change the site.

export const site = {
  name: "Arda Tanyeri",
  title: "Data Science & Economics student · quantitative research & data analysis",
  description:
    "Arda Tanyeri is a Data Science and Economics student at Northeastern looking for work with early-stage start-ups in data analysis, quantitative research or fintech.",
  bio: "I'm a Data Science and Economics student at Northeastern who builds analysis you can check and rerun. As a junior quantitative analyst co-op at Pinnbrook Capital Management, I automated Bloomberg data pipelines and built equity signals and risk analysis in Python. In my own projects I test results before I trust them.",
  currently: {
    looking:
      "Looking for work with early-stage start-ups in data analysis, quantitative research or fintech.",
    details:
      "Open to project-based or trial arrangements, and to remote work or relocating anywhere.",
    graduation: "B.S. Data Science and Economics, Northeastern, Class of 2027",
  },
  year: 2026,
};

export const links = {
  email: "atanyeri27@gmail.com",
  github: "https://github.com/atanyeri",
  linkedin: "https://www.linkedin.com/in/arda-tanyeri",
  resume: "/resume.pdf",
};

export type Project = {
  label: string;
  title: string;
  question: string;
  did: string;
  result: string;
  why: string;
  tools: string[];
  link: { text: string; href: string };
};

export const projects: Project[] = [
  {
    label: "Econometrics · Replication",
    title: "Replicating Hansen (2015): the sign survives, the size is a range",
    question:
      "Does crossing the 0.08 BAC DUI threshold reduce repeat drunk driving, and how robust is Hansen's (2015, American Economic Review) estimate?",
    did: "Replicated Hansen's regression discontinuity design on the Washington State breath-test data, ran 192 alternative specifications to test robustness, and packaged it as a one-command reproducible pipeline (reproduce.py).",
    result:
      "My replication estimates −0.0221 (SE 0.0041), N = 93,899, against the paper's −0.021; across 192 specifications the estimate runs from −0.0241 to −0.0072, median −0.0165.",
    why: "I check whether a published result holds up before relying on it, and I deliver analysis anyone can rerun with one command.",
    tools: ["Python", "pandas", "NumPy", "statsmodels", "rdrobust", "Jupyter"],
    link: {
      text: "View on GitHub",
      href: "https://github.com/atanyeri/Midterm_ReplicationStudy",
    },
  },
];

export const experience = [
  {
    company: "Pinnbrook Capital Management",
    role: "Junior Quantitative Analyst Co-op",
    dates: "Jul 2025 – Dec 2025",
    points: [
      "Built 100+ Python scripts (pandas, NumPy, statsmodels) and automated pipelines for Bloomberg data retrieval (pdblp), data cleaning, and reporting, reducing manual processing time by 80%",
      "Developed equity signals (rolling relative highs/lows, factor-relative performance) on 1,000+ tickers",
    ],
  },
];

export const education = [
  {
    title: "Northeastern University",
    detail: "B.S. Data Science and Economics, Class of 2027",
  },
  {
    title: "Coursework",
    detail:
      "Econometrics, Computational Finance, Financial Economics, Advanced Programming with Data",
  },
  {
    title: "Northeastern University London",
    detail: "Global Scholars Program, Sep 2023 – Dec 2023",
  },
  {
    title: "FINRA Securities Industry Essentials (SIE)",
    detail: "Completed September 2026",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "R"] },
  {
    group: "Libraries",
    items: ["pandas", "NumPy", "statsmodels", "SciPy", "scikit-learn", "rdrobust", "pdblp"],
  },
  {
    group: "Methods",
    items: [
      "Regression discontinuity",
      "Robustness checks across specifications",
      "VaR and Expected Shortfall",
      "Monte Carlo simulation",
      "Multi-factor risk models",
      "Reproducible pipelines",
    ],
  },
  { group: "Tools", items: ["Bloomberg", "AWS", "Excel", "Jupyter"] },
];

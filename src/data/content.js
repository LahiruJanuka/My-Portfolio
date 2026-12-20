import {
  bioData,
  coreSkills,
  projectsList,
  educationTimeline,
  clientFeedback,
} from "./portfolioData";

/**
 * Structured view over portfolioData.js.
 * Every string that existed on the previous site is kept verbatim here or in
 * portfolioData.js. Nothing is rewritten, shortened or invented.
 */

export const brand = "JANUX";

export const movements = [
  { id: "overture", num: "01", name: "Overture", nav: "Top" },
  { id: "about", num: "02", name: "Calibration", nav: "About" },
  { id: "practice", num: "03", name: "Practice", nav: "Practice" },
  { id: "projects", num: "04", name: "Instruments", nav: "Work" },
  { id: "experience", num: "05", name: "Record", nav: "Record" },
  { id: "testimonials", num: "06", name: "Voices", nav: "Voices" },
  { id: "contact", num: "07", name: "Signal", nav: "Contact" },
];

export const movementIds = movements.map((movement) => movement.id);

export const contact = {
  email: "lahirujanukaob1120@gmail.com",
  location: "Dambulla, Sri Lanka",
  github: "https://github.com/lahirujanuka",
  linkedin: "https://linkedin.com/in/lahirujanuka",
};

const projectSlugs = ["portfolio-website", "govi-gnana", "sams", "lms-cms"];

/** Projects with stable URL slugs for the focused dossier view. */
export const projectEntries = projectsList.map((project, index) => ({
  ...project,
  slug: projectSlugs[index] ?? `project-${index + 1}`,
}));

export const aboutCopy = {
  paragraphs: [
    "I’m a Computer Science and Engineering undergraduate at the University of Moratuwa, passionate about building reliable, scalable and secure software. My interests span backend engineering, cloud and DevOps, distributed systems, AI-powered applications and DevSecOps.",
    "I enjoy working across the software development lifecycle, from designing backend architectures and APIs to building intuitive user interfaces and deploying secure applications. Through projects involving agentic AI, agricultural forecasting and system monitoring, I explore practical ways to solve real-world problems with technology.",
    "I’m particularly interested in bringing security into every stage of software development while continuously learning, experimenting and building. Based in Dambulla, Sri Lanka, and open to internship and collaborative opportunities.",
  ],
  signOff: "Always Exploring, Always Building.",
};

/**
 * Grouped index of capabilities. The first group is the site's original
 * coreSkills list, verbatim. The following groups come from the CV so that
 * the full skill set has a home on the page.
 */
export const skillGroups = [
  { label: "Core practice", items: coreSkills },
  {
    label: "Languages",
    items: ["C", "C++", "Python", "Java", "JavaScript"],
  },
  {
    label: "Web & interface",
    items: ["HTML", "CSS", "React", "Tailwind CSS", "UI Libraries (Material UI)"],
  },
  {
    label: "Data & versioning",
    items: ["Database Management: Sqlite3", "Version Control: Git, GitHub"],
  },
  {
    label: "Deployment & tools",
    items: [
      "Render",
      "Vercel",
      "Streamlit Cloud",
      "VS Code",
      "IntelliJ IDEA",
      "Xilinx Vivado",
    ],
  },
];

/** Academic facts taken from the downloadable CV*/
export const academicRecord = [
  { label: "CGPA", value: "3.9 / 4.0", wide: true },
  { label: "A/L results", value: "3 A passes" },
  { label: "Z-score", value: "2.2389" },
];

export const academicDetail = {
  school: "A/Kekirawa Central College",
  period: "2015 – 2023",
  stream: "G.C.E. Advanced Level, Physical Science Stream",
  grades: "Combined Mathematics – A, Physics – A, Chemistry – A",
  honours: "Dean's List, Semester 1, University of Moratuwa",
};

export {
  bioData,
  coreSkills,
  projectsList,
  educationTimeline,
  clientFeedback,
};

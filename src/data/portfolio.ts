import { DATA } from "@/data/resume";
import { getCaseStudy } from "@/data/case-studies";

export type PortfolioLink = { label: string; href: string };
export type PortfolioSectionId = "about" | "expertise" | "work" | "experience" | "learning-notes" | "lab" | "paper-reading" | "activity" | "contact";
export type PortfolioSection = { id: PortfolioSectionId; label: string };

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: readonly string[];
  links: readonly PortfolioLink[];
  image?: { src: string; alt: string };
  video?: string;
  highlight?: { outcome: string; evidence: string };
  /** Populate when an independently authored case study is available. */
  caseStudyHref?: string;
};

export type ProjectGroup = { id: string; label: string; projects: readonly Project[] };

export type Experience = {
  id: string;
  kind: "work" | "education";
  organization: string;
  role: string;
  description: string;
  location?: string;
  period?: { start: string; end?: string };
  logo?: string;
  links: readonly PortfolioLink[];
};

/** Unset resources are deliberately absent from the rendered navigation. */
export const portfolioResources: { cv?: PortfolioLink; portrait?: { src: string; alt: string } } = {
  cv: { label: "CV", href: "/documents/Fan_Shunjie_Resume.pdf" },
};

export const portfolioSections: readonly PortfolioSection[] = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "lab", label: "Lab" },
  { id: "learning-notes", label: "Notes" },
  { id: "paper-reading", label: "Papers" },
  { id: "activity", label: "Activity" },
  { id: "contact", label: "Contact" },
];

const projectGroups = [
  { id: "industry", label: "Industry Projects", titles: ["MDSBU Project"] },
  { id: "capstone", label: "Capstone Projects", titles: ["AMR Software Stack", "CtrlKine-AMR"] },
  { id: "open-source", label: "Open-Source Projects", titles: ["WUWAOS"] },
  { id: "independent", label: "Independent Projects", titles: ["WUWACP"] },
  { id: "coursework", label: "Course Projects", titles: ["作業系統樂觀同步機制", "Verilog FPGA Game", "Java Maze Game"] },
] as const;

const projectHighlights: Partial<Record<string, NonNullable<Project["highlight"]>>> = {
  "MDSBU Project": { outcome: "Developing industrial EtherCAT diagnostic tooling at Delta Electronics.", evidence: "Selected demos show analysis and waveform visualization; company source code is not published." },
  "AMR Software Stack": {
    outcome: "Deployed a ROS 2 navigation stack on a physical mobile robot.",
    evidence: "Integrated LiDAR, Nav2, and ESP32/micro-ROS. Verified the robot’s scan, odometry, velocity commands, and TF data flows.",
  },
  WUWAOS: {
    outcome: "Built a RISC-V operating system that boots in QEMU.",
    evidence: "Implemented round-robin scheduling, Sv39 virtual memory, and the WUFS filesystem. The documentation maps each subsystem to its implementation.",
  },
};

function getProject(title: string): Project {
  const source = DATA.projects.find((project) => project.title === title && !project.private);
  if (!source) throw new Error(`Missing public portfolio project: ${title}`);
  const id = title === "作業系統樂觀同步機制" ? "optimistic-synchronization" : title.toLowerCase().replaceAll(" ", "-");
  return {
    id,
    title: source.title,
    subtitle: source.subtitle,
    description: source.description,
    technologies: source.technologies,
    links: source.links.map((link) => ({ label: link.type, href: link.href })),
    image: source.image ? { src: source.image, alt: `${source.title} project overview` } : undefined,
    video: source.video || undefined,
    highlight: projectHighlights[title],
    caseStudyHref: getCaseStudy(id) ? `/projects/${id}` : undefined,
  };
}

export const portfolioProjectGroups: readonly ProjectGroup[] = projectGroups.map(({ id, label, titles }) => ({
  id,
  label,
  projects: titles.map(getProject),
}));

export const portfolioExperiences: readonly Experience[] = [
  {
    id: "ncku-education",
    kind: "education",
    organization: "National Cheng Kung University",
    role: "B.Eng. in Engineering Science",
    description: "Selected coursework: operating systems, algorithms, computer organization and assembly, control systems, digital logic, and VLSI circuit design.",
    location: "Tainan, Taiwan",
    period: { start: "Sep 2023", end: "Jun 2027 (expected)" },
    logo: "/brands/ncku.jpg",
    links: [],
  },
  ...DATA.work.map((work) => ({
    id: work.company.toLowerCase().replaceAll(" ", "-"),
    kind: "work" as const,
    organization: work.company,
    role: work.title,
    description: work.description,
    location: work.location,
    period: { start: work.start, end: work.end },
    logo: work.logoUrl,
    links: [{ label: "Engineering case study", href: "/projects/mdsbu-project" }, ...work.links.map((link) => ({ label: link.type, href: link.href }))],
  })),
  {
    id: "ncku-graduate-education",
    kind: "education",
    organization: "National Cheng Kung University",
    role: "Master’s Program in Engineering Science",
    description: "Computer Science and Applications Track (資訊工程與應用組). Incoming graduate student; research interests include systems software and distributed systems.",
    location: "Tainan, Taiwan",
    period: { start: "Admitted" },
    logo: "/brands/ncku.jpg",
    links: [],
  },
];

export const portfolioContactLinks: readonly PortfolioLink[] = [
  { label: "Email", href: `mailto:${DATA.contact.email}` },
  { label: "GitHub", href: DATA.contact.social.GitHub.url },
  { label: "LinkedIn", href: DATA.contact.social.LinkedIn.url },
];

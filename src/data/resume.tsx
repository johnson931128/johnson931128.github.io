import { Icons } from "@/components/icons";
import { FileText } from "lucide-react";

type NavigationItem = {
  href: string;
  icon: typeof Icons.github;
  label: string;
};

type HackathonItem = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image?: string;
  links: { title: string; icon: React.ReactNode; href: string }[];
};

const githubLink = (href: string) => ({
  type: "GitHub",
  href,
  icon: <Icons.github className="size-3" aria-hidden />,
});

const demoLink = (href: string) => ({
  type: "Demo",
  href,
  icon: <Icons.youtube className="size-3" aria-hidden />,
});

const slidesLink = (href: string) => ({
  type: "Slides",
  href,
  icon: <FileText className="size-3" aria-hidden />,
});

export const DATA = {
  name: "Johnson Fan",
  nameZh: "范舜傑",
  initials: "JF",
  role: "Software Engineering / Embedded Systems / Robotics",
  educationLine: "Engineering Science @ National Cheng Kung University",
  url: "https://johnson931128.github.io",
  location: "Tainan, Taiwan",
  description:
    "Engineering Science student focused on software systems, embedded development, robotics, and industrial communication.",
  heroIntro:
    "I build careful, maintainable software that connects system design with real-world constraints.",
  summary:
    "Engineering Science student at National Cheng Kung University, building software that connects system design to real hardware.",
  currentStatus:
    "Current work spans EtherCAT tooling and agent workflows, AMR simulation and navigation, and systems programming.",
  avatarUrl: "",
  skills: ["C", "C++", "C#", "Python", "Java", "Verilog", "Linux", "ROS 2", "RISC-V", "EtherCAT", "Git", "CMake"],
  navbar: [] as NavigationItem[],
  contact: {
    email: "fanj631@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/johnson931128",
        icon: Icons.github,
        navbar: false,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/FAN28",
        icon: Icons.linkedin,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:fanj631@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Delta Electronics",
      href: "",
      badges: [],
      location: "Tainan, Taiwan",
      title: "Software Engineering Intern",
      logoUrl: "/brands/delta-electronics.png",
      start: "Jul 2026",
      end: "Jun 2027 (expected)",
      description:
        "Developing industrial communication analysis software in C#/.NET. Work includes extracting and normalizing captured EtherCAT datagrams, reconstructing device states and protocol behavior, and organizing diagnostic results into timelines and reports. Focus areas include modular interfaces, traceable data processing, and verification.",
      links: [
        demoLink("/demos/mdsbu-ethercat-analyzer"),
        slidesLink("/slides/mdsbu-ethercat-analyzer-architecture"),
      ],
    },
  ],
  education: [],
  projects: [
    {
      title: "MDSBU Project",
      subtitle: "EtherCAT Packet Analysis · Delta Electronics",
      href: undefined,
      dates: "2026",
      active: true,
      private: false,
      description: "Industrial communication tooling that converts captured EtherCAT datagrams into structured diagnostic results, device-state timelines and reports. Selected public materials only; source code is not published.",
      technologies: ["C#", ".NET", "EtherCAT", "PCAPNG", "TShark"],
      links: [demoLink("/demos/mdsbu-ethercat-analyzer"), slidesLink("/slides/mdsbu-ethercat-analyzer-architecture")],
      image: "",
      video: "",
    },
    {
      title: "CtrlKine-AMR",
      subtitle: "2D AMR Simulator & Environment Editor",
      href: "https://github.com/johnson931128/CtrlKine-AMR",
      dates: "",
      active: false,
      private: false,
      description:
        "A lightweight 2D AMR simulator and environment editor built from scratch for validating robot motion, collision behavior, and navigation concepts before hardware deployment.",
      technologies: ["C++", "SFML"],
      links: [githubLink("https://github.com/johnson931128/CtrlKine-AMR")],
      image: "/projects/ctrlkine-amr.jpg",
      video: "/projects/ctrlkine-amr.mp4",
    },
    {
      title: "AMR Software Stack",
      subtitle: "Real-Robot Navigation Stack",
      href: "https://github.com/johnson931128/amr_software_ws",
      dates: "",
      active: false,
      private: false,
      description:
        "A ROS 2 Jazzy AMR software stack spanning simulation and real-robot deployment, integrating LiDAR, Raspberry Pi 5, ESP32/micro-ROS, SLAM, AMCL, Nav2, and mission-level task control.",
      technologies: [
        "ROS 2 Jazzy",
        "Nav2",
        "SLAM",
        "AMCL",
        "RPLIDAR A1M8",
        "Raspberry Pi 5",
        "ESP32",
        "micro-ROS",
      ],
      links: [
        githubLink("https://github.com/johnson931128/amr_software_ws"),
        demoLink("https://www.youtube.com/watch?v=47RL0V7g4iQ"),
        slidesLink("/slides/amr-software-stack.pdf"),
      ],
      image: "/projects/amr-software-stack.jpg",
      video: "",
    },
    {
      title: "WUWAOS",
      subtitle: "RISC-V Operating System",
      href: "https://github.com/johnson931128/WUWAOS",
      dates: "",
      active: false,
      private: false,
      description:
        "An operating system written in C and RISC-V assembly, running on QEMU. The implementation covers process management, round-robin scheduling, Sv39 virtual memory, and the custom WUFS filesystem, with topic-based documentation connecting design decisions to the code.",
      technologies: ["C", "RISC-V", "QEMU", "Sv39", "WUFS"],
      links: [
        { type: "Documentation", href: "https://johnson931128.github.io/WUWAOS/", icon: <FileText className="size-3" aria-hidden /> },
        githubLink("https://github.com/johnson931128/WUWAOS"),
      ],
      image: "/projects/wuwaos-boot.png",
      video: "",
    },
    {
      title: "WUWACP",
      subtitle: "RV64 Full-System Emulator · Phase 1",
      href: "https://github.com/johnson931128/WUWACP",
      dates: "2026",
      active: true,
      private: false,
      description: "A C++20 RV64 emulator targeting WUWAOS. The CPU interpreter, decoder and baseline CSR handling are implemented; the README records four passing local CTest suites. Full-system boot remains planned.",
      technologies: ["C++20", "RISC-V", "CMake", "CTest"],
      links: [githubLink("https://github.com/johnson931128/WUWACP")],
      image: "",
      video: "",
    },
    {
      title: "作業系統樂觀同步機制",
      subtitle: "Optimistic Synchronization",
      href: undefined,
      dates: "",
      active: false,
      private: false,
      description:
        "實作 Optimistic Synchronization，以 Fine-grained Mutex 與 Validate/Retry 處理多執行緒 Race Condition。",
      technologies: [
        "C",
        "POSIX Threads (pthread)",
        "Mutex",
        "Optimistic Synchronization",
      ],
      links: [demoLink("/demos/optimistic-synchronization")],
      image: "/brands/optimistic-synchronization.png",
      video: "",
    },
    {
      title: "Verilog FPGA Game",
      subtitle: "Basys 3 VGA Game System",
      href: "https://github.com/johnson931128/practice/tree/main/verilog",
      dates: "",
      active: false,
      private: false,
      description:
        "A two-player VGA game for the Basys 3 FPGA, combining keypad input with pixel-generated paddle and ball gameplay, collision detection, score-area signals, dot-matrix output, and seven-segment timing.",
      technologies: ["Verilog", "FPGA", "Basys 3", "VGA"],
      links: [
        githubLink("https://github.com/johnson931128/practice/tree/main/verilog"),
        demoLink("/demos/verilog-fpga-game"),
        slidesLink("/slides/verilog-fpga-game"),
      ],
      image: "/projects/verilog-fpga-game.jpg",
      video: "/demos/verilog-fpga-game/demo-v3.mp4",
    },
    {
      title: "Java Maze Game",
      subtitle: "Procedural Maze Game",
      href: "https://github.com/johnson931128/JAVA/tree/main/MazeGame_final_ver",
      dates: "",
      active: false,
      private: false,
      description:
        "A Swing maze game that generates new mazes with depth-first search, increases maze size across levels, tracks elapsed and best times, and supports saving and continuing progress.",
      technologies: ["Java", "Swing"],
      links: [
        githubLink("https://github.com/johnson931128/JAVA/tree/main/MazeGame_final_ver"),
        demoLink("/demos/java-maze-game"),
      ],
      image: "/projects/java-maze.jpg",
      video: "/projects/java-maze-demo.mp4",
    },
    {
      title: "Other Projects",
      subtitle: "Experiments, coursework, and smaller engineering projects.",
      href: "https://github.com/johnson931128",
      dates: "",
      active: false,
      private: false,
      description: "",
      technologies: ["Rust", "C++", "ROS 2", "Embedded", "Systems"],
      links: [githubLink("https://github.com/johnson931128")],
      image: "",
      video: "",
    },
  ],
  hackathons: [] as HackathonItem[],
} as const;

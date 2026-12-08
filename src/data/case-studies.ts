export type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  role: string;
  technologies: readonly string[];
  problem: string;
  flow: readonly string[];
  decisions: readonly { title: string; detail: string }[];
  evidence: readonly string[];
  limits: readonly string[];
  links: readonly { label: string; href: string }[];
  image?: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    id: "mdsbu-project", title: "MDSBU — EtherCAT Analyzer", subtitle: "Industrial communication diagnostics", status: "Industry internship · selected public materials", role: "Software engineering intern, Delta Electronics",
    technologies: ["C#", ".NET", "EtherCAT", "PCAPNG", "TShark"],
    problem: "Reduce the manual effort required to interpret industrial network captures by converting packet-level observations into structured device behavior, diagnostic timelines and reports.",
    flow: ["PCAPNG capture", "Packet extraction / normalization", "Protocol and device-state analysis", "Structured results", "Diagnostic visualization"],
    decisions: [
      { title: "Separation of analysis stages", detail: "Keep extraction, protocol analysis, data models and presentation separate so each stage has a defined responsibility and downstream consumers receive consistent records." },
      { title: "Reconstruction rather than packet listing", detail: "Correlate datagrams across time to explain device state transitions, process data and mailbox transactions rather than treating frames as unrelated observations." },
      { title: "Verification and traceability", detail: "Cross-check derived results against observable packet behavior and protocol documentation; treat correctness of reconstructed information as a separate problem from successful execution." },
    ],
    evidence: ["Existing portfolio demonstrations show diagnostic analysis and waveform visualization.", "The public architecture presentation describes the modular analyzer design."],
    limits: ["Company source code, internal captures, proprietary specifications and unapproved performance figures are not included.", "Additional approved visual materials may be added separately."],
    links: [{ label: "Public demo", href: "/demos/mdsbu-ethercat-analyzer" }, { label: "Architecture presentation", href: "/slides/mdsbu-ethercat-analyzer-architecture" }],
  },
  {
    id: "wuwaos", title: "WUWAOS", subtitle: "An educational RISC-V operating system", status: "Working implementation · QEMU", role: "Independent systems project",
    technologies: ["C", "RISC-V assembly", "QEMU", "Sv39", "VirtIO"],
    problem: "Understand how an operating system coordinates execution, memory and persistent storage by implementing a small kernel and user programs rather than treating the OS as a black box.",
    flow: ["RV64 / OpenSBI", "Boot & traps", "Kernel subsystems", "System calls", "User programs / shell"],
    decisions: [
      { title: "Scheduling and synchronization", detail: "Timer-driven round-robin scheduling, process control blocks, sleep/wakeup, mutexes, semaphores and pipes connect the execution model to concrete kernel state." },
      { title: "Virtual memory", detail: "Sv39 page tables, copy-on-write fork, demand paging and FIFO replacement make address translation and page lifetime explicit." },
      { title: "Persistence", detail: "WUFS uses a redo journal and atomic file replacement; VirtIO block requests connect the filesystem to the virtual device." },
    ],
    evidence: ["Repository documents QEMU boot, UART shell, process and memory tests, and focused COW regression using make test-cow.", "A recorded QEMU session demonstrates process management, synchronization, pipes and file operations.", "The public specifications describe implementation choices and validation boundaries."],
    limits: ["Educational system, not Linux-compatible. General networking and general ELF compatibility are not supported.", "The latest multi-window GUI path has documented validation gaps; the portable release predates newer changes."],
    image: "/projects/wuwaos-boot.png",
    links: [{ label: "Source and README", href: "https://github.com/johnson931128/WUWAOS" }, { label: "Technical documentation", href: "https://johnson931128.github.io/WUWAOS/" }, { label: "Copy-on-write specification", href: "https://github.com/johnson931128/WUWAOS/blob/main/docs/SPEC-35-copy-on-write.md" }],
  },
  {
    id: "amr-software-stack", title: "AMR Software Stack", subtitle: "ROS 2 navigation and real-robot integration", status: "Simulation and hardware integration · in development", role: "Individual undergraduate capstone",
    technologies: ["ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "Raspberry Pi 5", "ESP32", "micro-ROS"],
    problem: "Extend single-floor navigation toward multi-floor missions while keeping navigation, task state, sensor interfaces and motor control separable between simulation and physical deployment.",
    flow: ["Mission control / FSM", "Nav2 + map / localization", "ROS 2 interfaces", "Pi / ESP32", "Motors, encoders and LiDAR"],
    decisions: [
      { title: "Separation of interfaces", detail: "A ROS 2 hardware interface layer separates velocity commands and sensor feedback from the navigation stack, allowing a common interface in simulation and on hardware." },
      { title: "Coordinate frames and feedback", detail: "LiDAR scans, odometry and TF connect sensing to localization and mapping; consistent transforms are essential to a usable navigation stack." },
      { title: "Mission-level control", detail: "A finite-state machine is used as the design approach for floor transitions and map switching, distinct from local navigation." },
    ],
    evidence: ["Capstone poster records Gazebo/Nav2 navigation and LiDAR/TF/SLAM validation.", "Physical platform integrates Raspberry Pi, ESP32, motor control and LiDAR; public demonstration and slides document the integration."],
    limits: ["Physical platform stability, encoder calibration and PID tuning require improvement.", "A full multi-floor mission on real hardware is not claimed as validated."],
    image: "/projects/amr-software-stack.jpg",
    links: [{ label: "Source code", href: "https://github.com/johnson931128/amr_software_ws" }, { label: "Robot demonstration", href: "https://www.youtube.com/watch?v=47RL0V7g4iQ" }, { label: "Capstone slides", href: "/slides/amr-software-stack.pdf" }],
  },
  {
    id: "wuwacp", title: "WUWACP", subtitle: "From-scratch RV64 full-system emulator", status: "Phase 1 · CPU interpreter", role: "Independent C++ systems project",
    technologies: ["C++20", "RV64IMAC", "Zicsr", "Zifencei", "CMake", "CTest"],
    problem: "Build a software model of an RV64 machine with WUWAOS as the eventual guest, prioritizing observable architectural behavior and correctness before optimization.",
    flow: ["Guest instruction bytes", "Memory interface", "Hart fetch / decode", "Execute / CSR", "Architectural state"],
    decisions: [
      { title: "Interpreter-first design", detail: "Two-stage fetch and instruction execution separate the CPU model from the memory interface, including mixed-width compressed instructions." },
      { title: "Testable architectural state", detail: "Registers, PC, instruction decoding and baseline CSRs are checked independently; x0 remains zero and invalid encodings are tested." },
      { title: "Compatibility roadmap", detail: "A physical bus, ELF loader, UART, privileged modes, Sv39 and VirtIO are planned as separate acceptance gates before guest OS boot." },
    ],
    evidence: ["Project README reports four local CTest suites passing on December 7, 2026: cpu_state, decoder, cpu_execute and csr.", "Build and test commands are published; external QEMU differential verification is explicitly marked NOT_RUN."],
    limits: ["No bootable machine CLI or ELF loader yet. WUWAOS boot remains a goal.", "Linux build, external differential tests and full-system compatibility have not yet been verified."],
    links: [{ label: "Source and test instructions", href: "https://github.com/johnson931128/WUWACP" }, { label: "Architecture", href: "https://github.com/johnson931128/WUWACP/blob/main/docs/ARCHITECTURE.md" }, { label: "Roadmap", href: "https://github.com/johnson931128/WUWACP/blob/main/docs/ROADMAP.md" }],
  },
  {
    id: "ctrlkine-amr", title: "CtrlKine-AMR", subtitle: "Lightweight 2D robot simulation", status: "Working prototype", role: "Independent C++ project",
    technologies: ["C++17", "SFML", "Differential drive", "OOP"],
    problem: "Reduce the friction of testing robot motion and navigation concepts by building a single lightweight environment editor and simulator.",
    flow: ["Input / editor", "Robot motion model", "Grid collision", "World state", "SFML visualization"],
    decisions: [
      { title: "Configurable kinematics", detail: "Separate physical parameters from source code so wheel geometry and robot dimensions can change without recompilation." },
      { title: "Collision handling", detail: "Predict robot vertices against the obstacle grid and restore the previous state if motion would enter an occupied cell." },
      { title: "Environment representation", detail: "Use a sparse set of occupied grid cells, separate simulation and UI viewports, and map screen positions to world coordinates." },
    ],
    evidence: ["Public README documents the motion controls, environment editor, collision approach and build commands.", "Project video and source show the simulator and editor."],
    limits: ["A simplified 2D motion model is not a substitute for physical dynamics.", "Localization and planning maturity need separate validation; the public README lists several navigation features as roadmap items."],
    image: "/projects/ctrlkine-amr.jpg",
    links: [{ label: "Source / build instructions", href: "https://github.com/johnson931128/CtrlKine-AMR" }, { label: "Recorded demo", href: "/projects/ctrlkine-amr.mp4" }],
  },
  {
    id: "verilog-fpga-game", title: "Verilog FPGA Game", subtitle: "VGA timing and peripheral integration", status: "Course team project · hardware demo", role: "VGA timing, rendering and module integration/debugging",
    technologies: ["Verilog", "FPGA", "VGA", "Digital logic"],
    problem: "Implement a two-player game directly as digital logic and coordinate the video output with gameplay and physical input/output.",
    flow: ["Keypad input", "Game state", "Pixel generation", "VGA timing", "Display / score outputs"],
    decisions: [{ title: "Raster timing", detail: "Generate horizontal and vertical synchronization and pixel positions for a 640 × 480 active display." }, { title: "Module integration", detail: "Separate input, gameplay, rendering and score/timer outputs; debug inconsistent state updates and timing through waveforms." }],
    evidence: ["Hardware demonstration, source and project slides are available.", "Course report records debugging of flicker, incorrect coordinates and integration timing."],
    limits: ["Educational FPGA project; no claim of production timing closure or comprehensive CDC signoff."],
    image: "/projects/verilog-fpga-game.jpg",
    links: [{ label: "Source", href: "https://github.com/johnson931128/practice/tree/main/verilog" }, { label: "Hardware demo", href: "/demos/verilog-fpga-game" }, { label: "Slides", href: "/slides/verilog-fpga-game" }],
  },
  {
    id: "java-maze-game", title: "Java Maze Game", subtitle: "Procedural generation and persistent state", status: "Course team project", role: "Maze generation, seeds, movement and save/load",
    technologies: ["Java", "Swing", "DFS", "File I/O", "TCP sockets"],
    problem: "Generate playable mazes with increasing complexity, and preserve enough state to restore a previously saved game.",
    flow: ["Seed + dimensions", "DFS maze generation", "Game state", "Swing interface", "Persistence / networking"],
    decisions: [{ title: "Reproducible generation", detail: "DFS and a seed allow maze layouts to be generated consistently." }, { title: "State persistence", detail: "Save/load requires seed, dimensions, level and player position rather than only the current screen." }],
    evidence: ["Source and demo show generation and gameplay; the team also prototyped multiplayer via TCP sockets."],
    limits: ["The multiplayer implementation is a prototype, not a production network service."],
    image: "/projects/java-maze.jpg",
    links: [{ label: "Source", href: "https://github.com/johnson931128/JAVA/tree/main/MazeGame_final_ver" }, { label: "Demo", href: "/demos/java-maze-game" }],
  },
  {
    id: "optimistic-synchronization", title: "Optimistic Synchronization", subtitle: "Concurrent access and validate/retry", status: "Operating systems coursework", role: "Course implementation",
    technologies: ["C", "POSIX threads", "Mutex", "Concurrency"],
    problem: "Explore how concurrent operations can check assumptions and retry when shared state changes instead of treating every operation as one coarse critical section.",
    flow: ["Read shared state", "Compute candidate", "Acquire lock / validate", "Commit or retry"],
    decisions: [{ title: "Validation boundary", detail: "Use fine-grained mutexes and validate/retry to check that an operation's assumptions still hold before updating shared state." }],
    evidence: ["Existing demonstration page documents the coursework implementation."],
    limits: ["No lock-free guarantee or performance advantage is claimed without workload-specific measurements."],
    links: [{ label: "Course demonstration", href: "/demos/optimistic-synchronization" }],
  },
];

export function getCaseStudy(id: string) { return caseStudies.find(study => study.id === id); }

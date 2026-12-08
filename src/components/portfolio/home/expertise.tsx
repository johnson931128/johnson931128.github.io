import Link from "next/link";
import styles from "./portfolio.module.css";

const areas = [
  { tone: "blue", title: "Systems software", tools: "C · RISC-V assembly · QEMU · POSIX threads", evidence: "Kernel scheduling, virtual memory, file systems, and an RV64 CPU interpreter.", href: "/projects/wuwaos", link: "WUWAOS" },
  { tone: "orange", title: "Embedded systems & robotics", tools: "ROS 2 · ESP32 · Raspberry Pi · Python", evidence: "Hardware interfaces, sensor data flows, navigation and robot deployment.", href: "/projects/amr-software-stack", link: "AMR Software Stack" },
  { tone: "red", title: "Industrial software", tools: "C# · .NET · EtherCAT · TShark", evidence: "Packet normalization, device state reconstruction and diagnostic tooling.", href: "/projects/mdsbu-project", link: "Delta Electronics · MDSBU" },
  { tone: "blue", title: "C++ application development", tools: "C++ · SFML · CMake · Git", evidence: "Modular simulation, motion models, configuration and testable interfaces.", href: "/projects/ctrlkine-amr", link: "CtrlKine-AMR" },
  { tone: "gold", title: "Digital design", tools: "Verilog · FPGA · VGA · VLSI coursework", evidence: "Timing control, peripheral integration, ALU/FPU testbenches and CPU pipeline coursework.", href: "/projects/verilog-fpga-game", link: "FPGA game" },
  { tone: "gold", title: "Distributed systems & networking", tools: "TCP sockets · concurrency · distributed systems coursework", evidence: "Course projects and ongoing study of coordination and consistency.", href: "/notes/distributed-systems", link: "Study notes" },
] as const;

export default function Expertise() {
  return <div className={styles.expertise}>
    {areas.map(area => <article key={area.title} data-tone={area.tone}>
      <h3>{area.title}</h3>
      <p className={styles.expertiseTools}>{area.tools}</p>
      <p>{area.evidence}</p>
      <Link href={area.href}>{area.link} ↗</Link>
    </article>)}
  </div>;
}

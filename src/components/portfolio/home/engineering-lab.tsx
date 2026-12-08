import Link from "next/link";
import styles from "./portfolio.module.css";

const labs = [
  { label: "Interactive model", title: "RV64 instruction fields", detail: "Inspect opcode, register fields and signed immediates from a 32-bit RISC-V I-type word.", href: "/lab/riscv-decoder", related: "/projects/wuwacp", project: "WUWACP" },
  { label: "Interactive model", title: "Differential-drive kinematics", detail: "Explore wheel speed, forward velocity and yaw rate.", href: "/lab/differential-drive", related: "/projects/amr-software-stack", project: "AMR" },
  { label: "Repository test", title: "CPU interpreter regression", detail: "Reproduce the four local CTest suites reported by WUWACP; differential tests remain pending.", href: "/blog/engineering-rv64-testing", related: "/projects/wuwacp", project: "WUWACP" },
  { label: "Repository test", title: "Copy-on-write fork", detail: "Read the regression procedure and compare shared page mappings with eager copying.", href: "https://github.com/johnson931128/WUWAOS/blob/main/docs/SPEC-35-copy-on-write.md", related: "/projects/wuwaos", project: "WUWAOS" },
  { label: "Runnable example", title: "C function pointers and callbacks", detail: "Trace how typed function pointers select an operation at runtime.", href: "/blog/engineering-function-pointers", related: "/projects/wuwaos", project: "Systems software" },
  { label: "Coursework evidence", title: "ALU, FPU and CPU pipeline design", detail: "SystemVerilog coursework includes arithmetic modules, testbenches, decode, forwarding and hazard control. See repository for actual scope and reports.", href: "https://github.com/johnson931128/VSD", related: "/notes/computer-organization", project: "Computer organization" },
  { label: "Course implementation", title: "Optimistic synchronization", detail: "Explore validate/retry with fine-grained locking and concurrent state updates.", href: "/projects/optimistic-synchronization", related: "/demos/optimistic-synchronization", project: "Demo" },
] as const;
export default function EngineeringLab() {
  return <>
    <p className={styles.sectionIntro}>Focused experiments and reproducible checks. Interactive models are educational illustrations, separate from project implementations.</p>
    <div className={styles.expertise}>{labs.map(lab => <article key={lab.title} data-tone={lab.label === "Interactive model" ? "orange" : lab.label === "Repository test" ? "blue" : "gold"}>
      <p className={styles.expertiseTools}>{lab.label}</p>
      <h3><Link href={lab.href}>{lab.title} ↗</Link></h3>
      <p>{lab.detail}</p>
      <Link href={lab.related}>Related: {lab.project}</Link>
    </article>)}</div>
  </>;
}

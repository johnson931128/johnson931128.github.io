import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Mail, Play, Presentation } from "lucide-react";
import type { PortfolioLink } from "@/data/portfolio";
import { GlassLayer } from "@/components/liquid-glass/glass-layer";
import styles from "./portfolio.module.css";

const icons = { Email: Mail, GitHub: Github, LinkedIn: Linkedin, CV: FileText, Video: Play, Slides: Presentation };
export default function ResourceLinks({ links, label, primary, glass = false }: {
  links: readonly PortfolioLink[]; label: string; primary?: string; glass?: boolean;
}) {
  if (!links.length) return null;
  return (
    <ul className={styles.links} aria-label={label}>
      {links.map(({ href, label: text }) => {
        const Icon = icons[text as keyof typeof icons] ?? (href.startsWith("https:") ? ArrowUpRight : ArrowRight);
        return <li key={href}><a href={href} data-glass-host={glass && text === primary ? "" : undefined} className={text === primary ? styles.primary : undefined}>
          {glass && text === primary && <GlassLayer material="tinted" pull={false} optics={{ light: 0.65, inner: 0.3, bevel: 0.65, rim: 0.8, reflection: 0.4, caustic: 0, shadow: 0.2, cursorLight: false }} />}
          <Icon size={15} aria-hidden />{text}
        </a></li>;
      })}
    </ul>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import { DATA } from "@/data/resume";
import { portfolioContactLinks, portfolioExperiences, portfolioProjectGroups, portfolioResources, portfolioSections } from "@/data/portfolio";
import Navigation from "@/components/portfolio/home/navigation";
import Section from "@/components/portfolio/home/section";
import ResourceLinks from "@/components/portfolio/home/resource-links";
import ProjectList from "@/components/portfolio/home/project-list";
import ExperienceList from "@/components/portfolio/home/experience-list";
import EngineeringNotes from "@/components/portfolio/home/engineering-notes";
import Expertise from "@/components/portfolio/home/expertise";
import EngineeringLab from "@/components/portfolio/home/engineering-lab";
import PaperReadingList from "@/components/portfolio/paper-reading-list";
import Activity from "@/components/portfolio/home/activity";
import { GlassLayer } from "@/components/liquid-glass/glass-layer";
import styles from "@/components/portfolio/home/portfolio.module.css";

export const metadata: Metadata = {
  title: { absolute: `${DATA.name} (${DATA.nameZh}) | Software & Systems Engineering` },
  description: DATA.description,
  alternates: { canonical: "/" },
  openGraph: { title: `${DATA.name} · Engineering Portfolio`, description: DATA.description, url: "/" },
};

export default function Page() {
  const { cv, portrait } = portfolioResources;
  return (
    <div data-portfolio className={styles.portfolio}>
      <a href="#main-content" className={styles.skipLink}>Skip to content</a>
      <Navigation name={DATA.name} sections={portfolioSections} cv={cv} />
      <main id="about" className={styles.main} tabIndex={-1}>
        <section className={styles.about} aria-labelledby="about-heading">
          {portrait && <Image className={styles.portrait} src={portrait.src} alt={portrait.alt} width={120} height={150} />}
          <div className={styles.identity}>
            <h1 id="about-heading">{DATA.name} <span lang="zh-Hant">{DATA.nameZh}</span></h1>
            <p className={styles.tagline}>Systems Software · Embedded Systems · Robotics</p>
          </div>
          <div className={styles.biography}>
            <p>Engineering Science senior at National Cheng Kung University, with hands-on experience in systems software, embedded robotics, and industrial communication.</p>
            <p>Incoming graduate student in Computer Science and Applications at NCKU. Interested in software and systems engineering internships.</p>
          </div>
          <ul className={`${styles.links} ${styles.introActions}`} aria-label="Portfolio and résumé">
            <li><a href="#work" data-glass-host="" className={styles.primary}><GlassLayer material="tinted" pull={false} optics={{ light: 0.7, inner: 0.3, bevel: 0.7, caustic: 0, shadow: 0.2, cursorLight: false }} />View Projects <ArrowRight size={15} aria-hidden /></a></li>
            {cv && <li><a href={cv.href} download><Download size={15} aria-hidden />Download CV</a></li>}
          </ul>
          <div className={styles.sidebarInformation}>
            <div className={styles.sidebarGroup}>
              <h2>At a glance</h2>
              <ul className={styles.sidebarFacts}>
                <li><GraduationCap aria-hidden /><div><strong>NCKU · Engineering Science</strong><span>B.Eng. senior · expected Jun 2027</span></div></li>
                <li><GraduationCap aria-hidden /><div><strong>NCKU · Incoming graduate student</strong><span>Computer Science &amp; Applications</span></div></li>
                <li><span className={styles.sidebarEmployerMark} aria-hidden><Image src="/brands/delta-electronics.png" alt="" fill sizes="24px" className="object-contain" /></span><div><strong>Delta Electronics</strong><span>Software Engineering Intern</span></div></li>
                <li><MapPin aria-hidden /><div><strong>{DATA.location}</strong></div></li>
              </ul>
            </div>
            <nav className={styles.sidebarGroup} aria-label="Featured engineering projects">
              <h2>Selected work</h2>
              <ul className={styles.sidebarIndex}>
                {portfolioProjectGroups.flatMap(group => group.projects).filter(project => project.highlight || project.id === "wuwacp").map(project => (
                  <li key={project.id}><a href={`#project-${project.id}`}><span><strong>{project.title}</strong><small>{project.subtitle}</small></span><ArrowRight size={15} aria-hidden /></a></li>
                ))}
              </ul>
            </nav>
            <div className={styles.sidebarGroup}>
              <h2>Study &amp; research interests</h2>
              <p className={styles.sidebarFocus}>Operating systems, RISC-V architecture, distributed systems, and embedded software.</p>
              <div className={styles.sidebarStudyLinks}>
                <a href="#learning-notes">Engineering Notes <ArrowRight size={14} aria-hidden /></a>
                <a href="#paper-reading">Paper Reading <ArrowRight size={14} aria-hidden /></a>
                <a href="#lab">Engineering Lab <ArrowRight size={14} aria-hidden /></a>
              </div>
            </div>
            <div className={styles.sidebarGroup}>
              <h2>Connect</h2>
              <ResourceLinks links={portfolioContactLinks} label="Contact and profiles" />
            </div>
          </div>
        </section>
        <div id="main-content" tabIndex={-1} className={styles.content}>
          <Section id="expertise" title="Technical Expertise"><Expertise /></Section>
          <Section id="experience" title="Experience"><ExperienceList experiences={portfolioExperiences} /></Section>
          <Section id="work" title="Selected Projects" aside={<a href={DATA.contact.social.GitHub.url}>More on GitHub <ArrowUpRight aria-hidden /></a>}>
            <ProjectList groups={portfolioProjectGroups} />
          </Section>
          <Section id="lab" title="Engineering Lab"><EngineeringLab /></Section>
          <Section id="learning-notes" title="Engineering Notes" aside={<Link href="/blog" prefetch={false}>All articles <ArrowRight aria-hidden /></Link>}>
            <EngineeringNotes />
          </Section>
          <Section id="paper-reading" title="Paper Reading" aside={<Link href="/papers" prefetch={false}>All papers <ArrowRight aria-hidden /></Link>}>
            <PaperReadingList />
          </Section>
          <Section id="activity" title="Activity"><Activity /></Section>
          <Section id="contact" title="Contact">
            <div className={styles.contact}>
              <p>Open to conversations about software engineering internships, systems research, and engineering projects.</p>
              <a className={styles.email} href={`mailto:${DATA.contact.email}`}><Mail aria-hidden />{DATA.contact.email}</a>
              <ResourceLinks links={portfolioContactLinks.filter((link) => link.label !== "Email")} label="Social profiles" />
            </div>
          </Section>
        </div>
      </main>
      <footer className={styles.footer}>
        <span>{DATA.name} <span lang="zh-Hant">· {DATA.nameZh}</span></span>
        <a href="#about">Back to top <ArrowUp size={15} aria-hidden /></a>
      </footer>
    </div>
  );
}

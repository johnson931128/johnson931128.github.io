import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { Project, ProjectGroup } from "@/data/portfolio";
import ResourceLinks from "./resource-links";
import ProjectVideo from "./project-video";
import ProjectHoverCard from "./project-hover-card";
import GlassEffect from "./glass-effect";
import styles from "./portfolio.module.css";

function ProjectPreview({ project }: { project: Project }) {
  if (project.image) return <Image src={project.image.src} alt={project.image.alt} width={720} height={450} sizes="(max-width: 640px) 100vw, (max-width: 1160px) 48vw, 530px" className={styles.projectImage} />;
  if (project.id === "mdsbu-project") return (
    <div className={styles.deltaCover}>
      <div className={styles.deltaLogoPlate}>
        <Image src="/brands/delta-electronics.png" alt="Delta Electronics" fill sizes="(max-width: 649px) 160px, 192px" className={styles.deltaCoverLogo} />
      </div>
    </div>
  );
  // Identify projects without inventing a screenshot or downloading a video.
  return <div className={styles.projectCover} aria-hidden="true"><strong>{project.title}</strong><span>{project.subtitle}</span></div>;
}

function ProjectCard({ project, category }: { project: Project; category?: string }) {
  const primaryLink = project.caseStudyHref ?? project.links[0]?.href;
  const links = [...(project.caseStudyHref ? [{ label: "Case study", href: project.caseStudyHref }] : []), ...project.links, ...(project.video ? [{ label: "Video", href: project.video }] : [])];
  return <ProjectHoverCard id={`project-${project.id}`}>
    {project.video && project.image ? (
      <div className={styles.preview}><ProjectVideo title={project.title} src={project.video} poster={project.image} /></div>
    ) : primaryLink ? (
      <a className={styles.preview} href={primaryLink} aria-label={`Explore ${project.title}`}><ProjectPreview project={project} /></a>
    ) : <div className={styles.preview}><ProjectPreview project={project} /></div>}
    <div className={styles.projectCopy}>
      {category && <p className={styles.projectCategory}>{category}</p>}
      <h4>{project.title}</h4>
      <p className={styles.projectSubtitle}>{project.subtitle}</p>
      {project.highlight && (
        <>
          <p className={styles.projectOutcome}>{project.highlight.outcome}</p>
          <p className={styles.projectEvidence}>{project.highlight.evidence}</p>
        </>
      )}
      <ResourceLinks links={links} label={`${project.title} resources`} primary={project.caseStudyHref ? "Case study" : links[0]?.label} />
      <details className={styles.projectDetails} name={category ? "featured-project-details" : undefined}>
        <summary data-glass-host="" data-portfolio-glass="" aria-label={`Details for ${project.title}`}><GlassEffect />Details <ChevronDown size={16} aria-hidden /></summary>
        <div className={styles.disclosureClip}>
          <div className={styles.projectDetailsContent}>
            <p>{project.description}</p>
            <ul className={styles.technologies} aria-label="Technologies">
              {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </div>
        </div>
      </details>
    </div>
  </ProjectHoverCard>;
}

export default function ProjectList({ groups }: { groups: readonly ProjectGroup[] }) {
  const highlights = groups.flatMap(({ id, label, projects }) =>
    projects.filter((project) => project.highlight).map((project) => ({ id, label, project })));
  const remaining = groups.map((group) => ({
    ...group,
    projects: group.projects.filter((project) => !project.highlight),
  })).filter(({ projects }) => projects.length > 0);

  return (
    <div className={styles.projectGroups}>
      {highlights.length > 0 && (
        <section aria-labelledby="project-highlights-heading">
          <h3 id="project-highlights-heading" className={styles.projectGroupHeading}>Project Highlights</h3>
          <div className={styles.featuredProjects}>
            {highlights.map(({ id, label, project }) => (
              <div key={project.id} id={remaining.some((group) => group.id === id) ? undefined : `projects-${id}`}>
                <ProjectCard project={project} category={label} />
              </div>
            ))}
          </div>
        </section>
      )}
      {remaining.map(({ id, label, projects }) => (
        <section key={id} id={`projects-${id}`} aria-labelledby={`projects-${id}-heading`}>
          <h3 className={styles.projectGroupHeading} id={`projects-${id}-heading`}>{label}</h3>
          <div className={styles.projectList}>
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

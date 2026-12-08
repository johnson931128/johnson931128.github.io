import Image from "next/image";
import type { Experience } from "@/data/portfolio";
import ResourceLinks from "./resource-links";
import styles from "./portfolio.module.css";

function ExperienceTimeline({ experiences }: { experiences: readonly Experience[] }) {
  return (
    <ol className={styles.experienceList} role="list">
      {experiences.map((experience) => (
        <li key={experience.id} className={styles.experienceItem}>
          <article className={styles.experienceRow}>
            <div className={styles.organizationLogo}>
              {experience.logo && <Image src={experience.logo} alt="" width={112} height={72} />}
            </div>
            <div className={styles.experienceCopy}>
              <h4>{experience.organization}</h4>
              {experience.period && (
                <p className={styles.period}>
                  {experience.period.start}{experience.period.end && ` – ${experience.period.end}`}
                </p>
              )}
              <p className={styles.role}>{experience.role}{experience.location && ` · ${experience.location}`}</p>
              <p>{experience.description}</p>
              <ResourceLinks links={experience.links} label={`${experience.organization} resources`} />
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

export default function ExperienceList({ experiences }: { experiences: readonly Experience[] }) {
  const work = experiences.filter(({ kind }) => kind === "work");
  const education = experiences.filter(({ kind }) => kind === "education");

  return (
    <div className={styles.experienceGroups}>
      {work.length > 0 && (
        <section className={styles.industryExperience} aria-labelledby="industry-experience-heading">
          <h3 id="industry-experience-heading" className={styles.projectGroupHeading}>Industry Experience</h3>
          <ExperienceTimeline experiences={work} />
        </section>
      )}
      {education.length > 0 && (
        <section className={styles.educationExperience} aria-labelledby="education-heading">
          <h3 id="education-heading" className={styles.projectGroupHeading}>Education</h3>
          <ExperienceTimeline experiences={education} />
        </section>
      )}
    </div>
  );
}

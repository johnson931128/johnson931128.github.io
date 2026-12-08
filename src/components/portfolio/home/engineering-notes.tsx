import { allPosts } from "content-collections";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubjectDisclosure from "./subject-disclosure";
import { LEARNING_NOTE_SUBJECTS, sortLearningNotes, type LearningNote } from "@/data/learning-notes";
import styles from "./portfolio.module.css";

const subjectTones = {
  "computer-organization": "blue",
  "ros-2": "orange",
  "operating-systems": "blue",
  "distributed-systems": "gold",
  wuwaos: "blue",
  ethercat: "red",
  amr: "orange",
} as const;

function noteLabel(note: LearningNote) {
  const chapter = /^chapter \d+ — (.+)$/i.exec(note.title);
  if (chapter) {
    const [title, detail] = chapter[1].split(/, | & /, 2);
    return { title, detail: detail && chapter[1].slice(title.length).replace(/^(, | & )/, "") };
  }

  const [title, detail] = note.title.split(" — ", 2);
  return { title, detail: detail ?? (note.group?.toLowerCase() !== title.toLowerCase() ? note.group : null) };
}

export default function EngineeringNotes() {
  const posts = [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 5);
  return <>
    <p className={styles.sectionIntro}>Subject indexes for foundational study, paired with technical articles that connect engineering principles to implementations.</p>
    <div className={styles.noteList}>
      {LEARNING_NOTE_SUBJECTS.map((subject) => (
        <SubjectDisclosure key={subject.slug} title={subject.title} tone={subjectTones[subject.slug]}>
          <p>{subject.description}</p>
          <ol className={styles.chapterList} role="list">
            {sortLearningNotes(subject.notes).map((note, index) => {
              const { title, detail } = noteLabel(note);
              return (
                <li key={note.slug}>
                  <a href={note.url}>
                    <span className={styles.chapterNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <span className={styles.chapterText}>
                      <span className={styles.chapterTitle}>{title}</span>
                      {detail && <span className={styles.chapterDetail}> — {detail}</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
          <Link href={`/notes/${subject.slug}`} prefetch={false}>
            Open subject index · {subject.notes.length} notes <ArrowRight size={15} aria-hidden />
          </Link>
        </SubjectDisclosure>
      ))}
    </div>
    {posts.length > 0 && <div className={styles.articles}>
      <h3>Technical articles</h3>
      <ul>{posts.map((post) => <li key={post._meta.path}>
        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
        <Link href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`} prefetch={false}>{post.title}<span className="block text-xs text-muted-foreground">{post.summary}</span></Link>
      </li>)}</ul>
    </div>}
  </>;
}

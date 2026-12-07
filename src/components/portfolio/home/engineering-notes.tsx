import { allPosts } from "content-collections";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubjectDisclosure from "./subject-disclosure";
import { LEARNING_NOTE_SUBJECTS, sortLearningNotes } from "@/data/learning-notes";
import styles from "./portfolio.module.css";

export default function EngineeringNotes() {
  const posts = [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  return <>
    <p className={styles.sectionIntro}>Working notes on robotics, computer architecture, operating systems, and distributed systems.</p>
    <div className={styles.noteList}>
      {LEARNING_NOTE_SUBJECTS.map((subject) => (
        <SubjectDisclosure key={subject.slug} title={subject.title}>
          <p>{subject.description}</p>
          <ul>{sortLearningNotes(subject.notes).map((note) => (
            <li key={note.slug}><a href={note.url}>{note.title}</a></li>
          ))}</ul>
          <Link href={`/notes/${subject.slug}`} prefetch={false}>
            Open subject index · {subject.notes.length} notes <ArrowRight size={15} aria-hidden />
          </Link>
        </SubjectDisclosure>
      ))}
    </div>
    {posts.length > 0 && <div className={styles.articles}>
      <h3>From the notebook</h3>
      <ul>{posts.map((post) => <li key={post._meta.path}>
        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
        <Link href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`} prefetch={false}>{post.title}</Link>
      </li>)}</ul>
    </div>}
  </>;
}

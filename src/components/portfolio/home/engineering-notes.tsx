import { allPosts } from "content-collections";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { LEARNING_NOTE_SUBJECTS } from "@/data/learning-notes";
import styles from "./portfolio.module.css";

export default function EngineeringNotes() {
  const posts = [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  return <>
    <p className={styles.sectionIntro}>Working notes on robotics, computer architecture, operating systems, and distributed systems.</p>
    <div className={styles.noteList}>
      {LEARNING_NOTE_SUBJECTS.map((subject) => (
        <Link key={subject.slug} href={`/notes/${subject.slug}`} prefetch={false} className={styles.noteRow}>
          <BookOpen className={styles.noteIcon} size={19} aria-hidden />
          <div><h3>{subject.title}</h3><p>{subject.description}</p></div>
          <span>{subject.notes.length} notes <ArrowRight aria-hidden /></span>
        </Link>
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

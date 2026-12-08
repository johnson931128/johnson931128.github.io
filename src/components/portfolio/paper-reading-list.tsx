import Link from "next/link";
import styles from "./home/portfolio.module.css";
import { paperReadings } from "@/data/paper-readings";

export default function PaperReadingList() {
  const categories = [...new Set(paperReadings.map(paper => paper.category))];
  return <div className="space-y-6">
    <p className="text-sm leading-relaxed text-muted-foreground">Research papers and technical reading notes, organized by research area rather than course chapter.</p>
    {categories.map(category => <div key={category} className="space-y-3">
      <h3 className="text-sm font-semibold text-primary">{category}</h3>
      {paperReadings.filter(paper => paper.category === category).map(paper => <article key={paper.id} className={`space-y-3 ${styles.paperCard}`}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground">
          <span className="font-mono">{paper.venue} {paper.year}</span>
          <span>Reading notes available</span>
        </div>
        <h4 className="text-lg font-semibold leading-snug tracking-tight">{paper.title}</h4>
        <p className="text-xs text-muted-foreground">{paper.authors}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{paper.summary}</p>
        <ul aria-label="Key concepts" className="flex flex-wrap gap-1.5">{paper.topics.map(topic => <li key={topic} className="rounded bg-secondary px-2 py-1 text-xs">{topic}</li>)}</ul>
        <div className="flex flex-wrap gap-2 text-sm font-medium">
          <a href={paper.notesHref} className="rounded-md border border-border px-3 py-2 text-primary hover:bg-accent">Reading Notes ↗</a>
          <a href={paper.paperHref} className="rounded-md border border-border px-3 py-2 hover:bg-accent">Original Paper (PDF) ↗</a>
          <Link href={paper.relatedHref} className="rounded-md px-3 py-2 text-muted-foreground hover:bg-accent">Related course notes →</Link>
        </div>
      </article>)}
    </div>)}
  </div>;
}

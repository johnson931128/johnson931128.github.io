import type { Metadata } from "next";
import BackLink from "@/components/ui/back-link";
import PaperReadingList from "@/components/portfolio/paper-reading-list";
import { paperReadings } from "@/data/paper-readings";

export const metadata: Metadata = {
  title: "Paper Reading",
  description: "Research paper reading notes and original papers, organized by research area.",
  alternates: { canonical: "/papers" },
};

export default function PapersPage() {
  return <main className="mx-auto max-w-3xl space-y-8">
    <BackLink href="/#paper-reading">Portfolio</BackLink>
    <header className="space-y-3">
      <p className="text-sm font-semibold text-primary">Research reading archive</p>
      <h1 className="text-4xl font-semibold tracking-tight">Paper Reading</h1>
      <p className="text-sm text-muted-foreground">{paperReadings.length} {paperReadings.length === 1 ? "paper" : "papers"} with reading notes</p>
    </header>
    <PaperReadingList />
  </main>;
}

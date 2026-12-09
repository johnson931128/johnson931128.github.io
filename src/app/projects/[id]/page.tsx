import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/ui/back-link";
import { caseStudies, getCaseStudy } from "@/data/case-studies";

export function generateStaticParams() { return caseStudies.map(({ id }) => ({ id })); }
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).id);
  return study ? { title: study.title, description: study.problem, alternates: { canonical: "/projects/" + study.id } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const study = getCaseStudy((await params).id);
  if (!study) notFound();
  return <main className="mx-auto max-w-3xl space-y-10">
    <nav aria-label="Breadcrumb"><BackLink href="/#work">Selected Projects</BackLink></nav>
    <header className="space-y-4">
      <p className="text-sm font-semibold text-primary">Engineering case study / {study.role}</p>
      {study.id === "mdsbu-project" && (
        <div className="inline-flex items-center gap-3 rounded-lg border border-border bg-white px-3 py-2">
          <div className="relative h-12 w-24 shrink-0">
            <Image src="/brands/delta-electronics.png" alt="Delta Electronics" fill sizes="96px" className="object-contain" />
          </div>
          <span className="text-sm font-semibold text-[#234d86]">Delta Electronics</span>
        </div>
      )}
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{study.title}</h1>
      <p className="text-xl text-muted-foreground">{study.subtitle}</p>
      <p className="text-sm font-medium">{study.status}</p>
      <ul className="flex flex-wrap gap-2" aria-label="Technologies">{study.technologies.map(t => <li key={t} className="rounded-md bg-secondary px-2 py-1 text-sm">{t}</li>)}</ul>
      <div className="flex flex-wrap gap-3">{study.links.map(link => <a key={link.href} href={link.href} className="rounded-md border border-border px-3 py-2 text-sm font-medium text-primary hover:bg-accent">{link.label} ↗</a>)}</div>
    </header>
    {study.image && <Image src={study.image} alt={study.title + " project screenshot"} width={960} height={540} className="h-auto w-full rounded-md border border-border object-contain" />}
    <section className="space-y-3 border-t border-border pt-6"><h2 className="text-2xl font-semibold">Problem & context</h2><p className="leading-relaxed text-muted-foreground">{study.problem}</p></section>
    <section className="space-y-4 border-t border-border pt-6"><h2 className="text-2xl font-semibold">Architecture at a glance</h2><p className="text-sm text-muted-foreground">Simplified conceptual flow; not a complete implementation diagram.</p>
      <ol className="grid gap-2" aria-label="System flow">{study.flow.map((step, index) => <li key={step} className="flex items-center gap-3 rounded-md border border-border bg-card p-3"><span className="font-mono text-xs text-primary">{String(index+1).padStart(2,"0")}</span><span>{step}</span></li>)}</ol>
    </section>
    <section className="space-y-4 border-t border-border pt-6"><h2 className="text-2xl font-semibold">Engineering decisions</h2>{study.decisions.map(d => <article key={d.title} className="space-y-1"><h3 className="font-semibold">{d.title}</h3><p className="leading-relaxed text-muted-foreground">{d.detail}</p></article>)}</section>
    <section className="space-y-3 border-t border-border pt-6"><h2 className="text-2xl font-semibold">Evidence & validation</h2><ul className="list-disc space-y-2 pl-5 text-muted-foreground">{study.evidence.map(e => <li key={e}>{e}</li>)}</ul><p className="text-xs text-muted-foreground">Evidence is drawn from the linked project records, not a new test run.</p></section>
    <section className="space-y-3 border-t border-border pt-6"><h2 className="text-2xl font-semibold">Known limitations</h2><ul className="list-disc space-y-2 pl-5 text-muted-foreground">{study.limits.map(e => <li key={e}>{e}</li>)}</ul></section>
    <section className="space-y-3 border-t border-border pt-6"><h2 className="text-xl font-semibold">Explore other projects</h2><div className="grid gap-2 sm:grid-cols-2">{caseStudies.filter(s=>s.id!==study.id).map(s=><Link key={s.id} href={"/projects/"+s.id} className="rounded-md border border-border p-3 text-sm font-medium hover:bg-accent">{s.title} →</Link>)}</div></section>
  </main>;
}

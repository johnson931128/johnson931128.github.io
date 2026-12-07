import BackLink from "@/components/ui/back-link";

type Demo = { id: string; title: string; src: string; aspectRatio?: string };
type Props = { title: string; category: string; back: { href: string; label: string }; demos: readonly Demo[] };

export default function VideoGallery({ title, category, back, demos }: Props) {
  return (
    <main className="mx-auto max-w-4xl">
      <BackLink href={back.href}>{back.label}</BackLink>
      <header className="my-8 border-b border-border pb-7">
        <p className="text-sm font-medium text-primary">{category}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      </header>
      <div className="grid gap-10">{demos.map((demo) => (
        <section key={demo.id} aria-labelledby={demo.id}>
          <h2 id={demo.id} className="mb-3 text-xl font-semibold tracking-tight">{demo.title}</h2>
          <video controls playsInline preload="none" style={{ aspectRatio: demo.aspectRatio ?? "16 / 9" }}
            className="w-full rounded-xl bg-black object-contain" aria-label={`${title}: ${demo.title}`}>
            <source src={demo.src} type="video/mp4" />
            <a href={demo.src}>Open video</a>
          </video>
        </section>
      ))}</div>
    </main>
  );
}

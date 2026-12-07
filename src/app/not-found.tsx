import BackLink from "@/components/ui/back-link";

export default function NotFound() {
  return <main className="mx-auto max-w-xl py-20">
    <p className="font-mono text-sm text-primary">404</p>
    <h1 className="mt-2 text-4xl font-semibold tracking-tight">Page not found</h1>
    <p className="my-4 text-muted-foreground">This page may have moved or the link may be out of date.</p>
    <BackLink href="/">Back to portfolio</BackLink>
  </main>;
}

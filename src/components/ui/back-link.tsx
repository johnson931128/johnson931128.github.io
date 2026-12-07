import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export default function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md px-2 text-sm font-medium text-primary transition-colors hover:bg-accent active:bg-secondary">
    <ArrowLeft size={16} aria-hidden />{children}
  </Link>;
}

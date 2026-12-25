import Link from "next/link";
import { site } from "@/content";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 py-6 text-sm">
      <Link href="/" className="font-medium">{site.name}</Link>
      <nav aria-label="Main" className="flex gap-4 text-muted">
        <Link href="/#about">About</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

import Link from "next/link";
import { cn } from "@/lib/utils";

const timeline = [
  {
    year: "2023",
    title: "[Your first project]",
    note: "[What you were learning]",
    highlight: false,
  },
  {
    year: "2024",
    title: "Phishing detection with machine learning",
    note: "Final-year project · Random Forest vs Decision Tree",
    highlight: true,
  },
  {
    year: "2025",
    title: "[A project from 2025]",
    note: "[What changed]",
    highlight: false,
  },
  {
    year: "2026",
    title: "Kamoky, Liberty., The Crib",
    note: "A team role plus my own Next.js products",
    highlight: true,
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="container pt-28 pb-12 md:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: intro */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2.5 text-sm text-foreground/70">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Full-stack developer · Lagos, Nigeria
            </div>

            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[56px]">
              I build web products that feel simple to use.
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-foreground/70">
              Three years of frontend-focused, full-stack work across React,
              Next.js and TypeScript. Now looking for roles where AI and
              software engineering overlap.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex h-12 items-center rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:brightness-110"
              >
                View projects
              </Link>
              <Link
                href="/blog"
                className="inline-flex h-12 items-center rounded-xl border border-border px-6 font-medium hover:bg-card"
              >
                Read the blog
              </Link>
            </div>

            <p className="text-sm text-foreground/50">
              React · Next.js · TypeScript · Tailwind · Node.js · Supabase
            </p>
          </div>

          {/* Right: "How I've grown" card */}
          <div className="rounded-[20px] border border-border bg-card p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-bold">How I&apos;ve grown</h2>

            <ol className="ml-1.5 flex flex-col gap-6 border-l-2 border-border pl-6">
              {timeline.map((item) => (
                <li key={item.year} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[33px] top-1 h-3 w-3 rounded-full border-2",
                      item.highlight
                        ? "border-primary bg-primary"
                        : "border-border bg-card"
                    )}
                  />
                  <div
                    className={cn(
                      "text-[13px] font-semibold",
                      item.highlight ? "text-primary" : "text-foreground/50"
                    )}
                  >
                    {item.year}
                  </div>
                  <div
                    className={cn(
                      "text-base",
                      item.highlight ? "font-medium" : "text-foreground/70"
                    )}
                  >
                    {item.title}
                  </div>
                  <div className="text-[13px] text-foreground/60">
                    {item.note}
                  </div>
                </li>
              ))}
            </ol>

            <Link
              href="/experience"
              className="mt-6 inline-block text-sm font-medium text-primary"
            >
              See the full timeline →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
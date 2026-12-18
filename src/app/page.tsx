import Link from "next/link";
import { cn } from "@/lib/utils";

const timeline = [
  {
    stage: "Static pages",
    title: "[Your first static site]",
    note: "[What you were learning]",
    reached: true,
  },
  {
    stage: "Frontend",
    title: "Coinlyy finance tracker",
    note: "A Flutter app for SMEs · Sep 2025 – Mar 2026",
    reached: true,
  },
  {
    stage: "Full stack",
    title: "Bookstore app, then Kamoky",
    note: "Express, Prisma and PostgreSQL, then a FullStack Engineer role",
    reached: true,
  },
  {
    stage: "AI integration",
    title: "[Your first AI-powered project]",
    note: "Where I'm heading next",
    reached: false,
  },
]; 

const projects = [
  {
    year: "2026",
    name: "Liberty.",
    description:
      "A legal-literacy web app that explains Nigerian law in plain language.",
    tags: ["Next.js"],
  },
  {
    year: "2026 · Apr–Nov",
    name: "Kamoky",
    description:
      "A discovery platform connecting diaspora communities with local ethnic businesses and cultural experiences.",
    tags: ["Frontend", "Team project"],
  },
  {
    year: "2026",
    name: "The Crib",
    description:
      "A household management PWA with a fairness-weighted chore rotation.",
    tags: ["PWA"],
  },
];

type Post = {
  slug: string;
  title: string;
  category: string;
};

// No posts yet. When you publish one, it goes in here (later, MDX will fill this for us).
const posts: Post[] = [];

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
                <li key={item.stage} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[33px] top-1 h-3 w-3 rounded-full border-2",
                      item.reached
                        ? "border-primary bg-primary"
                        : "border-border bg-card"
                    )}
                  />
                  <div
                    className={cn(
                      "text-[13px] font-semibold",
                      item.reached ? "text-primary" : "text-foreground/50"
                    )}
                  >
                    {item.stage}
                  </div>
                  <div
                    className={cn(
                      "text-base",
                      item.reached ? "font-medium" : "text-foreground/70"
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

      {/* Selected work */}
      <section className="container py-14">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-2xl font-bold sm:text-[32px]">Selected work</h2>
          <Link
            href="/projects"
            className="py-3 text-[15px] text-foreground/70 hover:text-foreground"
          >
            All projects →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.name}
              href="/projects"
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30 sm:p-7"
            >
              <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
                {project.year}
              </div>
              <div className="text-2xl font-bold">{project.name}</div>
              <p className="text-[15px] leading-relaxed text-foreground/70">
                {project.description}
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-foreground/10 px-2.5 py-1 text-xs text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* From the blog: only shows when there is at least one post */}
      {posts.length > 0 && (
        <section className="container py-14">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-bold sm:text-[32px]">From the blog</h2>
            <Link
              href="/blog"
              className="py-3 text-[15px] text-foreground/70 hover:text-foreground"
            >
              All posts →
            </Link>
          </div>

          <div className="flex flex-col">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-5 last:border-b hover:text-primary"
              >
                <span className="text-lg font-medium sm:text-xl">
                  {post.title}
                </span>
                <span className="rounded-full bg-foreground/10 px-2.5 py-1 text-xs">
                  {post.category}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
            {/* Closing call to action */}
      <section className="container pt-14 pb-10">
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Let&apos;s build something.
            </h2>
            <p className="text-foreground/70">
              Open to roles where AI and software engineering overlap.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex h-12 items-center self-start rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:brightness-110 md:self-center"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
import Link from "next/link";
import { Download } from "lucide-react";

type Entry = {
  year: string;
  type: string;
  title: string;
  summary?: string;
  bullets?: string[];
  tags?: string[];
  grew?: string;
  link?: { href: string; label: string };
};

const entries: Entry[] = [
  {
    year: "2026",
    type: "Work · Apr–Nov",
    title: "FullStack Engineer, Kamoky",
    summary:
      "A two-sided discovery platform connecting diaspora communities with local ethnic businesses and cultural experiences.",
    bullets: [
      "Built key pages of the Kamoky website redesign in Next.js, TypeScript and Tailwind CSS from Figma designs, including the homepage, business profile pages, and business registration and login pages.",
      "Integrated the business listing search API with location autocomplete, enabling users to find businesses by keyword and city.",
      "Integrated Sanity CMS so the team could publish news stories and business spotlight videos without code changes.",
      "Developed server-side API routes, including a newsletter sign-up that stores subscribers in Google Sheets.",
      "Built reusable, responsive and accessible UI components with Framer Motion animations, and improved performance, accessibility and SEO using Lighthouse audits.",
      "Collaborated through a branch-per-ticket Git workflow with pull request reviews and Vercel deployments.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Framer Motion"],
    grew: "[one line]",
  },
  {
    year: "2025–26",
    type: "Independent · Oct 2025–Apr 2026",
    title: "Full-stack and e-commerce projects",
    summary:
      "Products I built on my own: an e-commerce site with Stripe payments, a static-to-Next.js migration, a bookstore app, a banking demo and a law firm website.",
    tags: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "JWT", "Stripe"],
    grew: "[one line]",
    link: { href: "/projects", label: "See the projects →" },
  },
  {
    year: "2025",
    type: "Work · Sep 2025–Mar 2026",
    title: "Frontend Application Developer, Coinlyy",
    bullets: [
      "Designed and developed a Flutter-based finance tracker application for small and medium enterprises (SMEs), improving financial tracking and visibility for users.",
      "Improved UI components and usability, enhancing application responsiveness and improving onboarding efficiency.",
      "Collaborated with backend developers to integrate APIs, ensuring efficient data flow and seamless onboarding.",
    ],
    tags: ["Flutter"],
    grew: "[one line]",
  },
  {
    year: "2025",
    type: "NYSC intern · Jan 2025–Jan 2026",
    title: "IT Support Technician, Defence Intelligence Agency",
    bullets: [
      "Managed and operated technical AV equipment for agency training sessions and lectures.",
      "Diagnosed and resolved hardware and software issues across multiple systems, reducing downtime and improving operational efficiency.",
      "Performed system updates and maintenance to ensure optimal performance of agency workstations.",
    ],
    grew: "[one line]",
  },
  {
    year: "2024",
    type: "Education · 2020–2024",
    title: "B.Sc. Computer Science, Redeemer's University",
    summary:
      "Graduated with Second Class Upper Division. Final-year project: a comparative analysis of phishing detection using two models, Random Forest and Decision Tree. Random Forest ranked highest.",
    tags: ["Random Forest", "Decision Tree"],
    grew: "[one line]",
  },
  {
    year: "2023",
    type: "Work · Apr–Oct",
    title: "Security Operations Center (SOC) Analyst, Eko Electricity Distribution Company",
    bullets: [
      "Monitored company network infrastructure using Securonix SIEM platform, identifying and escalating anomalies.",
      "Conducted port activity scans using Nmap to assess network exposure and security posture.",
      "Supported ISO certification audit preparation by organizing and validating compliance documentation.",
      "Delivered security awareness training sessions and onboarded new employees on cybersecurity best practices.",
      "Executed phishing simulation exercises to assess and improve staff security awareness.",
    ],
    tags: ["Securonix SIEM", "Nmap", "ISO audit prep"],
    grew: "[one line]",
  },
];

export default function ExperiencePage() {
  return (
    <main className="container pt-28 pb-20 md:pt-32">
      {/* Heading */}
      <div className="mb-12 flex max-w-3xl flex-col gap-4">
        <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
          Experience
        </div>
        <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl">
          My path so far, year by year.
        </h1>
        <p className="text-lg text-foreground/70">
          The roles, studies and projects that shaped how I build.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-14">
        {/* Timeline */}
        <ol className="ml-1.5 flex flex-col gap-10 border-l-2 border-border pl-6">
          {entries.map((entry) => (
            <li key={entry.title} className="relative">
              <span className="absolute -left-[33px] top-2 h-3 w-3 rounded-full bg-primary" />

              <div className="mb-3 flex flex-wrap items-baseline gap-3">
                <span className="text-lg font-bold text-primary">
                  {entry.year}
                </span>
                <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground/50">
                  {entry.type}
                </span>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 sm:p-7">
                <h2 className="text-xl font-bold sm:text-[22px]">
                  {entry.title}
                </h2>

                {entry.summary && (
                  <p className="leading-relaxed text-foreground/70">
                    {entry.summary}
                  </p>
                )}

                {entry.bullets && (
                  <ul className="ml-5 list-disc space-y-2 leading-relaxed text-foreground/70 marker:text-foreground/40">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {entry.tags && (
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-foreground/10 px-2.5 py-1 text-xs text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {entry.grew && (
                  <p className="text-sm text-foreground/60">
                    How I grew: {entry.grew}
                  </p>
                )}

                {entry.link && (
                  <Link
                    href={entry.link.href}
                    className="text-sm font-medium text-primary"
                  >
                    {entry.link.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Side card */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 sm:p-7">
            <div className="text-[22px] font-bold">My CV</div>
            <p className="text-foreground/70">
              The full details of my roles, education and skills, as a PDF.
            </p>
            <a
              href="/Goodness-Ajayi-CV.pdf"
              download
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-foreground hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
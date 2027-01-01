import { ContactForm } from "@/components/ContactForm";

const skillGroups = [
  {
    title: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Flutter"],
  },
  {
    title: "Backend",
    items: ["Node.js", "NestJS", "Flask", "Prisma", "Next.js API routes"],
  },
  {
    title: "Data and tools",
    items: ["Supabase", "Sanity", "Git and GitHub", "Vercel"],
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Intro */}
      <section className="container pt-28 pb-12 md:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="flex flex-col gap-5">
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              About
            </div>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              Hi, I&apos;m Goodness.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/70">
              I'm a full-stack developer based in Lagos, Nigeria, with three years of experience building web and mobile products across personal, freelance and team settings. 
              My strongest work is on the frontend, in React, Next.js, TypeScript and Tailwind CSS. I'm also comfortable on the backend with Node.js, NestJS, Prisma and Supabase.
             </p>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/70">
               Most recently I was a FullStack Engineer at Kamoky, a platform connecting diaspora communities with local ethnic businesses. I turned Figma designs into production pages in Next.js, integrated a business search API with location autocomplete, connected Sanity CMS so the team could publish content without code changes, and built server-side API routes. I also improved performance, accessibility and SEO through Lighthouse audits. Before that I built Coinlyy, a Flutter finance app for small businesses, and delivered client sites including a law-firm website with a CMS-managed news section.
              I studied Computer Science at Redeemer's University and graduated in 2024 with a Second Class Upper
            </p>
          </div>

          {/* Photo placeholder */}
          <div className="flex aspect-square w-full max-w-sm items-center justify-center rounded-[20px] border border-border bg-card text-foreground/50">
            Your photo
          </div>
        </div>
      </section>

      {/* What I work with */}
      <section className="container py-12">
        <h2 className="mb-7 text-2xl font-bold sm:text-[32px]">
          What I work with
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 sm:p-7"
            >
              <div className="text-[22px] font-bold">{group.title}</div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-foreground/10 px-2.5 py-1 text-xs text-foreground/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="container py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:p-7">
          <div className="flex flex-col gap-1">
            <div className="text-[22px] font-bold">B.Sc. Computer Science</div>
            <div className="text-foreground/70">
              Redeemer&apos;s University · Graduated 2024
            </div>
          </div>
          <span className="rounded-full bg-foreground/10 px-2.5 py-1 text-xs text-foreground/80">
            Second Class Upper
          </span>
        </div>
      </section>

      {/* Contact section goes here in the next step */}
            {/* Contact */}
      <section id="contact" className="container scroll-mt-24 pt-12 pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-4">
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Contact
            </div>
            <h2 className="text-3xl font-bold sm:text-4xl">Get in touch</h2>
            <p className="max-w-md text-foreground/70">
              Have a role, a project or a question? Send me a message and
              I&apos;ll get back to you.
            </p>

            <div className="mt-4 flex flex-col">
              <div className="flex gap-4 border-t border-border py-4">
                <span className="w-24 shrink-0 text-foreground/50">Email</span>
                <a
                  href="mailto:keninoir03@gmail.com"
                  className="break-all hover:text-primary"
                >
                  keninoir03@gmail.com
                </a>
              </div>
              <div className="flex gap-4 border-t border-border py-4">
                <span className="w-24 shrink-0 text-foreground/50">
                  Based in
                </span>
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex gap-4 border-y border-border py-4">
                <span className="w-24 shrink-0 text-foreground/50">
                  Elsewhere
                </span>
                <span className="flex gap-5">
                  <a
                    href="https://github.com/keninoir"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/goodness-ajayi-a6a0b1382"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    LinkedIn
                  </a>
                </span>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
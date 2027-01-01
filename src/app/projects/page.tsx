import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Project = {
  name: string;
  year: string;
  kind: string;
  description: string;
  highlights?: string[];
  tags: string[];
  role: string;
  learned: string;
  links: { label: string; href: string }[];
  image?: string;
};

// Shown top to bottom in this order
const projects: Project[] = [
  {
    name: "Liberty.",
    year: "2026",
    kind: "Web app · In progress",
    description:
      "A legal-literacy web app that explains Nigerian law in plain language, starting with federal legislation.",
    highlights: [
      "Law text taken from the official gazette scan",
      "Search that works with everyday wording, so people don't need to know legal terms",
      "Plain-language AI explanations of each law",
      "Light and dark mode",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    role: "Built the app, with a lawyer reviewing the legal content",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://liberty-two-rho.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/Liberty" },
    ],
    image: "/Project/liberty.png",
  },
  {
    name: "Kamoky",
    year: "2026",
    kind: "Team project",
    description:
      "A two-sided discovery platform that connects diaspora communities with local ethnic businesses and cultural experiences.",
    highlights: [
      "Built key pages from Figma designs: homepage, business profiles, and business registration and login",
      "Business search with location autocomplete, by keyword and city",
      "Sanity CMS so the team can publish news and business spotlight videos without code changes",
      "Server-side API routes, including a newsletter sign-up that stores subscribers in Google Sheets",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Framer Motion"],
    role: "FullStack Engineer, April to November 2026",
    learned: "[one line]",
    links: [],
    image: "/Project/kamoky.png",
  },
  {
    name: "The Crib",
    year: "2026",
    kind: "PWA",
    description:
      "A household management app that shares chores fairly, using a fairness-weighted chore rotation.",
    highlights: [
      "Fairness-weighted chore rotation engine",
      "Real-time chat",
      "Swap requests with an admin confirmation flow",
      "Away mode and in-app notifications",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase"],
    role: "Built the app",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://the-crib-lake.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/The-Crib" },
    ],
    image: "/Project/the-crib.png",
  },
  {
    name: "Mini Linear",
    year: "2026",
    kind: "Technical assessment",
    description:
      "A Linear-inspired full-stack issue tracker, built as a technical assessment.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    role: "Built the full stack for the assessment",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://mini-linear-ten.vercel.app" },
      { label: "Source code", href: "https://github.com/Keni-noir/Mini-Linear" },
    ],
    image: "/Project/mini-linear.png",
  },
  {
    name: "Ifeanyi Anago & Co. website",
    year: "2026",
    kind: "Client website",
    description:
      "A website for a construction law firm, with a Sanity CMS so the team can publish news, events and articles.",
    highlights: [
      "Responsive across screen sizes",
      "Domain bought and site hosted on Vercel",
      "Company email addresses set up for staff",
      "I manage the website content",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity"],
    role: "Built the site, set up hosting, domain and staff emails, and manage its content",
    learned: "[one line]",
    links: [{ label: "Live site", href: "https://ifeanyianagoandco.com" }],
    image: "/Project/ifeanyianago.png",
  },
  {
    name: "Demo SkyBank",
    year: "2026",
    kind: "Demo project",
    description:
      "A full-stack banking web app built with Next.js and Postgres.",
    highlights: [
      "User sign-up and sign-in with JWT authentication",
      "SQL queries against a Postgres database",
    ],
    tags: ["Next.js", "PostgreSQL", "JWT"],
    role: "Built the full stack",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://demo-banking-six.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/demo-banking" },
    ],
    image: "/Project/Demobank.png",
  },
  {
    name: "Bookstore",
    year: "2026",
    kind: "Full-stack app",
    description:
      "A bookstore web app where users build a reading dashboard. They can add their own books, or discover books through the Open Library API and add them from there.",
    highlights: [
      "Discovery page powered by the Open Library API",
      "Dashboard to add, update and delete books",
      "REST API with Express.js, with JWT sign-up and sign-in",
    ],
    tags: ["React", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Prisma"],
    role: "Built the full stack",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://bookstore-frontend-amber.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/Bookstore-Frontend" },
    ],
    image: "/Project/bookstore.png",
  },
  {
    name: "MuizAmir Ventures",
    year: "2025",
    kind: "Client website",
    description:
      "An e-commerce website for a client. Customers browse the products and place orders, which are sent to the company's WhatsApp, as the client requested.",
    highlights: [
      "Migrated from a static site to Next.js for better performance, scalability and maintainability",
      "Orders go straight to the company's WhatsApp",
      "Responsive styling with Tailwind CSS, deployed on Vercel",
    ],
    tags: ["Next.js", "Tailwind CSS"],
    role: "Migrated and built the site for the client",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://muiz-amir.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/MuizAmir" },
    ],
    image: "/Project/muizamir.png",
  },
  {
    name: "Grace Footwears",
    year: "2025",
    kind: "E-commerce site",
    description:
      "A full e-commerce website for a footwear store, with Stripe payments and product data fetched through an API.",
    highlights: [
      "Stripe payment gateway for secure online transactions",
      "Designed and developed from the ground up",
    ],
    tags: ["Next.js", "Tailwind CSS", "Stripe"],
    role: "Designed and built the site",
    learned: "[one line]",
    links: [
      { label: "Live site", href: "https://e-commerce-website-eta-lovat.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/E-commerce-website-" },
    ],
    image: "/Project/grace-footwears.png",
  },
  {
    name: "Shopping Cart",
    year: "[Year]",
    kind: "Learning project",
    description:
      "A shopping landing page built to learn state management: useState and props drilling first, then Redux Toolkit for global state.",
    tags: ["React", "Tailwind CSS", "Redux Toolkit"],
    role: "Built it",
    learned: "State management with useState, props drilling and Redux Toolkit",
    links: [
      { label: "Live site", href: "https://shopping-cart-knkz.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/ShoppingCart" },
    ],
    image: "/Project/shopping-cart.png",
  },
  {
    name: "Mortgage Calculator",
    year: "[Year]",
    kind: "Learning project",
    description:
      "A mortgage calculator landing page built to practise handling forms in React and doing basic JavaScript calculations.",
    tags: ["React", "Tailwind CSS"],
    role: "Built it",
    learned: "Handling forms in React and basic JavaScript calculations",
    links: [
      { label: "Live site", href: "https://mortgage-calculator-opal-three.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/Mortgage-Calculator" },
    ],
    image: "/Project/mortgage-calculator.png",
  },
  {
    name: "Result Summary",
    year: "[Year]",
    kind: "Learning project",
    description:
      "A responsive results page built to practise flexbox, grid layouts and responsive design in Tailwind CSS.",
    tags: ["React", "Tailwind CSS"],
    role: "Built it",
    learned: "Flexbox, grid layouts and responsive design in Tailwind CSS",
    links: [
      { label: "Live site", href: "https://result-summary-psi-orpin.vercel.app/" },
      { label: "Source code", href: "https://github.com/Keni-noir/ResultSummary" },
    ],
    image: "/Project/result-summary.png",
  },
  {
    name: "API Countries",
    year: "[Year]",
    kind: "Learning project",
    description:
      "A responsive web app built to learn how to fetch data from a REST API and use it in a project.",
    tags: ["React", "Tailwind CSS"],
    role: "Built it",
    learned: "Fetching data from a REST API and using it in a project",
    links: [
      { label: "Source code", href: "https://github.com/Keni-noir/ApiCountries" },
    ],
    image: "/Project/api-countries.png",
  },
];

export default function ProjectsPage() {
  return (
    <main className="container pt-28 pb-20 md:pt-32">
      {/* Heading */}
      <div className="mb-14 flex max-w-3xl flex-col gap-4">
        <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
          Projects
        </div>
        <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl">
          Things I&apos;ve built, and why.
        </h1>
        <p className="text-lg text-foreground/70">
          What each project is, what I did on it, and what it taught me. For
          the year-by-year story, see{" "}
          <Link href="/experience" className="text-primary hover:underline">
            Experience
          </Link>
          .
        </p>
      </div>

      {/* Projects, alternating left and right */}
      <div className="flex flex-col gap-16 md:gap-24">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
          >
            {/* Screenshot */}
            <div
              className={cn(
                "relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border bg-card",
                index % 2 === 1 && "lg:order-last"
              )}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-foreground/50">
                  {project.name} screenshot
                </div>
              )}
            </div>

            {/* Text */}
            <div className="flex flex-col gap-4">
              <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
                {project.year} · {project.kind}
              </div>
              <h2 className="text-3xl font-bold">{project.name}</h2>
              <p className="leading-relaxed text-foreground/70">
                {project.description}
              </p>

              {project.highlights && (
                <ul className="ml-5 list-disc space-y-1.5 text-[15px] leading-relaxed text-foreground/70 marker:text-foreground/40">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-foreground/10 px-2.5 py-1 text-xs text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-1 text-sm text-foreground/60">
                <p>My role: {project.role}</p>
                <p>What I learned: {project.learned}</p>
              </div>

              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-5">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 text-sm font-medium text-primary hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
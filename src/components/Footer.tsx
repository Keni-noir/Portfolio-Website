import Link from "next/link";

// Replace these with your real profile links
const socials = [
  { label: "GitHub", href: "https://github.com/your-username" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
];

export function Footer() {
  return (
    <footer className="container mt-auto flex flex-wrap items-center justify-between gap-4 pt-6 pb-14 text-sm text-foreground/50">
      <span>© {new Date().getFullYear()} Goodness Kehinde Ajayi</span>

      <div className="flex gap-5">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 hover:text-foreground"
          >
            {social.label}
          </a>
        ))}
        <Link href="/about" className="py-3 hover:text-foreground">
          Email
        </Link>
      </div>
    </footer>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/Themetoggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          "fixed w-full z-50 transition-all duration-300",
          isScrolled ? "py-3" : "py-5",
          isScrolled && !isMenuOpen && "bg-background/80 backdrop-blur-md shadow-xs"
        )}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <div className="lg:flex-1">
            <Link href="/" className="flex items-center gap-3 text-lg font-bold whitespace-nowrap">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-sm text-primary-foreground">
                GA
              </span>
              Goodness Ajayi
            </Link>
          </div>

          {/* Desktop links (centered) */}
          <div className="hidden lg:flex items-center space-x-6 text-[15px]">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className={cn(
                  "transition-colors duration-300 hover:text-foreground",
                  pathname === item.href ? "text-foreground font-medium" : "text-foreground/70"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden lg:flex lg:flex-1 items-center justify-end gap-3">
            {/* ThemeToggle goes here once we migrate it */}
            <ThemeToggle />
            <a
              href="/Goodness-Ajayi-CV.pdf"
              download
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-[18px] text-[15px] font-semibold text-primary-foreground transition hover:brightness-110"
            >
              <Download size={16} /> Download CV
            </a>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMenuOpen((prev) => !prev)} className="lg:hidden p-2 text-foreground">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay (kept outside the bar so backdrop-blur can't shrink it) */}
      <div
        className={cn(
          "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
          "transition-all duration-300 lg:hidden",
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center space-y-8 text-xl">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="text-foreground/80 hover:text-primary transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <a
            href="/Goodness-Ajayi-CV.pdf"
            download
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-[18px] text-[15px] font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <Download size={16} /> Download CV
          </a>
        </div>
      </div>
    </>
  );
};
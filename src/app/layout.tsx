import type { Metadata } from "next";
import "./globals.css";
import {Navbar} from "@/components/Navbar"

export const metadata: Metadata = {
  title: "Goodness Ajayi | Portfolio",
  description: "Full-stack developer in Lagos, Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
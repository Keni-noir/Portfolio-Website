import type { Metadata } from "next";
import "./globals.css";
import {Navbar} from "@/components/Navbar"
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Goodness Ajayi | Portfolio",
  description: "Full-stack developer in Lagos, Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
    <head>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`,
        }}
      />
    </head>
    <body>
      <Navbar />
      {children}
      <Footer />
  </body>
  </html>
  );
}
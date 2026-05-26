import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlowUp Assistant",
  description: "Personal beauty and fashion analysis from face and body photos."
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/upload", label: "Upload" },
  { href: "/saved", label: "Saved" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <header className="sticky top-0 z-20 border-b border-white/70 bg-rosewater/90 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
              <Link className="focus-ring rounded-md text-lg font-black text-fig" href="/">
                GlowUp
              </Link>
              <div className="flex items-center gap-1 rounded-full bg-white/80 p-1 text-sm font-bold text-fig shadow-sm">
                {navItems.map((item) => (
                  <Link
                    className="focus-ring rounded-full px-3 py-2 transition hover:bg-mist"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}

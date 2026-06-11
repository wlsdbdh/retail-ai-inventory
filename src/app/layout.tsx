import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Retail AI Inventory",
  description: "Image upload based shortage inventory MVP",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/upload", label: "Upload" },
  { href: "/review", label: "Review" },
  { href: "/shortages", label: "Shortages" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            Retail AI Inventory
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="page-shell">{children}</main>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Wordmark } from "@/components/brand";
import { MobileNav } from "@/components/mobile-nav";
import { SearchButton, SearchDialog } from "@/components/search";
import { SidebarNav } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { getNavigation } from "@/lib/content";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: "#0f1e36",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sections = getNavigation();
  return (
    <html lang="en" data-theme="light" className={inter.variable} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#content"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent focus:translate-y-0"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-40 border-b border-line bg-canvas" data-chrome>
          <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <Link href="/" className="shrink-0"><Wordmark /></Link>
            <div className="flex items-center gap-0.5 md:gap-2">
              <SearchButton />
              <SearchButton variant="icon" />
              <a
                href={site.github}
                rel="noopener noreferrer"
                className="hidden h-10 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors hover:bg-sunken hover:text-ink md:flex"
              >
                GitHub
              </a>
              <ThemeToggle />
              <MobileNav sections={sections} />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[90rem] lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <div
            className="sticky top-16 hidden h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-r border-line py-7 pr-4 pl-5 lg:block"
            data-chrome
          >
            <SidebarNav sections={sections} idPrefix="sidebar" />
          </div>
          <div className="min-w-0 px-4 sm:px-6 lg:px-12">
            <main id="content" tabIndex={-1} className="py-9 outline-none sm:py-12">{children}</main>
            <footer className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line py-8 text-sm text-muted">
              <p>MO9AWIL, Rabat, Morocco</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                <li><a href="https://mo9awil.ma" rel="noopener noreferrer" className="transition-colors hover:text-ink">mo9awil.ma</a></li>
                <li><a href="https://mouhassib.ma" rel="noopener noreferrer" className="transition-colors hover:text-ink">mouhassib.ma</a></li>
                <li><Link href="/resources/contact" className="transition-colors hover:text-ink">Contact</Link></li>
              </ul>
            </footer>
          </div>
        </div>
        <SearchDialog />
      </body>
    </html>
  );
}

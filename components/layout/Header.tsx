"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Platform", href: "/platform/llm-studio" },
  { name: "Partners", href: "/partners/netapp" },
  { name: "Solutions", href: "/solutions/customer-support-cx" },
  { name: "Resources", href: "/resources/blog" },
  { name: "Company", href: "/company/about" },
];

const ctaButtons = [
  { name: "Try the Sandbox", href: "/sandbox", variant: "primary" },
  { name: "Book a Demo", href: "/demo", variant: "secondary" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-ink/80 dark:backdrop-blur dark:supports-[backdrop-filter]:dark:bg-ink/60">
      <nav className="container-dn flex h-16 items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="DataNeuron Home">
          <svg
            className="h-8 w-8 text-ink dark:text-white"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="6" fill="currentColor" />
            <path
              d="M8 16L14 22L24 10"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-heading font-semibold text-xl text-ink dark:text-white">
            DataNeuron
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === item.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex md:items-center md:gap-3">
          {ctaButtons.map((button) => (
            <Link
              key={button.name}
              href={button.href}
              className={cn(
                "inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                button.variant === "primary"
                  ? "bg-primary text-primary-foreground hover:bg-primary-dark"
                  : "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {button.name}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div id="mobile-menu" className="md:hidden border-t border-border bg-white dark:bg-ink">
        <div className="container-dn py-4 space-y-4">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 pt-4">
            {ctaButtons.map((button) => (
              <Link
                key={button.name}
                href={button.href}
                className={cn(
                  "inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  button.variant === "primary"
                    ? "bg-primary text-primary-foreground hover:bg-primary-dark"
                    : "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {button.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
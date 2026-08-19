"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Platform", href: "/platform/llm-studio" },
  { name: "Partners", href: "/partners/netapp" },
  { name: "Solutions", href: "/solutions/customer-support" },
  { name: "Resources", href: "/resources/blog", hasDropdown: true },
  { name: "Company", href: "/company/about" },
];

const resourcesDropdown = [
  { name: "Blogs", href: "/resources/blog" },
  { name: "Case Studies", href: "/resources/case-studies" },
];

const ctaButtons = [
  { name: "Try the Sandbox", href: "/sandbox", variant: "primary" },
  { name: "Book a Demo", href: "/demo", variant: "secondary" },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const [focusedDropdown, setFocusedDropdown] = useState<string | null>(null);
  const prevPathnameRef = useRef(pathname);

  // Close mobile menu on route change (avoid synchronous setState in effect)
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      setIsMobileMenuOpen(false);
      prevPathnameRef.current = pathname;
    }
  }, [pathname]);

  const handleKeyDown = (e: React.KeyboardEvent, itemName: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFocusedDropdown(focusedDropdown === itemName ? null : itemName);
    } else if (e.key === "Escape") {
      setFocusedDropdown(null);
    }
  };

  const isDropdownOpen = (name: string) => hoveredDropdown === name || focusedDropdown === name;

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
          {navigation.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHoveredDropdown(item.name)}
                  onMouseLeave={() => setHoveredDropdown(null)}
                  onFocus={(e) => {
                    if (e.target === e.currentTarget) {
                      setFocusedDropdown(item.name);
                    }
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setFocusedDropdown(null);
                    }
                  }}
                >
                  <button
                    type="button"
                    className={cn(
                      "flex items-center gap-1.5 text-sm font-medium transition-colors",
                      pathname === item.href || pathname.startsWith("/resources/")
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    onKeyDown={(e) => handleKeyDown(e, item.name)}
                    aria-expanded={isDropdownOpen(item.name)}
                    aria-haspopup="true"
                    aria-controls={`${item.name}-dropdown`}
                  >
                    {item.name}
                    <svg
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isDropdownOpen(item.name) && "rotate-180"
                      )}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown */}
                  <div
                    id={`${item.name}-dropdown`}
                    className={cn(
                      "absolute left-0 top-full mt-2 min-w-[180px] rounded-xl border border-border bg-background py-2 shadow-lg opacity-0 invisible translate-y-1 transition-all duration-200 z-50",
                      isDropdownOpen(item.name) && "opacity-100 visible translate-y-0"
                    )}
                    role="menu"
                  >
                    {resourcesDropdown.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={cn(
                          "block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors",
                          pathname === link.href && "text-primary"
                        )}
                        role="menuitem"
                        onClick={() => setFocusedDropdown(null)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  pathname === item.href || (item.name === "Solutions" && pathname.startsWith("/solutions/"))
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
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
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden border-t border-border bg-white dark:bg-ink transition-all duration-200 overflow-hidden",
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container-dn py-4 space-y-4">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navigation.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.name} className="space-y-1">
                    <button
                      type="button"
                      className={cn(
                        "flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-colors text-left",
                        pathname === item.href || pathname.startsWith("/resources/")
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                      onClick={() => setFocusedDropdown(focusedDropdown === item.name ? null : item.name)}
                      aria-expanded={focusedDropdown === item.name}
                    >
                      {item.name}
                      <svg
                        className={cn(
                          "h-4 w-4 transition-transform duration-200 flex-shrink-0 ml-2",
                          focusedDropdown === item.name && "rotate-180"
                        )}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {focusedDropdown === item.name && (
                      <div className="pl-3 space-y-1 border-l-2 border-primary/20 ml-2" role="menu">
                        {resourcesDropdown.map((link) => (
                          <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                              "block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors rounded-md",
                              pathname === link.href && "text-primary"
                            )}
                            role="menuitem"
                            onClick={() => {
                              setFocusedDropdown(null);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            {link.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href || (item.name === "Solutions" && pathname.startsWith("/solutions/"))
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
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
                onClick={() => setIsMobileMenuOpen(false)}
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
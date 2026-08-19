"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  {
    name: "Platform",
    href: "/platform/llm-studio",
    children: [
      { name: "LLM Studio", href: "/platform/llm-studio", description: "One workspace from raw data to deployed model" },
      { name: "Data Curation", href: "/platform/data-curation", description: "Automated labeling with DSEAL sampling" },
      { name: "Fine-Tuning", href: "/platform/fine-tuning", description: "Domain-specific LLM tuning with strategic data" },
      { name: "Model Management", href: "/platform/model-management", description: "Train, compare, version, and deploy models" },
      { name: "Toolbook", href: "/platform/toolbook", description: "Pre-built agent tools: RAG, search, classifiers" },
      { name: "Multi-Agent Systems", href: "/platform/multi-agent-systems", description: "Orchestrate planner, retriever, validator agents" },
    ],
  },
  {
    name: "Partners",
    href: "/partners/netapp",
    children: [
      { name: "NetApp", href: "/partners/netapp", description: "Snapshot, FlexClone, ONTAP for AI infrastructure" },
    ],
  },
  {
    name: "Solutions",
    href: "/solutions/customer-support",
    children: [
      { name: "Customer Support & CX", href: "/solutions/customer-support", description: "LLM routing with structured RAG" },
      { name: "Public Sector", href: "/solutions/public-sector", description: "Policy-grounded RAG across 50+ live documents" },
      { name: "Legal & Compliance", href: "/solutions/legal-compliance", description: "Traceable contract review and classification" },
      { name: "Financial Services", href: "/solutions/financial-services", description: "Claims processing and compliance automation" },
    ],
  },
  {
    name: "Resources",
    href: "/resources/blog",
    children: [
      { name: "Blog", href: "/resources/blog", description: "Technical essays on RAG, fine-tuning, NetApp FlexClone" },
      { name: "Case Studies", href: "/resources/case-studies", description: "D2C retailer & public sector deployments" },
    ],
  },
  {
    name: "Company",
    href: "/company/about",
    children: [
      { name: "About", href: "/company/about", description: "Founder's voice — origin story and future scope" },
      { name: "Contact", href: "/company/contact", description: "Book a demo, try sandbox, or email us" },
    ],
  },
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
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close mobile menu on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      setIsMobileMenuOpen(false);
      setHoveredDropdown(null);
      setFocusedDropdown(null);
      prevPathnameRef.current = pathname;
    }
  }, [pathname]);

  const handleKeyDown = (e: React.KeyboardEvent, itemName: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFocusedDropdown(focusedDropdown === itemName ? null : itemName);
    } else if (e.key === "Escape") {
      setFocusedDropdown(null);
      setHoveredDropdown(null);
    }
  };

  const isDropdownOpen = (name: string) => hoveredDropdown === name || focusedDropdown === name;

  const handleMouseEnter = (name: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => setHoveredDropdown(name), 80);
  };

  const handleMouseLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => setHoveredDropdown(null), 120);
  };

  const getActiveState = (item: typeof navigation[0]) => {
    if (item.name === "Resources") {
      return pathname.startsWith("/resources/");
    }
    if (item.name === "Solutions") {
      return pathname.startsWith("/solutions/");
    }
    if (item.name === "Platform") {
      return pathname.startsWith("/platform/");
    }
    if (item.name === "Company") {
      return pathname.startsWith("/company/");
    }
    if (item.name === "Partners") {
      return pathname.startsWith("/partners/");
    }
    return pathname === item.href;
  };

  const getChildActiveState = (child: { href: string }) => {
    return pathname === child.href;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-ink/80 dark:backdrop-blur dark:supports-[backdrop-filter]:dark:bg-ink/60 transition-shadow duration-300 data-[scrolled]:shadow-md">
      <nav className="container-dn flex h-16 items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="DataNeuron Home">
          <svg
            className="h-8 w-8 text-ink dark:text-white transition-transform duration-200 hover:scale-[1.02]"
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
          <span className="font-heading font-semibold text-xl text-ink dark:text-white tracking-tight">
            DataNeuron
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-0.5">
          {navigation.map((item) => {
            const isActive = getActiveState(item);
            const hasChildren = item.children && item.children.length > 0;

            if (hasChildren) {
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.name)}
                  onMouseLeave={handleMouseLeave}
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
                      "relative flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[1px] after:bg-primary after:scale-x-0 after:origin-center after:transition-transform after:duration-200 hover:after:scale-x-100",
                      isActive
                        ? "text-primary after:scale-x-100"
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
                        "h-4 w-4 transition-transform duration-200 text-muted-foreground",
                        isDropdownOpen(item.name) && "rotate-180 text-primary"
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
                      "absolute left-0 top-full mt-2 min-w-[240px] rounded-xl border border-border bg-background py-3 shadow-xl opacity-0 invisible translate-y-1 transition-all duration-200 z-50",
                      isDropdownOpen(item.name) && "opacity-100 visible translate-y-0"
                    )}
                    role="menu"
                    onMouseEnter={() => handleMouseEnter(item.name)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="px-3 space-y-1">
                      {item.children!.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className={cn(
                            "relative flex flex-col gap-0.5 px-3 py-2.5 rounded-lg text-sm transition-colors duration-200 after:absolute after:bottom-1.5 after:left-3 after:right-3 after:h-[1px] after:bg-primary after:scale-x-0 after:origin-center after:transition-transform after:duration-200",
                            getChildActiveState(child)
                              ? "text-primary bg-primary/5 after:scale-x-100"
                              : "text-muted-foreground hover:text-foreground hover:after:scale-x-100"
                          )}
                          role="menuitem"
                          onClick={() => {
                            setFocusedDropdown(null);
                            setHoveredDropdown(null);
                          }}
                        >
                          <span className="font-medium">{child.name}</span>
                          <span className="text-xs text-muted-foreground">{child.description}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[1px] after:bg-primary after:scale-x-0 after:origin-center after:transition-transform after:duration-200 hover:after:scale-x-100",
                  isActive
                    ? "text-primary after:scale-x-100"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* CTA Buttons - Single primary on desktop */}
        <div className="hidden md:flex md:items-center md:gap-2">
          <Link
            href="/sandbox"
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "bg-primary text-primary-foreground shadow-sm hover:bg-primary-dark hover:shadow-lg hover:-translate-y-0.5"
            )}
          >
            Try the Sandbox
          </Link>
          <Link
            href="/demo"
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-transparent hover:shadow-sm hover:-translate-y-0.5"
            )}
          >
            Book a Demo
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="h-6 w-6 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
          "md:hidden border-t border-border bg-white dark:bg-ink transition-all duration-300 ease-out overflow-hidden",
          isMobileMenuOpen ? "max-h-[60vh] opacity-100" : "max-h-0 opacity-0"
        )}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="container-dn py-4 space-y-3 overflow-y-auto max-h-[50vh]">
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => {
              const isActive = getActiveState(item);
              const hasChildren = item.children && item.children.length > 0;

              if (hasChildren) {
                return (
                  <div key={item.name} className="space-y-1">
                    <button
                      type="button"
                      className={cn(
                        "relative flex items-center justify-between w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 text-left after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[1px] after:bg-primary after:scale-x-0 after:origin-center after:transition-transform after:duration-200 hover:after:scale-x-100",
                        isActive
                          ? "text-primary after:scale-x-100"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      onClick={() => setFocusedDropdown(focusedDropdown === item.name ? null : item.name)}
                      aria-expanded={focusedDropdown === item.name}
                    >
                      {item.name}
                      <svg
                        className={cn(
                          "h-4 w-4 transition-transform duration-200 flex-shrink-0 ml-2 text-muted-foreground",
                          focusedDropdown === item.name && "rotate-180 text-primary"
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
                        {item.children!.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className={cn(
                              "flex flex-col gap-0.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors rounded-md",
                              getChildActiveState(child) && "text-primary bg-primary/5"
                            )}
                            role="menuitem"
                            onClick={() => {
                              setFocusedDropdown(null);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            <span className="font-medium">{child.name}</span>
                            <span className="text-xs text-muted-foreground">{child.description}</span>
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
                    "relative px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[1px] after:bg-primary after:scale-x-0 after:origin-center after:transition-transform after:duration-200 hover:after:scale-x-100",
                    isActive
                      ? "text-primary after:scale-x-100"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-col gap-2 pt-2 border-t border-border">
            <Link
              href="/sandbox"
              className={cn(
                "inline-flex h-11 items-center justify-center rounded-md px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "bg-primary text-primary-foreground hover:bg-primary-dark"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Try the Sandbox
            </Link>
            <Link
              href="/demo"
              className={cn(
                "inline-flex h-11 items-center justify-center rounded-md px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
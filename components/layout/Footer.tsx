import Link from "next/link";

const footerLinks = {
  Platform: [
    { name: "LLM Studio", href: "/platform/llm-studio" },
    { name: "Data Curation", href: "/platform/data-curation" },
    { name: "Fine-Tuning", href: "/platform/fine-tuning" },
    { name: "Model Management", href: "/platform/model-management" },
    { name: "Toolbook", href: "/platform/toolbook" },
    { name: "Multi-Agent Systems", href: "/platform/multi-agent-systems" },
  ],
  Partners: [
    { name: "NetApp", href: "/partners/netapp" },
  ],
  Solutions: [
    { name: "Customer Support & CX", href: "/solutions/customer-support" },
    { name: "Public Sector", href: "/solutions/public-sector" },
    { name: "Legal & Compliance", href: "/solutions/legal-compliance" },
    { name: "Financial Services", href: "/solutions/financial-services" },
  ],
  Resources: [
    { name: "Blog", href: "/resources/blog" },
    { name: "Case Studies", href: "/resources/case-studies" },
  ],
  Company: [
    { name: "About", href: "/company/about" },
    { name: "Contact", href: "/company/contact" },
  ],
};

const socialLinks = [
  { name: "Twitter", href: "https://twitter.com/dataneuron", icon: "twitter" },
  { name: "LinkedIn", href: "https://linkedin.com/company/dataneuron", icon: "linkedin" },
  { name: "GitHub", href: "https://github.com/dataneuron", icon: "github" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-2 dark:bg-surface-1" role="contentinfo">
      <div className="container-dn py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="DataNeuron Home">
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
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              The fastest way for ML engineers to go from raw private data to a deployed AI — no infrastructure code required.
            </p>
          </div>

          {/* Platform */}
          <nav aria-label="Platform links">
            <h3 className="font-semibold text-ink dark:text-white mb-4 tracking-tight">Platform</h3>
            <ul className="space-y-2.5">
              {footerLinks.Platform.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-0.5 inline-flex items-center gap-1.5"
                  >
                    {link.name}
                    <svg className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Solutions */}
          <nav aria-label="Solutions links">
            <h3 className="font-semibold text-ink dark:text-white mb-4 tracking-tight">Solutions</h3>
            <ul className="space-y-2.5">
              {footerLinks.Solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-0.5 inline-flex items-center gap-1.5"
                  >
                    {link.name}
                    <svg className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources links">
            <h3 className="font-semibold text-ink dark:text-white mb-4 tracking-tight">Resources</h3>
            <ul className="space-y-2.5">
              {footerLinks.Resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-0.5 inline-flex items-center gap-1.5"
                  >
                    {link.name}
                    <svg className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company links">
            <h3 className="font-semibold text-ink dark:text-white mb-4 tracking-tight">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.Company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-0.5 inline-flex items-center gap-1.5"
                  >
                    {link.name}
                    <svg className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} DataNeuron. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-1"
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {social.icon === "twitter" && (
                    <>
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                    </>
                  )}
                  {social.icon === "linkedin" && (
                    <>
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </>
                  )}
                  {social.icon === "github" && (
                    <>
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </>
                  )}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
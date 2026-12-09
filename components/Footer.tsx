import Link from "next/link";
import { Aurora, Button, GradientText, Grain } from "@/components/ui";
import { CONTACT_EMAIL } from "@/lib/contact";

const NOTION_URL = "https://www.notion.com/@nconsulting";
const GUMROAD_URL = "https://notionize0.gumroad.com/";

const columns: {
  title: string;
  links: { name: string; href: string; external?: boolean }[];
}[] = [
  {
    title: "Solutions",
    links: [
      { name: "Templates & Onboarding", href: "/solutions/templates" },
      { name: "Notion Audits", href: "/solutions/audits" },
      { name: "AI Automation", href: "/solutions/automation" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Contact",
    links: [
      { name: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
      { name: "Contact page", href: "/contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { name: "Notion Marketplace", href: NOTION_URL, external: true },
      { name: "Gumroad", href: GUMROAD_URL, external: true },
    ],
  },
];

const linkClass =
  "rounded text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-focus";

export default function Footer() {
  return (
    <footer className="mt-24">
      {/* CTA band is navy in both themes; `dark` scopes the dark tokens to it
          (same pattern as Hero and SolutionCta) so the gradient text and the
          secondary button read correctly on navy in light mode too. */}
      <div className="dark relative overflow-hidden bg-navy-deep text-white">
        <Aurora />
        <Grain />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center sm:py-24">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            Ready to build a <GradientText serif>smarter workspace?</GradientText>
          </h2>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Button size="lg" href="/contact">
              Start a project
            </Button>
            <Button size="lg" variant="secondary" href={NOTION_URL} external>
              Browse templates
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.name}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {l.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : l.href.startsWith("mailto:") ? (
                      <a href={l.href} className={`${linkClass} break-all`}>
                        {l.name}
                      </a>
                    ) : (
                      <Link href={l.href} className={linkClass}>
                        {l.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6 text-sm text-ink-muted">
          &copy; {new Date().getFullYear()} Notionize Consulting
        </div>
      </div>
    </footer>
  );
}

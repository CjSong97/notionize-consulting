"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ChevronDown, Menu, Search, X, Zap } from "lucide-react";
import { Dialog, DropdownMenu } from "radix-ui";
import { Button } from "@/components/ui";
import ThemeToggle from "@/components/ThemeToggle";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";
import { duration, ease } from "@/lib/motion";

const solutions: {
  name: string;
  href: string;
  blurb: string;
  accent: Accent;
  Icon: typeof CheckCircle;
}[] = [
  {
    name: "Templates & Onboarding",
    href: "/solutions/templates",
    blurb: "Premium templates + guided onboarding",
    accent: "templates",
    Icon: CheckCircle,
  },
  {
    name: "Notion Audits",
    href: "/solutions/audits",
    blurb: "Expert review of your workspace",
    accent: "audits",
    Icon: Search,
  },
  {
    name: "AI Automation",
    href: "/solutions/automation",
    blurb: "AI workflows that run themselves",
    accent: "automation",
    Icon: Zap,
  },
];

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
];

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const getScrolled = () => window.scrollY > 20;
const getScrolledServer = () => false;

const navLink =
  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-focus";

function IconTile({ accent, Icon }: { accent: Accent; Icon: typeof CheckCircle }) {
  const a = accentStyles[accent];
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${a.softBg} ${a.border} ${a.text}`}
    >
      <Icon aria-hidden className="h-5 w-5" />
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getScrolledServer);
  // The sheet is "open" only for the path it was opened on, so any route change closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const sheetOpen = openedAt === pathname;
  const closeSheet = () => setOpenedAt(null);

  // The sheet is md:hidden, but Radix's modal scroll/focus lock would outlive
  // it if the viewport grows past md while it is open, so close it then.
  useEffect(() => {
    if (!sheetOpen) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpenedAt(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [sheetOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const solutionsActive = pathname.startsWith("/solutions");

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      // Fixed in-flow height (the unscrolled pill: py-3 + h-9 + 1px borders), so
      // shrinking the pill on scroll never moves the page content below it.
      className="sticky top-3 z-50 mx-auto mt-3 h-[62px] w-[calc(100%-1.5rem)] max-w-6xl"
    >
      <div
        className={`glass flex items-center justify-between rounded-full px-4 transition-[padding,box-shadow] duration-300 motion-reduce:transition-none sm:px-5 ${
          scrolled ? "py-1.5 shadow-lg shadow-black/20" : "py-3"
        }`}
      >
        <Link
          href="/"
          aria-label="Notionize Consulting home"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-focus"
        >
          <span className="bg-brand-gradient flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white">
            N
          </span>
          <span className="text-base font-semibold tracking-tight text-ink">
            Notionize <span className="text-ink-muted">Consulting</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={`${navLink} ${isActive("/") ? "text-ink" : "text-ink-muted"}`}
          >
            Home
          </Link>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger
              className={`${navLink} group inline-flex items-center gap-1 ${
                solutionsActive ? "text-ink" : "text-ink-muted"
              }`}
            >
              Solutions
              <ChevronDown
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
              />
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="center"
                sideOffset={14}
                className="glass z-50 w-[22rem] rounded-2xl p-2 shadow-2xl shadow-black/30"
              >
                {solutions.map(({ name, href, blurb, accent, Icon }) => (
                  <DropdownMenu.Item key={href} asChild>
                    <Link
                      href={href}
                      className="flex items-center gap-3 rounded-xl p-3 outline-none transition-colors data-[highlighted]:bg-surface-raised"
                    >
                      <IconTile accent={accent} Icon={Icon} />
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold text-ink">{name}</span>
                        <span className="text-sm text-ink-muted">{blurb}</span>
                      </span>
                    </Link>
                  </DropdownMenu.Item>
                ))}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          {links.slice(1).map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`${navLink} ${isActive(href) ? "text-ink" : "text-ink-muted"}`}
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Button size="sm" href="/contact">
              Get Started
            </Button>
          </div>

          <Dialog.Root
            open={sheetOpen}
            onOpenChange={(next) => setOpenedAt(next ? pathname : null)}
          >
            <Dialog.Trigger
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink md:hidden"
            >
              <Menu aria-hidden className="h-5 w-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-canvas px-6 pb-10 pt-5 md:hidden"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="text-base font-semibold text-ink">
                    Menu
                  </Dialog.Title>
                  <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Dialog.Close
                      aria-label="Close menu"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink"
                    >
                      <X aria-hidden className="h-5 w-5" />
                    </Dialog.Close>
                  </div>
                </div>

                <ul className="mt-8 flex flex-col gap-1">
                  {[
                    { kind: "link" as const, name: "Home", href: "/" },
                    { kind: "group" as const, name: "Solutions" },
                    ...links.slice(1).map((l) => ({ kind: "link" as const, ...l })),
                  ].map((item, i) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: duration.base,
                        ease: ease.out,
                        delay: 0.05 + i * 0.06,
                      }}
                    >
                      {item.kind === "link" ? (
                        <Link
                          href={item.href}
                          onClick={closeSheet}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className={`block rounded-xl px-3 py-3 text-2xl font-semibold tracking-tight transition-colors hover:text-ink ${
                            isActive(item.href) ? "text-ink" : "text-ink-muted"
                          }`}
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <div className="px-3 py-3">
                          <p className="text-2xl font-semibold tracking-tight text-ink-muted">
                            {item.name}
                          </p>
                          <ul className="mt-3 flex flex-col gap-1">
                            {solutions.map(({ name, href, blurb, accent, Icon }) => (
                              <li key={href}>
                                <Link
                                  href={href}
                                  onClick={closeSheet}
                                  className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-surface-raised"
                                >
                                  <IconTile accent={accent} Icon={Icon} />
                                  <span className="flex flex-col">
                                    <span className="text-base font-semibold text-ink">
                                      {name}
                                    </span>
                                    <span className="text-sm text-ink-muted">{blurb}</span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  className="mt-auto pt-8"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.base, ease: ease.out, delay: 0.45 }}
                >
                  <Button size="lg" href="/contact" onClick={closeSheet} className="w-full">
                    Get Started
                  </Button>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

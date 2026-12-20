"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Award, ChevronDown, FileText, Moon, Sun, User, Users } from "lucide-react";
import { Menu, type MenuEntry } from "glisse";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/ui/ThemeProvider";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
];

export function Navbar() {
  const [isDesktop, setIsDesktop] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isMoreActive = ["/about", "/certifications", "/leadership", "/resume"].includes(
    pathname
  );

  const moreMenuItems: MenuEntry[] = [
    {
      label: "About",
      icon: <User className="h-4 w-4" />,
      onSelect: () => router.push("/about"),
    },
    {
      label: "Certifications",
      icon: <Award className="h-4 w-4" />,
      onSelect: () => router.push("/certifications"),
    },
    {
      label: "Leadership",
      icon: <Users className="h-4 w-4" />,
      onSelect: () => router.push("/leadership"),
    },
    "separator",
    {
      label: "Resume",
      icon: <FileText className="h-4 w-4" />,
      onSelect: () => router.push("/resume"),
    },
  ];

  function handleConnectClick(e: MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur-md dark:border-zinc-800/60 dark:bg-zinc-950/80">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6"
      >
        <Link
          href="/"
          className="font-mono text-base font-bold tracking-tight text-zinc-900 transition-colors hover:text-zinc-950 dark:text-zinc-100 dark:hover:text-white"
        >
          {profile.brand}
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                pathname === link.href
                  ? "font-medium text-zinc-950 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Glisse More Menu */}
          {isDesktop && (
            <div
              data-glisse-refraction="off"
              data-active={isMoreActive ? "true" : undefined}
              className="navbar-glisse-menu inline-flex items-center"
            >
              <Menu
                aria-label="More navigation"
                items={moreMenuItems}
                align="end"
                icon={
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <span>More</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                }
              />
            </div>
          )}

          <div className="flex items-center gap-2.5">
            <Link
              href="/#contact"
              onClick={handleConnectClick}
              className="rounded-full border border-zinc-200 bg-zinc-100 px-3.5 py-1.5 font-mono text-xs text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Connect
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              data-sfx="theme"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="rounded-full border border-zinc-200 bg-zinc-100/80 p-2 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-200 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            data-sfx="theme"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded-md border border-zinc-200 bg-zinc-100/80 p-1.5 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-200 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}

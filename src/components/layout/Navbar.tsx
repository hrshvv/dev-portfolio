"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/ui/ThemeProvider";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
];

const moreLinks = [
  { label: "About", href: "/about", external: false },
  { label: "Certifications", href: "/certifications", external: false },
  { label: "Leadership", href: "/leadership", external: false },
  { label: "Resume", href: profile.resumeUrl, external: true },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const moreRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openMore() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMoreOpen(true);
  }

  function scheduleCloseMore() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setMoreOpen(false);
    }, 120);
  }

  const isMoreActive = moreLinks.some(
    (item) => !item.external && pathname === item.href
  );

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: globalThis.MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleConnectClick(e: MouseEvent<HTMLAnchorElement>) {
    setMobileOpen(false);
    setMoreOpen(false);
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

          {/* More Dropdown */}
          <div
            ref={moreRef}
            className="relative"
            onMouseEnter={openMore}
            onMouseLeave={scheduleCloseMore}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 text-sm transition-colors ${
                isMoreActive || moreOpen
                  ? "font-medium text-zinc-950 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full pt-3">
                <div
                  role="menu"
                  className="w-44 rounded-2xl border border-zinc-200/90 bg-white/90 p-1.5 shadow-xl ring-1 ring-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/65 dark:shadow-2xl dark:ring-white/5"
                >
                  {moreLinks.map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        onClick={() => setMoreOpen(false)}
                        className="block rounded-xl px-3.5 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setMoreOpen(false)}
                        className={`block rounded-xl px-3.5 py-2 text-sm transition-colors ${
                          pathname === item.href
                            ? "bg-zinc-100 font-medium text-zinc-950 dark:bg-white/10 dark:text-white"
                            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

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

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="rounded-md p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200/80 bg-zinc-50 px-6 py-4 md:hidden dark:border-zinc-800/60 dark:bg-zinc-950">
          <div className="flex flex-col space-y-3">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm transition-colors ${
                  pathname === link.href
                    ? "font-medium text-zinc-950 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="border-t border-zinc-200/80 pt-3 dark:border-zinc-800/60">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                More
              </p>
              <div className="flex flex-col space-y-2.5 pl-1">
                {moreLinks.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-sm transition-colors ${
                        pathname === item.href
                          ? "font-medium text-zinc-950 dark:text-white"
                          : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>

            <Link
              href="/#contact"
              onClick={handleConnectClick}
              className="w-fit rounded-full border border-zinc-200 bg-zinc-100 px-3.5 py-1.5 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              Connect
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

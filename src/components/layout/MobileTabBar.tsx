"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  Ellipsis,
  FileText,
  FolderKanban,
  Home,
  User,
  Users,
} from "lucide-react";
import { Menu, TabBar, type MenuEntry, type TabBarItem } from "glisse";

const tabItems: TabBarItem[] = [
  {
    value: "home",
    label: "Home",
    href: "/",
    icon: <Home className="h-5 w-5" />,
  },
  {
    value: "projects",
    label: "Projects",
    href: "/projects",
    icon: <FolderKanban className="h-5 w-5" />,
  },
  {
    value: "experience",
    label: "Experience",
    href: "/experience",
    icon: <Briefcase className="h-5 w-5" />,
  },
  {
    value: "more",
    label: "More",
    icon: <Ellipsis className="h-5 w-5" />,
  },
];

const moreRoutes = new Set([
  "/about",
  "/certifications",
  "/leadership",
  "/resume",
]);

function getActiveTab(pathname: string): string | null {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/experience")) return "experience";
  if (moreRoutes.has(pathname)) return "more";
  return null;
}

export function MobileTabBar() {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const activeTab = getActiveTab(pathname);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!isMobile) return null;

  const menuItems: MenuEntry[] = [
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

  return (
    <div
      data-glisse-refraction="off"
      className="mobile-tab-bar pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="pointer-events-auto relative inline-flex">
        <TabBar
          aria-label="Mobile Navigation"
          items={tabItems}
          value={activeTab}
          link={Link}
        />
        <Menu
          aria-label="More navigation"
          items={menuItems}
          align="end"
          icon={<Ellipsis className="h-5 w-5" />}
          className="mobile-tab-menu"
        />
      </div>
    </div>
  );
}

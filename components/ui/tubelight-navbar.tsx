"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem { name: string; url: string; icon: LucideIcon; }
interface NavBarProps { items: NavItem[]; className?: string; }

export function NavBar({ items, className }: NavBarProps) {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "");

  useEffect(() => {
    const active = items.find((item) =>
      pathname === item.url || (item.url === "/projects" && pathname.startsWith("/projects/"))
    );
    setActiveTab(active?.name ?? "");
  }, [items, pathname]);

  return (
    <nav aria-label="Main navigation" className={cn("tubelight-nav fixed z-[60]", className)}>
      <div className="tubelight-pill flex items-center justify-center rounded-full border shadow-2xl backdrop-blur-xl">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.name;
          return (
            <Link key={item.name} href={item.url} onClick={() => setActiveTab(item.name)}
              aria-label={item.name} aria-current={active ? "page" : undefined}
              className={cn("tubelight-link relative flex cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors", active && "is-active")}>
              <span className="hidden md:inline">{item.name}</span>
              <span className="tubelight-mobile-label flex flex-col items-center gap-1 md:hidden">
                <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                <span>{item.name}</span>
              </span>
              {active && <motion.div layoutId="jabez-lamp" className="tubelight-active absolute inset-0 -z-10 rounded-full" initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}><span className="tubelight-glow" /></motion.div>}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

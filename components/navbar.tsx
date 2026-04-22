"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
  { href: "#contact", label: "Contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "px-3 pt-3" : "px-0 pt-0"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-none border-b border-white/5 px-6 py-5 transition-all duration-500 md:px-8",
          scrolled && "glass-panel rounded-full border border-cyan-400/10"
        )}
      >
        <Link href="/" className="display-font text-sm uppercase tracking-[0.45em] text-cyan-100">
          Amit.dev
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition hover:text-cyan-300">
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/20 bg-white/5 text-cyan-100 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <div
        className={cn(
          "mx-3 mt-3 overflow-hidden rounded-3xl border border-cyan-400/10 bg-[#07101f]/95 backdrop-blur-xl transition-all duration-500 md:hidden",
          open ? "max-h-[420px] py-3 opacity-100" : "max-h-0 py-0 opacity-0"
        )}
      >
        <div className="flex flex-col px-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm text-slate-200 transition hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

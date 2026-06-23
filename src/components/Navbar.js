"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/training", label: "Training" },
  { href: "/shop", label: "Shop" },
  { href: "/bespoke", label: "Bespoke" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-surface/70 backdrop-blur-xl border-b border-secondary/20 shadow-sm"
            : "bg-surface/60 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="flex justify-between items-center h-20 px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold tracking-tighter text-primary"
          >
            MESI
          </Link>
          <nav className="hidden md:flex gap-8 items-center">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-label-lg text-label-lg transition-colors ${
                    active
                      ? "text-secondary border-b-2 border-secondary pb-1"
                      : "text-on-surface-variant hover:text-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors hidden sm:block">
              search
            </button>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors hidden sm:block">
              shopping_bag
            </button>
            <button className="hidden md:block font-label-lg text-label-lg bg-primary text-on-primary px-6 py-2 rounded-lg transition-transform hover:scale-105">
              Dashboard
            </button>
            <button
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-on-surface-variant hover:text-secondary transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="material-symbols-outlined">
                {open ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-secondary/20 overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <div className="flex flex-col px-edge-margin-mobile py-4 space-y-1">
                {links.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-4 py-3 rounded-xl font-label-lg text-label-lg transition-all ${
                        active
                          ? "bg-secondary/10 text-secondary font-semibold border-l-4 border-secondary"
                          : "text-on-surface-variant hover:bg-surface-container-high hover:text-secondary"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="mt-4 pt-4 border-t border-outline-variant/30 flex gap-4">
                  <button className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-lg">search</span>
                    Search
                  </button>
                  <button className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-lg">shopping_bag</span>
                    Cart
                  </button>
                </div>
                <button className="mt-2 w-full font-label-lg text-label-lg bg-primary text-on-primary px-6 py-3 rounded-xl">
                  Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

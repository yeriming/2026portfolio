"use client";

import Link from "next/link";
import LangToggle from "./LangToggle";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" }
];

export default function Navigation() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur md:hidden">
        <nav className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
          <Link
            href="/"
            className="type-nav shrink-0 whitespace-nowrap rounded-full border border-text-primary/20 px-3 py-1 font-semibold text-text-primary"
          >
            Yerim Lee
          </Link>
          <ul className="type-nav flex order-last w-full items-center justify-between gap-1 text-text-secondary">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="whitespace-nowrap rounded-full px-2 py-1 transition hover:bg-primary-subtle hover:text-text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <LangToggle />
        </nav>
      </header>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[300px] border-r border-border bg-[#FDFF6C] px-8 py-12 md:flex md:flex-col">
        <Link
          href="/"
          className="type-logo shrink-0 whitespace-nowrap text-text-primary"
        >
          yerim lee
        </Link>

        <ul className="type-nav mt-12 space-y-1.5 text-text-primary">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block rounded-md px-1 py-0.5 transition hover:bg-primary-subtle"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 px-1">
          <LangToggle />
        </div>
      </aside>
    </>
  );
}

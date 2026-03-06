"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import MobileNav from "./mobile-nav"

export default function Header() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Me" },
    { href: "/marco-professional", label: "Professional Framework" },
    { href: "/huella-academica", label: "Academic Footprint" },
    { href: "/enfasis", label: "Academic Emphasis" },
    { href: "/mccormick-exp", label: "McCormick Experience" },
  ]

  return (
    <header className="bg-slate-900 sticky top-0 z-40 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center relative">
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-300 relative pb-1 ${
                pathname === item.href ? "text-white" : "text-slate-600 hover:text-white"
              }`}
            >
              {item.label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-white transition-all duration-500 ${
                  pathname === item.href ? "w-full" : "w-0"
                }`}
                style={{
                  transformOrigin: pathname === item.href ? "right" : "left",
                }}
              />
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation - positioned on the right */}
        <div className="absolute right-4 md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

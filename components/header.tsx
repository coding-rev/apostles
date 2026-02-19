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
  ]

  return (
    <header className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center relative">
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-300 relative pb-1 ${
                pathname === item.href ? "text-blue-500" : "text-slate-300 hover:text-blue-500"
              }`}
            >
              {item.label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-500 ${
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

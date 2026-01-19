"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Header() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Me" },
    { href: "/marco-professional", label: "Marco Professional" },
    { href: "/huella-academica", label: "Huella Academica" },
    { href: "/enfasis", label: "Enfasis" },
  ]

  return (
    <header className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622]">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center">
        <nav className="flex items-center gap-10">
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
      </div>
    </header>
  )
}

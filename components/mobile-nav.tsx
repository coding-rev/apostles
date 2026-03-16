"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export default function MobileNav() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Me" },
    { href: "/professional", label: "Professional Framework" },
    { href: "/footprint", label: "Academic Footprint" },
    { href: "/emphasis", label: "Academic Emphasis" },
    { href: "/mccormick-exp", label: "McCormick Experience" }
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden py-8 mt-12 flex justify-center items-center text-slate-600 hover:text-blue-600 transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={50} />}
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />

          {/* Mobile menu - slide in from right */}
          <nav className="fixed top-0 right-0 h-screen w-64 bg-white z-50 md:hidden flex flex-col animate-in slide-in-from-right duration-300 border-l border-slate-200">
            {/* Close button */}
            <div className="flex justify-end p-6 border-b border-slate-200">
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-600 hover:text-slate-900 transition-colors"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            {/* Navigation items */}
            <div className="flex flex-col flex-1 pt-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-8 py-4 text-lg font-light transition-colors duration-300 ${
                    pathname === item.href
                      ? "text-blue-600 border-l-4 border-blue-600 bg-slate-100"
                      : "text-slate-600 hover:text-blue-600 border-l-4 border-transparent hover:bg-slate-50"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </>
  )
}

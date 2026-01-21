"use client"

import { TicketIcon as TikTok, Instagram, Facebook, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] px-4 py-8 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-white">Contact</h3>
            <div className="space-y-2 md:space-y-3 text-white text-xs md:text-sm">
              <p>
                <a href="mailto:danielsotogonzalez@gmail.com" className="hover:text-blue-500 transition-colors">
                  danielsotogonzalez@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+12194276761" className="hover:text-blue-500 transition-colors">
                  +1 219 427 6761
                </a>
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-start md:justify-end items-start gap-4 md:gap-6">
            <a href="#" aria-label="TikTok" className="text-white hover:text-blue-500 transition-colors">
              <TikTok size={32} />
            </a>
            <a href="#" aria-label="Instagram" className="text-white hover:text-blue-500 transition-colors">
              <Instagram size={32} />
            </a>
            <a href="#" aria-label="Facebook" className="text-white hover:text-blue-500 transition-colors">
              <Facebook size={32} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white hover:text-blue-500 transition-colors">
              <Linkedin size={32} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700 pt-6 md:pt-8 text-slate-400 text-xs md:text-sm">
          <p>© 2025 by Daniel Soto Gonzalez. Portfolio Site.</p>
        </div>
      </div>
    </footer>
  )
}

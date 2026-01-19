"use client"

import { TicketIcon as TikTok, Instagram, Facebook, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 gap-12 mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">Contact</h3>
            <div className="space-y-3 text-white text-sm">
              <p>
                <a href="mailto:danielsotogonzalez@gmail.com" className="hover:text-white">
                  danielsotogonzalez@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+12194276761" className="hover:text-white">
                  +1 219 427 6761
                </a>
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-end items-start gap-6">
            <a href="#" aria-label="TikTok" className="text-white hover:text-white transition-colors">
              <TikTok size={43} />
            </a>
            <a href="#" aria-label="Instagram" className="text-white hover:text-white transition-colors">
              <Instagram size={43} />
            </a>
            <a href="#" aria-label="Facebook" className="text-white hover:text-white transition-colors">
              <Facebook size={43} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white hover:text-white transition-colors">
              <Linkedin size={43} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white-800 pt-8 text-white-500 text-sm">
          <p>© 2025 by Site Name. Created on Wix Studio.</p>
        </div>
      </div>
    </footer>
  )
}

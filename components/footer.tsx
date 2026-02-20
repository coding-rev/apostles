"use client"

import FacebookIcon from "@/components/icons/FacebookIcon"
import XIcon from "@/components/icons/XIcon"
import LinkedInIcon from "@/components/icons/LinkedInIcon"
import TikTokIcon from "@/components/icons/TikTokIcon"
import InstagramIcon from "@/components/icons/InstagramIcon"
import { YoutubeIcon } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] px-4 py-8 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-white">
              Contact
            </h3>
            <div className="space-y-2 md:space-y-3 text-white text-xs md:text-sm">
              <p>
                <a
                  href="mailto:danielsotogonzalez@gmail.com"
                  className="hover:text-blue-500 transition-colors"
                >
                  robberowusujnr@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+12194276761"
                  className="hover:text-blue-500 transition-colors"
                >
                  +1 219 427 6761
                </a>
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-center items-start gap-4 md:gap-6 text-white">
            <a href="#" aria-label="TikTok" className="hover:text-blue-500 transition-colors">
              <TikTokIcon className="w-9 h-9" />
            </a>
            <a href="https://www.youtube.com/@libertybaptistchurchofchicago" aria-label="Youtube" className="hover:text-blue-500 transition-colors">
              <YoutubeIcon className="w-8 h-8" />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-blue-500 transition-colors">
              <FacebookIcon className="w-8 h-8" />
            </a>
            <a href="#" aria-label="X" className="hover:text-slate-300 transition-colors">
              <XIcon className="w-8 h-8" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-blue-500 transition-colors">
              <LinkedInIcon className="w-8 h-8" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white-700 pt-6 md:pt-8 text-white-400 text-xs md:text-sm">
          <p>© 2026 by Robbert Owusu Junior. Portfolio Site.</p>
        </div>
      </div>
    </footer>
  )
}

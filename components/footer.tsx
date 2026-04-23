"use client"

import FacebookIcon from "@/components/icons/FacebookIcon"
import XIcon from "@/components/icons/XIcon"
import LinkedInIcon from "@/components/icons/LinkedInIcon"
import TikTokIcon from "@/components/icons/TikTokIcon"
import InstagramIcon from "@/components/icons/InstagramIcon"
import { YoutubeIcon } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-slate-900 px-4 py-8 md:py-16">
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
                  href="mailto:robertowusu@go.mccormick.edu"
                  className="hover:text-blue-500 transition-colors"
                >
                  robertowusu@go.mccormick.edu
                </a>
              </p>
              <p>
                <a
                  href="mailto:owusurobertjunior@gmail.com"
                  className="hover:text-blue-500 transition-colors"
                >
                  owusurobertjunior@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+1 (312) 774-3468"
                  className="hover:text-blue-500 transition-colors"
                >
                  +1 (312) 774-3468
                </a>
              </p>
            </div>

            <h3 className="text-lg md:text-xl font-semibold mt  -4 md:mt-6 text-white">
              Resume
            </h3>
            <div className="space-y-2 md:space-y-3 text-white text-xs md:text-sm">
              <p>
                <a
                  href="/Robert_Owusu_Junior_CV.pdf" target="__blank"
                  className="hover:text-blue-500 transition-colors"
                >
                  View my resume
                </a>
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-center items-start gap-4 md:gap-6 text-white">
            <a href="https://www.youtube.com/@libertybaptistchurchofchicago" target="__blank" aria-label="Youtube" className="hover:text-blue-500 transition-colors">
              <YoutubeIcon className="w-8 h-8" />
            </a>
            <a href="https://www.facebook.com/robert.owusujunior" target="__blank" aria-label="Facebook" className="hover:text-blue-500 transition-colors">
              <FacebookIcon className="w-8 h-8" />
            </a>
            <a href="https://www.linkedin.com/in/robertjuniorowusu/" target="__blank" aria-label="LinkedIn" className="hover:text-blue-500 transition-colors">
              <LinkedInIcon className="w-8 h-8" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white-700 pt-6 md:pt-8 text-white text-xs md:text-sm">
          <p>© 2026 by Robert Junior Owusu</p>
        </div>
      </div>
    </footer>
  )
}

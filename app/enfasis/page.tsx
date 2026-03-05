"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Enfasis() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  // Update these paths to match the files in your /public folder
  const pdfArtifacts = [
    { 
      title: "Biblical Foundations for Hospitality — Robert Junior Owusu", 
      file: "/files/towards-environmental-recovery 1.pdf" 
    },
    { 
      title: "Theology of Migration: Reflections and Practice", 
      file: "/files/towards-environmental-recovery 2.pdf" 
    },
    { 
      title: "Churches & the Migration Crisis — Part 1", 
      file: "/files/towards-environmental-recovery 3.pdf" 
    },
    { 
      title: "Churches & the Migration Crisis — Part 2", 
      file: "/files/towards-environmental-recovery 4.pdf" 
    },
  ];

  const photoLinks = [
    { 
      label: "Youth Organizing & Programs", 
      img: "/preaching-pictures/church 16.jpeg", 
      url: "/marco-professional",
      size: "h-85"
    },
    { 
      label: "Know Your Rights (migrants)", 
      img: "/preaching-pictures/church 17.jpeg", 
      url: "/blog/derechos-migrante",
      size: "h-68"
    },
    { 
      label: "Hospitality & Welcome Practices", 
      img: "/preaching-pictures/com.jpeg", 
      url: "/huella-academica",
      size: "h-58"
    },
    { 
      label: "Volunteer & Partnership", 
      img: "/preaching-pictures/church 1.jpeg", 
      url: "/contact",
      size: "h-58"
    },
    { 
      label: "Stories & Testimonies", 
      img: "/preaching-pictures/church 19.jpeg", 
      url: "/blog",
      size: "h-56"
    }
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col font-sans selection:bg-orange-500/30">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="pt-8 md:pt-12 pb-6 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[250px] md:h-[240px] w-full flex items-center justify-center overflow-hidden shadow-2xl">
              <Image 
                src="/preaching-pictures/church 17.jpeg" 
                alt="Academic Project Emphasis Background"  fill  priority className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent z-10" />
              <div className="relative z-20 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white italic font-serif">
                  Focus & Emphases
                </h1>
                <p className="mt-4 text-sm text-slate-300 max-w-2xl mx-auto">
                  Areas of sustained work and study: youth organizing, prayer ministry,
                  pastoral leadership, education for migrants, and environmental reclamation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Ministerio a los Recien Llegados Section */}
        <section className="py-16 px-6 max-w-8xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Content Column */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Ministry Emphases
              </h2>
              <div className="space-y-6 text-slate-500 leading-relaxed text-sm md:text-base">
                <p>
                  Robert centers his work on empowering young people, forming prayerful
                  communities, and equipping churches to welcome and support migrants.
                  Trained in theology and pastoral ministry, he combines academic study
                  with hands-on leadership in Ghana and Chicago to develop sustainable
                  programs for education, accompaniment, and ecological reclamation.
                </p>
                <p className="italic text-slate-500">
                  Explore the resources to the right for practical guides, rights
                  information, volunteer pathways, and stories from the communities he serves.
                </p>
              </div>
            </div>

            {/* Right Photo Grid Column with Links */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {photoLinks.slice(0, 2).map((link, i) => (
                  <Link key={i} href={link.url} className={`relative ${link.size} w-full block overflow-hidden group shadow-lg`}>
                    <Image src={link.img} alt={link.label} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 duration-300 flex items-end p-4 z-10">
                      <p className="text-[10px] font-bold leading-tight uppercase tracking-wider text-slate-200">{link.label}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="space-y-4 pt-8">
                {photoLinks.slice(2).map((link, i) => (
                  <Link key={i} href={link.url} className={`relative ${link.size} w-full block  overflow-hidden group shadow-lg`}>
                    <Image src={link.img} alt={link.label} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 duration-300 flex items-end p-4 z-10">
                      <p className="text-[10px] font-bold leading-tight uppercase tracking-wider text-slate-200">{link.label}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Reflexiones sobre Migracion Section */}
        <section className="py-10 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 italic font-serif">Selected Writings & Reflections</h2>
            <p>
              These writings and resources reflect Robert's work at the intersection of
              theology, pastoral care, and advocacy for migrants and young people. They
              draw on his background in Ghanaian ministry leadership, his role as Lead
              Educator at NYAP, and his ongoing pastoral work in Chicago.
            </p>
            <p className="mt-4 text-slate-600">
              Robert is completing an M.Div. at McCormick Theological Seminary (expected May 2026).
              His vocational background includes serving as pastor at Solid Rock Baptist Church
              (Dunkwa-Kyekyewere), President of the National Union of Baptist Students (NUBS-LEGON, 2013),
              founder of the Spiritlife Gospel Movement (Nkoransa-Kumasi), and minister at Liberty Baptist
              Church of Chicago.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-4 gap-8 mt-16">
              {pdfArtifacts.map((pdf, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <h3 className="text-sm font-bold mb-6 h-12 flex items-center justify-center text-slate-800">
                    {pdf.title}
                  </h3>
                  
                  {/* PDF Visual with Download Link */}
                  <a 
                    href={pdf.file} 
                    download={`${pdf.title}.pdf`}
                    className="relative w-16 h-20 bg-slate-500 rounded-sm shadow-xl flex flex-col items-center justify-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-slate-900/20"
                  >
                    <div className="absolute top-0 right-0 w-0 h-0 border-t-[15px] border-t-[#111a2e] border-l-[15px] border-l-transparent"></div>
                    <div className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-sm mb-1 z-10">
                      PDF
                    </div>
                    <svg className="w-6 h-6 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                    </svg>
                  </a>

                  <a 
                    href={pdf.file} 
                    download={`${pdf.title}.pdf`}
                    className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 group-hover:text-orange-500 transition-colors"
                  >
                    Download
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
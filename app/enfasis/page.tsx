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
      title: "Biblical Foundations for Hospitality", 
      file: "/docs/biblical-foundations.pdf" 
    },
    { 
      title: "Entering the Discussion on Theology of Migration", 
      file: "/docs/theology-of-migration.pdf" 
    },
    { 
      title: "The Role of Churches in the Refugee/Migration Crisis (1)", 
      file: "/docs/church-role-part1.pdf" 
    },
    { 
      title: "The Role of Churches in the Refugee/Migration Crisis (2)", 
      file: "/docs/church-role-part2.pdf" 
    },
  ];

  const photoLinks = [
    { 
      label: "¿Cómo la iglesia puede involucrarse?", 
      img: "/images/church-1.avif", 
      url: "https://example.com/resource-1",
      size: "h-85"
    },
    { 
      label: "¿Conoces tus derechos como migrante?", 
      img: "/images/rights-1.avif", 
      url: "/blog/derechos-migrante",
      size: "h-68"
    },
    { 
      label: "¿Como abrir tu casa?", 
      img: "/images/hospitality-1.avif", 
      url: "https://example.com/hospitality-guide",
      size: "h-58"
    },
    { 
      label: "¿Quieres ser voluntaria/o?", 
      img: "/images/volunteer-1.avif", 
      url: "/contact",
      size: "h-58"
    },
    { 
      label: "¡Nuestras historias importan!", 
      img: "/images/stories-1.avif", 
      url: "/portfolio/stories",
      size: "h-56"
    }
  ];

  return (
    <div className="bg-[#0f172a] text-white min-h-screen flex flex-col font-sans selection:bg-orange-500/30">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="pt-8 md:pt-12 pb-6 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[250px] md:h-[240px] w-full flex items-center justify-center overflow-hidden shadow-2xl">
              <Image 
                src="/academic-hero.avif" 
                alt="Enfasis de Proyecto Académico Background"  fill  priority className="object-cover"
              />
              <div className="relative z-20 text-center">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white italic font-serif">
                  Enfasis de Proyecto Académico
                </h1>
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
                Ministerio a los <br /> Recien Llegados
              </h2>
              <div className="space-y-6 text-slate-300 leading-relaxed text-sm md:text-base">
                <p>
                  Mi proyecto final se centra en el ministerio a los recién llegados. 
                  Este trabajo refleja los resultados de aprendizaje adquiridos...
                  Mi proyecto final se centra en el ministerio a los recién llegados. 
                  Este trabajo refleja los resultados de aprendizaje adquiridos...
                  Mi proyecto final se centra en el ministerio a los recién llegados. 
                  Este trabajo refleja los resultados de aprendizaje adquiridos...
                  Mi proyecto final se centra en el ministerio a los recién llegados. 
                  Este trabajo refleja los resultados de aprendizaje adquiridos...
                </p>
                <p className="italic text-slate-400">
                  Haz clic en las imágenes a la derecha para explorar los recursos y guías de participación.
                  Haz clic en las imágenes a la derecha para explorar los recursos y guías de participación.
                  Haz clic en las imágenes a la derecha para explorar los recursos y guías de participación.
                  Haz clic en las imágenes a la derecha para explorar los recursos y guías de participación.
                  Haz clic en las imágenes a la derecha para explorar los recursos y guías de participación.
                  Haz clic en las imágenes a la derecha para explorar los recursos y guías de participación.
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
                      <p className="text-[10px] font-bold leading-tight uppercase tracking-wider">{link.label}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="space-y-4 pt-8">
                {photoLinks.slice(2).map((link, i) => (
                  <Link key={i} href={link.url} className={`relative ${link.size} w-full block  overflow-hidden group shadow-lg`}>
                    <Image src={link.img} alt={link.label} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 duration-300 flex items-end p-4 z-10">
                      <p className="text-[10px] font-bold leading-tight uppercase tracking-wider">{link.label}</p>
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
            <h2 className="text-4xl md:text-6xl font-bold mb-8 italic font-serif">Rflexiones sobre Migracion y Ministerio</h2>
            <p>
              Las siguientes reflexiones abordan temas de liderazgo, justicia social y ministerio, con un enfoque particular en las comunidades latinas y migrantes. 
              A través de ellas, exploro cómo la iglesia puede desempeñar un papel crucial en el acompañamiento y apoyo a las comunidades vulnerables en la actualidad, 
              particularmente enfocado en los migrantes y refugiados.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-4 gap-8 mt-16">
              {pdfArtifacts.map((pdf, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <h3 className="text-sm font-bold mb-6 h-12 flex items-center justify-center text-slate-200">
                    {pdf.title}
                  </h3>
                  
                  {/* PDF Visual with Download Link */}
                  <a 
                    href={pdf.file} 
                    download 
                    className="relative w-16 h-20 bg-white rounded-sm shadow-xl flex flex-col items-center justify-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-orange-500/20"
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
                    download
                    className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-orange-500 transition-colors"
                  >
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
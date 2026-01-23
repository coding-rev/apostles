"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { useState } from "react"

export default function MarcoProfessional() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [selectedCard, setSelectedCard] = useState<number | null>(null)
  return (
    <div className="bg-[#0f172a] text-white min-h-screen flex flex-col font-sans selection:bg-orange-500/30">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="bg-[#0f172a] pt-8 md:pt-12 pb-6 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[250px] md:h-[240px] w-full flex items-center justify-center overflow-hidden rounded-sm shadow-2xl">
              <Image 
                src="/hero-marco.avif" 
                alt="Marco Profesional Background" 
                fill 
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50 z-10" />
              <div className="relative z-20 text-center px-4">
                <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white">
                  Marco Profesional
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Formacion Intelectual */}
        <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-3xl md:text-5xl font-semibold">Formación Intelectual</h2>
              <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                Mi camino académico comenzó con un firme interés en la teología, 
                motivado por mi vivencia personal en la iglesia. A los 15 años, inicié mi...
              </p>
              <button className="group text-slate-400 hover:text-blue-700 transition-colors text-sm uppercase tracking-widest flex items-center gap-2">
                <span className="underline decoration-slate-600 group-hover:decoration-blue-700 transition-all">Show More</span>
              </button>
            </div>
            <div className="relative h-[300px] md:h-[450px] rounded-sm overflow-hidden shadow-2xl order-1 md:order-2">
              <Image 
                src="/intellectual-education.avif" 
                alt="Formacion Intelectual"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </section>

        {/* 3. Formacion Vocacional */}
        <section className="py-12 md:py-24 px-6 bg-[#111a2e]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="relative h-[300px] md:h-[450px] rounded-sm overflow-hidden shadow-2xl">
              <Image 
                src="/vocational-formation.avif" 
                alt="Formacion Vocacional"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-semibold">Formación Vocacional</h2>
              <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                Mi camino vocacional ha sido profundamente influenciado por mi entorno familiar 
                y mi fe cristiana. Desde joven, fui testigo del ministerio...
              </p>
              <button className="group text-slate-400 hover:text-blue-700 transition-colors text-sm uppercase tracking-widest flex items-center gap-2">
                <span className="underline decoration-slate-800 group-hover:decoration-blue-700 transition-all">Show More</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. Historial Educativo Banner */}
        <section className="relative h-[200px] w-full overflow-hidden flex items-center justify-center">
          <Image 
            src="/books-banner.avif" 
            alt="Historial Educativo"
            fill
            className="object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-slate-900/60" />
          <h2 className="relative z-10 text-3xl md:text-5xl font-serif text-white italic tracking-wide px-4 text-center">
            Historial Educativo
          </h2>
        </section>

        {/* 5. Triple Grid Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 min-h-[600px] md:h-[750px] w-full">
          
          {[
            {
              title: "Pasantía y \n Credenciales",
              img: "/internship.avif",
              text: ["Experiencia práctica en el campo de la abogacía y servicios sociales.", "He colaborado con organizaciones dedicadas al apoyo de inmigrantes.", "Mis credenciales reflejan un compromiso con la ética profesional."]
            },
            {
              title: "Aspectos \n destacados de \n pregrado",
              img: "/undergrad.avif",
              text: ["Fundamentos sólidos en humanidades y estudios sociales.", "Me enfoqué en entender las estructuras sociopolíticas que afectan a las minorías.", "Desarrollé una visión crítica hacia la justicia social."]
            },
            {
              title: "Énfasis de \n posgrado",
              img: "/posgrado.avif",
              text: ["Especialización en Teología y Ética Ministerial.", "Teología práctica, justicia social, y ministerio latino.", "Investigaciones centradas en el liderazgo transformador."]
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="relative group overflow-hidden cursor-pointer bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 last:border-0 h-[500px] md:h-full transition-all duration-500"
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(selectedCard === idx ? null : idx)}
            >
              <Image 
                src={item.img} 
                alt={item.title}
                fill 
                className={`object-cover transition-all duration-1000 group-hover:scale-110 ${
                  hoveredCard === idx || selectedCard === idx || hoveredCard === null ? "group-hover:opacity-20" : "opacity-20"
                }`}
              />
              
              <div className={`absolute inset-0 z-20 p-8 md:p-12 flex flex-col transition-all duration-500 ease-out ${
                hoveredCard === idx || selectedCard === idx ? "justify-center bg-orange-600/90" : "justify-end group-hover:justify-center group-hover:bg-orange-600/90"
              }`}>
                <div className={`transition-all duration-500 delay-100 space-y-4 text-white text-sm md:text-base leading-relaxed mb-8 ${
                  hoveredCard === idx || selectedCard === idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
                }`}>
                  {item.text.map((p, pIdx) => <p key={pIdx}>{p}</p>)}
                </div>

                <h3 className={`text-2xl md:text-4xl font-serif italic text-white leading-tight whitespace-pre-line transition-all duration-500 ${
                  hoveredCard === idx || selectedCard === idx ? "text-center" : "group-hover:text-center"
                }`}>
                  {item.title}
                </h3>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-500 ${hoveredCard === idx || selectedCard === idx ? "opacity-0" : "group-hover:opacity-0"}`} />
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}
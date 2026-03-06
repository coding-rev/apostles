"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function HuellaAcademica() {
  const [hoveredCard1, setHoveredCard1] = useState<number | null>(null)
  const [selectedCard1, setSelectedCard1] = useState<number | null>(null)
  const [hoveredCard2, setHoveredCard2] = useState<number | null>(null)
  const [selectedCard2, setSelectedCard2] = useState<number | null>(null)
  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col font-sans selection:bg-orange-500/30">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section - Matching the Screenshot Style */}
        <section className="bg-slate-100 pt-8 md:pt-12 pb-6 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[250px] md:h-[240px] w-full flex items-center justify-center overflow-hidden shadow-2xl">
              <Image 
                src="mac-exp-banner.jpeg" 
                alt="Academic Footprint Background" 
                fill 
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
              <div className="relative z-20 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                  Mccormick Experience
                </h1>
                <p className="mt-3 text-sm text-slate-300 max-w-3xl mx-auto">
                  A summary of Robert Junior Owusu’s academic journey, learning experiences, and ministerial formation at McCormick Theological Seminary.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Experiencias de Aprendizaje Ministerial Section */}
        <section className="py-12 px-6 max-w-8xl mx-auto">
          <div className="mb-10">
            <h2 className="text-xl uppercase tracking-[0.1em] text-slate-900 mb-4 font-semibold">
              Academic Community at McCormick Theological Seminary
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-4xl text-sm md:text-base">
              This gallery highlights Robert’s meaningful interactions with students and professors at McCormick Theological Seminary, reflecting moments of learning, dialogue, collaboration, and shared theological exploration within the seminary community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[500px] gap-0 overflow-hidden shadow-2xl">
            {[
              {
                title: "Pilgrimage in Faithfulness (PIF)",
                img: "/rob-and-prez.jpeg",
                text: "The course introduces students to Christian practices and theology, historically and in today's diverse world. It combines online activities, discussions, and worship to engage students with theological education and the diversity within Christianity, focusing on critical thinking."
              },
              {
                title: "Introduction to Christian Ethics Class (2024)",
                img: "/ethics-class.jpeg",
                text: ""
              },
              {
                title: "Environmental Leadership & Ministry",
                img: "/env-class.jpeg",
                text: ""
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="relative group cursor-pointer overflow-hidden border-r border-white/10 min-h-[400px] md:min-h-0 transition-all duration-500"
                onMouseEnter={() => setHoveredCard1(idx)}
                onMouseLeave={() => setHoveredCard1(null)}
                onClick={() => setSelectedCard1(selectedCard1 === idx ? null : idx)}
              >
                {/* Background Image */}
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  className={`object-cover transition-opacity duration-500 ${
                    hoveredCard1 === idx || selectedCard1 === idx || hoveredCard1 === null ? "group-hover:opacity-0" : ""
                  }`}
                />
                <div className={`absolute inset-0 bg-black/40 z-10 transition-opacity duration-500 ${hoveredCard1 === idx || selectedCard1 === idx ? "opacity-0" : "group-hover:opacity-0"}`} />
                
                {/* Hover State: Orange BG + Text */}
                <div className={`absolute inset-0 z-20 transition-all duration-500 flex flex-col justify-center p-10 text-center ${
                  hoveredCard1 === idx || selectedCard1 === idx ? "bg-orange-600 opacity-100" : "bg-orange-600 opacity-0 group-hover:opacity-100"
                }`}>
                  <p className={`text-white text-sm leading-relaxed mb-6 transition-transform duration-500 ${
                    hoveredCard1 === idx || selectedCard1 === idx ? "translate-y-0" : "translate-y-4 group-hover:translate-y-0"
                  }`}>
                    {item.text}
                  </p>
                  <h3 className="text-3xl font-serif italic text-white leading-tight whitespace-pre-line">
                    {item.title}
                  </h3>
                </div>

                {/* Initial Title (Visible when not hovered) */}
                <div className={`absolute bottom-12 left-0 right-0 text-center z-15 transition-opacity duration-300 ${hoveredCard1 === idx || selectedCard1 === idx ? "opacity-0" : "group-hover:opacity-0"}`}>
                  <h3 className="text-3xl font-serif italic text-white leading-tight whitespace-pre-line">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Aprendizaje del Programa de Grado - Tall Vertical Grid */}
        <section className="py-10 px-6 max-w-8xl mx-auto">
          <div className="mb-10">
            <h2 className="text-xl uppercase tracking-[0.2em] text-slate-900 mb-6 font-bold">
              Worship Leadership and Service
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-4xl text-sm md:text-base">
              This gallery presents Robert’s experience serving as a Worship Educational Assistant at McCormick Theological Seminary, demonstrating his involvement in planning, supporting, and nurturing worship life within the seminary community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[500px] gap-0 overflow-hidden shadow-2xl">
            {[
              {
                title: "Worship EAs & Prof. Lis (2024)",
                img: "/worship-team-group.jpeg",
                text: ""
              },
              {
                title: "Dance Experience at MTS",
                img: "/worship-ea-dance.jpeg",
                text: ""
              },
              {
                title: "Preaching Experience at MTS",
                img: "/preaching-exp.png",
                text: ""
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="relative group cursor-pointer overflow-hidden border-r border-white/10 min-h-[400px] md:min-h-0 transition-all duration-500"
                onMouseEnter={() => setHoveredCard1(idx)}
                onMouseLeave={() => setHoveredCard1(null)}
                onClick={() => setSelectedCard1(selectedCard1 === idx ? null : idx)}
              >
                {/* Background Image */}
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  className={`object-cover transition-opacity duration-500 ${
                    hoveredCard1 === idx || selectedCard1 === idx || hoveredCard1 === null ? "group-hover:opacity-0" : ""
                  }`}
                />
                <div className={`absolute inset-0 bg-black/40 z-10 transition-opacity duration-500 ${hoveredCard1 === idx || selectedCard1 === idx ? "opacity-0" : "group-hover:opacity-0"}`} />
                
                {/* Hover State: Orange BG + Text */}
                <div className={`absolute inset-0 z-20 transition-all duration-500 flex flex-col justify-center p-10 text-center ${
                  hoveredCard1 === idx || selectedCard1 === idx ? "bg-orange-600 opacity-100" : "bg-orange-600 opacity-0 group-hover:opacity-100"
                }`}>
                  <p className={`text-white text-sm leading-relaxed mb-6 transition-transform duration-500 ${
                    hoveredCard1 === idx || selectedCard1 === idx ? "translate-y-0" : "translate-y-4 group-hover:translate-y-0"
                  }`}>
                    {item.text}
                  </p>
                  <h3 className="text-3xl font-serif italic text-white leading-tight whitespace-pre-line">
                    {item.title}
                  </h3>
                </div>

                {/* Initial Title (Visible when not hovered) */}
                <div className={`absolute bottom-12 left-0 right-0 text-center z-15 transition-opacity duration-300 ${hoveredCard1 === idx || selectedCard1 === idx ? "opacity-0" : "group-hover:opacity-0"}`}>
                  <h3 className="text-3xl font-serif italic text-white leading-tight whitespace-pre-line">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

    
      </main>

      <Footer />
    </div>
  )
}
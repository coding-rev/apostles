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
    <div className="bg-[#0f172a] text-white min-h-screen flex flex-col font-sans selection:bg-orange-500/30">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section - Matching the Screenshot Style */}
        <section className="bg-[#0f172a] pt-8 md:pt-12 pb-6 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[250px] md:h-[240px] w-full flex items-center justify-center overflow-hidden shadow-2xl">
              <Image 
                src="/academic-hero.avif" 
                alt="Academic Footprint Background" 
                fill 
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50 z-10" />
              <div className="relative z-20 text-center">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                  Academic Footprint
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Experiencias de Aprendizaje Ministerial Section */}
        <section className="py-12 px-6 max-w-8xl mx-auto">
          <div className="mb-10">
            <h2 className="text-xl uppercase tracking-[0.1em] text-white mb-4 font-semibold">
              MINISTERIAL LEARNING EXPERIENCES
            </h2>
            <p className="text-slate-300 leading-relaxed max-w-4xl text-sm md:text-base">
              Throughout my vocational path, I have had various experiences that have shaped my ministerial approach. 
              Throughout my vocational path, I have had various experiences that have shaped my ministerial approach. 
              Throughout my vocational path, I have had various experiences that have shaped my ministerial approach. 
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[500px] gap-0 overflow-hidden shadow-2xl">
            {[
              { 
                title: "Student \n Deacon", 
                img: "/diacono.avif", 
                text: "Active participation in student community leadership, fostering spaces for dialogue and spiritual support." 
              },
              { 
                title: "Panelist", 
                img: "/panelista.avif", 
                text: "Contribution in academic and community forums on contemporary theology and social justice." 
              },
              { 
                title: "Preacher", 
                img: "/predicador.avif", 
                text: "This May 6, 2025, I will be sharing a brief sermon in McCormick's Community Worship Service." 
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
            <h2 className="text-xl uppercase tracking-[0.2em] text-white mb-6 font-bold">
              UNDERGRADUATE PROGRAM LEARNING
            </h2>
            <p>
              My academic training at McCormick has been essential for my theological and ministerial growth. Through the courses and projects completed, I have acquired a solid foundation that has allowed me to deepen my vocation and service to the communities I serve. 
              Below, I share some of the learning artifacts that evidence this process.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 h-auto md:h-[700px]">
            {[
              { title: "Reading the Bible from a Cultural Perspective", img: "/bible-study.avif", text: "Hermeneutical analysis from specific social contexts." },
              { title: "Latinx Theology", img: "/latinx-theology.avif", text: "Study of theological voices in the Hispanic/Latin context." },
              { title: "PIF", img: "/pif.avif", text: "Integration project on faith practice and ministry." },
              { title: "Theology and History II", img: "/history-ii.avif", text: "Exploration of ecclesiastical movements throughout the centuries." }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="relative group overflow-hidden cursor-pointer h-[500px] md:h-full transition-all duration-500"
                onMouseEnter={() => setHoveredCard2(idx)}
                onMouseLeave={() => setHoveredCard2(null)}
                onClick={() => setSelectedCard2(selectedCard2 === idx ? null : idx)}
              >
                {/* Background Image */}
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  className={`object-cover transition-all duration-700 group-hover:scale-110 ${
                    hoveredCard2 === idx || selectedCard2 === idx || hoveredCard2 === null ? "group-hover:opacity-0" : ""
                  }`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 transition-opacity duration-500 ${hoveredCard2 === idx || selectedCard2 === idx ? "opacity-0" : "group-hover:opacity-0"}`} />
                
                {/* Hover State: Orange BG + Text */}
                <div className={`absolute inset-0 z-20 transition-all duration-500 flex flex-col justify-center p-8 text-center ${
                  hoveredCard2 === idx || selectedCard2 === idx ? "bg-orange-600 opacity-100" : "bg-orange-600 opacity-0 group-hover:opacity-100"
                }`}>
                  <p className={`text-white text-sm mb-6 transition-transform duration-500 ${
                    hoveredCard2 === idx || selectedCard2 === idx ? "translate-y-0" : "translate-y-4 group-hover:translate-y-0"
                  }`}>
                    {item.text}
                  </p>
                  <h3 className="text-2xl font-serif italic text-white leading-tight underline decoration-white/30 underline-offset-8">
                    {item.title}
                  </h3>
                </div>

                {/* Initial Title */}
                <div className={`absolute bottom-12 left-6 right-6 z-15 transition-opacity duration-300 text-center ${hoveredCard2 === idx || selectedCard2 === idx ? "opacity-0" : "group-hover:opacity-0"}`}>
                  <h3 className="text-2xl font-serif italic text-white leading-tight underline decoration-white/30 underline-offset-8">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Blog/Research Artifacts Cards */}
        <section className="py-20 px-6 max-w-8xl mx-auto">
          <div className="mb-10 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Artifacts & Research</h2>
            <Link href="/huella-academica/blog" className="text-blue-500 hover:text-blue-400 transition-colors text-sm">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                slug: "como-estudiar-la-biblia",
                img : "/artifact-1.avif",
                title: "Essay on 'How to Study the Bible' by Alicia Vargas - (LBPC)",
                desc: "Given the extreme socialization of the Bible, by which its message has been dehumanized and...",
                stats: { views: 5, comments: 0 }
              },
              {
                slug: "teologia-latinx",
                img : "/artifact-2.avif",
                title: "Importance of Latinx Theology (TALL)",
                desc: "In the framework of our studies on Latinx theology, we have studied migrations towards...",
                stats: { views: 7, comments: 0 }
              },
              {
                slug: "un-partido-de-barrio",
                title: "'A Neighborhood Party' - Revised Vocational Declaration (PIF)",
                desc: "Knowing different visions about what the Bible, vocation, baptism and Eucharist have for...",
                stats: { views: 7, comments: 0 }
              },
              {
                slug: "espiritu-libertador",
                title: "Review of \"The Liberating Spirit\" by Eldin Villafañe - (TAHII)",
                desc: "INTRODUCTION In the framework of our studies on the history of Christianity and its development...",
                stats: { views: 5, comments: 0 }
              }
            ].map((post, idx) => (
              <Link key={idx} href={`/huella-academica/artifact/${post.slug}`}>
                <div className="bg-white group cursor-pointer overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
                  {post.img && (
                    <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                      <Image src={post.img} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-blue-500 overflow-hidden relative">
                         <Image src="/profile-mini.avif" alt="Author" fill className="object-cover" />
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">Daniel Soto</span>
                    </div>
                    <h3 className="text-slate-900 font-bold text-sm leading-snug mb-3 group-hover:text-orange-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 text-[11px] leading-relaxed mb-6 line-clamp-3">
                      {post.desc}
                    </p>
                    <div className="mt-auto pt-4 border-t border-black-100 flex justify-between items-center text-slate-400 text-[15px]">
                      <div className="flex gap-3">
                        <span>👁 {post.stats.views}</span>
                        <span>💬 {post.stats.comments}</span>
                      </div>
                      <span className="text-red-500">❤️</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
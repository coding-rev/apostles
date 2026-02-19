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
                src="/preaching-pictures/com 1.jpeg" 
                alt="Profesional Framework Background" 
                fill 
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50 z-10" />
              <div className="relative z-20 text-center px-4">
                <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white">
                  Professional Framework
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Formacion Intelectual */}
        <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-3xl md:text-5xl font-semibold">Intellectual Formation</h2>
              <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                Robert Owusu Junior is a dedicated minister, serving his world through youth organizing and prayer ministry. 
                He is currently pursuing a Master of Divinity degree at McCormick Theological Seminary, where he is set to graduate in May 2026. 
                His diverse educational background includes a Bachelor of Arts in Psychology and the Study of Religions from the University of Ghan...
              </p>
              <button className="group text-slate-400 hover:text-blue-700 transition-colors text-sm uppercase tracking-widest flex items-center gap-2">
                <span className="underline decoration-slate-600 group-hover:decoration-blue-700 transition-all">Show More</span>
              </button>
            </div>
            <div className="relative h-[300px] md:h-[450px] rounded-sm overflow-hidden shadow-2xl order-1 md:order-2">
              <Image 
                src="/preaching-pictures/p1.png" 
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
                src="/preaching-pictures/church 14.jpeg" 
                alt="Vocacional Formation"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-semibold">Vocational Training</h2>
              <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                Growing up in a deprived village in Ghana, Robert was inspired by his devout mother, Kate, to pursue a life of faith and service. 
                His early experiences shaped his commitment to empower the youth in his community and beyond. Before relocating to Chicago, 
                he played significant roles in various ministries under the Ghana Baptist Convention, including serving as a pastor at Solid Rock Baptist Church (Dunkwa-Kyekyewere), 
                President of the National Union of Baptist Students (NUBS-LEGON, 2013), founder of the Spiritlife Gospel Movement (Nkoransa-Kumasi), and of several youth-oriented missions and prayer groups. 
                Robert currently serves God’s people and is one of the ministers at Liberty Baptist Church of Chicago under the leadership and mentorship of Rev Andrew Hunt Jr. Robert .....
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
            alt="Educational history banner"
            fill
            className="object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-slate-900/60" />
          <h2 className="relative z-10 text-3xl md:text-5xl font-serif text-white italic tracking-wide px-4 text-center">
            Educational History
          </h2>
        </section>

        {/* 5. Triple Grid Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 min-h-[600px] md:h-[750px] w-full">
          
          {[
            {
              title: "Internships and \n Practices",
              img: "/preaching-pictures/church 15.jpeg",
              text: ["Before relocating to Chicago, he played significant roles in various ministries under the Ghana Baptist Convention.", "He served as a pastor at Solid Rock Baptist Church (Dunkwa-Kyekyewere), President of the National Union of Baptist Students (NUBS-LEGON, 2013), and founder of the Spiritlife Gospel Movement (Nkoransa-Kumasi).", "He also established several youth-oriented missions and prayer groups.", "Robert currently serves God’s people and is one of the ministers at Liberty Baptist Church of Chicago under the leadership and mentorship of Rev Andrew Hunt Jr."]
            },
            {
              title: "Highlights of \n Undergraduate Studies",
              img: "/preaching-pictures/church 1.jpeg",
              text: ["His diverse educational background includes a Bachelor of Arts in Psychology.", "He also studied the Study of Religions.", "He obtained these qualifications from the University of Ghana."]
            },
            {
              title: "Details of my \n Postgraduate",
              img: "/preaching-pictures/church 12.jpeg",
              text: ["Robert Owusu Junior is currently pursuing a Master of Divinity degree at McCormick Theological Seminary.", "He is currently enrolled in the program.", "He is set to graduate in May 2026."]
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="relative group overflow-hidden cursor-pointer bg-slate-700 border-b md:border-b-0 md:border-r border-slate-800 last:border-0 h-[500px] md:h-full transition-all duration-500"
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
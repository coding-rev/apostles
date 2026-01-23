"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<"bio" | "vision" | "mission" | null>(null)
  const [selectedCard, setSelectedCard] = useState<"bio" | "vision" | "mission" | null>(null)

  const bioText =
    "Estas son las comunidades con las que comparto una visión, una misión y una vocación en común. Sirvo y reflexiono en/con ellas. Recibido de ellas retroalimentación y colaboración."

  const vissionText =
    "comunidad latina. Mi objetivo es crear un futuro en el que estas comunidades encuentren igualdad de oportunidades y afronten sus desafíos con esperanza y dignidad."
  const missionText =
    "comunidad latina. Mi objetivo es crear un futuro en el que estas comunidades encuentren igualdad de oportunidades y afronten sus desafíos con esperanza y dignidad."

  return (
    <div className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] text-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
       {/* Hero Section */}
        <section className="py-12 md:py-28 relative overflow-hidden px-4 md:px-0">
          <div className="max-w-7xl mx-auto relative h-auto md:h-[680px] flex flex-col md:block">

            {/* Image container – responsive */}
            <div className="relative md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2 h-[300px] md:h-[740px] w-full md:w-[66%] opacity-60 mb-8 md:mb-0">
              <Image
                src="/professional-man-headshot.png"
                alt="Daniel Soto Gonzalez"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Text – left, overlapping image */}
            <div className="relative z-20 max-w-xl pt-0 md:pt-28">
              <p className="text-slate-300 text-xs md:text-sm mb-4 md:mb-6">
                Religion and Ethics Educator | Master of Arts in Ministry (MAM)
              </p>
              <h1 className="text-3xl md:text-6xl font-serif font-light leading-tight text-white">
                Daniel Soto Gonzalez
              </h1>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] py-12 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <p className="text-xl md:text-4xl text-white leading-relaxed mb-6 md:mb-8 font-light">
             " La opción preferencial por los pobres no es una opción entre otras, sino que es la opción que define
              nuestra identidad como cristianos you como iglesia."
            </p>
            <p className="text-slate-300 text-sm md:text-base">Gustavo Gutiérrez</p>
          </div>
        </section>

        {/* Three Column Section */}
        <section className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-20">

            {/* Bio */}
            <div 
              className={`relative h-[300px] md:h-[580px] rounded overflow-hidden group cursor-pointer transition-all duration-500`}
              onMouseEnter={() => setHoveredCard("bio")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(selectedCard === "bio" ? null : "bio")}
            >
              <Image
                src="/community-gathering-diverse-people.jpg"
                alt="Bio"
                fill
                className={`object-cover opacity-30 transition-all duration-500 ${
                  (hoveredCard === "bio" || selectedCard === "bio" || hoveredCard === null) ? "group-hover:blur-0" : "blur-[2px]"
                } scale-105 group-hover:scale-100`}
              />

              {/* Hover overlay */}
              <div className={`absolute inset-0 transition-colors duration-500 flex flex-col ${
                hoveredCard === "bio" || selectedCard === "bio" ? "bg-orange-500" : "bg-black/35 group-hover:bg-orange-500"
              } justify-end group-hover:justify-center p-6 md:p-8`}>
                <p className={`text-xs md:text-sm leading-relaxed text-white transition-opacity duration-300 text-center mb-4 md:mb-6 ${
                  hoveredCard === "bio" || selectedCard === "bio" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}>
                  {bioText}
                </p>
                <h2 className="text-xl md:text-3xl font-serif font-light text-white text-center">
                  Bio
                </h2>
              </div>
            </div>

            {/* Vision */}
           <div 
              className={`relative h-[300px] md:h-[580px] rounded overflow-hidden group cursor-pointer transition-all duration-500`}
              onMouseEnter={() => setHoveredCard("vision")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(selectedCard === "vision" ? null : "vision")}
            >
              <Image
                src="/people-helping-community-outreach.jpg"
                alt="Vision"
                fill
                className={`object-cover opacity-30 transition-all duration-500 ${
                  (hoveredCard === "vision" || selectedCard === "vision" || hoveredCard === null) ? "group-hover:blur-0" : "blur-[2px]"
                } scale-105 group-hover:scale-100`}
              />

              {/* Hover overlay */}
              <div className={`absolute inset-0 transition-colors duration-500 flex flex-col ${
                hoveredCard === "vision" || selectedCard === "vision" ? "bg-orange-500" : "bg-black/35 group-hover:bg-orange-500"
              } justify-end group-hover:justify-center p-6 md:p-8`}>
                <p className={`text-xs md:text-sm leading-relaxed text-white transition-opacity duration-300 text-center mb-4 md:mb-6 ${
                  hoveredCard === "vision" || selectedCard === "vision" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}>
                  {vissionText}
                </p>
                <h2 className="text-xl md:text-3xl font-serif font-light text-white text-center">
                  Vision
                </h2>
              </div>
            </div>

            {/* Mission */}
            <div 
              className={`relative h-[300px] md:h-[580px] rounded overflow-hidden group cursor-pointer transition-all duration-500`}
              onMouseEnter={() => setHoveredCard("mission")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(selectedCard === "mission" ? null : "mission")}
            >
              <Image
                src="/people-helping-community-outreach.jpg"
                alt="Mission"
                fill
                className={`object-cover opacity-30 transition-all duration-500 ${
                  (hoveredCard === "mission" || selectedCard === "mission" || hoveredCard === null) ? "group-hover:blur-0" : "blur-[2px]"
                } scale-105 group-hover:scale-100`}
              />

              {/* Hover overlay */}
              <div className={`absolute inset-0 transition-colors duration-500 flex flex-col ${
                hoveredCard === "mission" || selectedCard === "mission" ? "bg-orange-500" : "bg-black/35 group-hover:bg-orange-500"
              } justify-end group-hover:justify-center p-6 md:p-8`}>
                <p className={`text-xs md:text-sm leading-relaxed text-white transition-opacity duration-300 text-center mb-4 md:mb-6 ${
                  hoveredCard === "mission" || selectedCard === "mission" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}>
                  {missionText}
                </p>
                <h2 className="text-xl md:text-3xl font-serif font-light text-white text-center">
                  Mission
                </h2>
              </div>
            </div>

          </div>
        </section>

       {/* Communities Section */}
      <section className="px-4 md:px-6 py-12 md:py-28 bg-gradient-to-r from-[#0e1a28] to-[#0b1622]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 items-start">

          {/* Left intro */}
          <div className="col-span-1">
            <h2 className="text-3xl md:text-5xl font-serif font-light leading-tight mb-6 md:mb-8">
              Comunidades<br />de Practica
            </h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-xs">
              Estas son las comunidades con las que comparto una visión, una misión y
              una vocación en común. Sirvo y reflexiono en/con ellas. Recibo de ellas
              retroalimentación y colaboración.
            </p>
          </div>

          {/* Harbor */}
          <div className="col-span-1">
            <div className="mb-4 md:mb-6">
              <Image src="/harbor-logo.avif" alt="Harbor" width={140} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              Aquí es donde me he congregado desde el 2017. En esta comunidad de
              servicio en los departamentos de Media, Misiones, Educación y
              Predicación.
            </p>
          </div>

          {/* National Youth Advocate Program */}
          <div className="col-span-1">
            <div className="mb-4 md:mb-6">
              <Image src="/nyap-logo.avif" alt="National Youth Advocate Program" width={180} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              Aquí es donde trabajo a tiempo completo desde el 2020 como Lead Educator
              en La Jornada Program, dedicado a servir a Niños Extranjeros no
              acompañados.
            </p>
          </div>

          {/* Welcome Network */}
          <div className="col-span-1">
            <div className="mb-4 md:mb-6">
              <Image src="/welcome-network-logo.avif" alt="The Welcome Network" width={160} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              Aquí es donde hago mi pasantía desde el 2024 como Coordinador de Nuevas
              Alianzas, dedicado a conectar Iglesias y recién llegados con nuestros
              servicios.
            </p>
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  )
}

"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const [activeSection, setActiveSection] = useState<"bio" | "vision" | "mission" | null>(null)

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
        <section className="py-28 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative h-[680px]">

            {/* Image container – taller, dark background */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 h-[740px] w-[66%] opacity-60">
              <Image
                src="/professional-man-headshot.png"
                alt="Daniel Soto Gonzalez"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Text – left, overlapping image */}
            <div className="relative z-20 max-w-xl pt-28">
              <p className="text-slate-300 text-sm mb-6">
                Religion and Ethics Educator | Master of Arts in Ministry (MAM)
              </p>
              <h1 className="text-6xl font-serif font-light leading-tight text-white">
                Daniel Soto Gonzalez
              </h1>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <p className="text-4xl text-white leading-relaxed mb-8 font-light">
             " La opción preferencial por los pobres no es una opción entre otras, sino que es la opción que define
              nuestra identidad como cristianos you como iglesia."
            </p>
            <p className="text-white-300">Gustavo Gutiérrez</p>
          </div>
        </section>

        {/* Three Column Section */}
        <section className="bg-gradient-to-r from-[#0e1a28] to-[#0b1622] px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-3 mb-20">

            {/* Bio */}
            <div className="relative h-[580px] rounded overflow-hidden group cursor-default">
              <Image
                src="/community-gathering-diverse-people.jpg"
                alt="Bio"
                fill
                className="object-cover opacity-30 transition-all duration-500 group-hover:blur-0 scale-105 group-hover:scale-100"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/35 group-hover:bg-orange-500 transition-colors duration-500 flex flex-col justify-end group-hover:justify-center p-8">
                <p className="text-sm leading-relaxed text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center mb-6">
                  {bioText}
                </p>
                <h2 className="text-3xl font-serif font-light text-white text-center">
                  Bio
                </h2>
              </div>
            </div>

            {/* Vision */}
           <div className="relative h-[580px] rounded overflow-hidden group cursor-default">
              <Image
                src="/people-helping-community-outreach.jpg"
                alt="Mission"
                fill
                className="object-cover opacity-30 transition-all duration-500 group-hover:blur-0 scale-105 group-hover:scale-100"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/35 group-hover:bg-orange-500 transition-colors duration-500 flex flex-col justify-end group-hover:justify-center p-8">
                <p className="text-sm leading-relaxed text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center mb-6">
                  {missionText}
                </p>
                <h2 className="text-3xl font-serif font-light text-white text-center">
                  Vision
                </h2>
              </div>
            </div>

            {/* Mission */}
            <div className="relative h-[580px] rounded overflow-hidden group cursor-default">
              <Image
                src="/people-helping-community-outreach.jpg"
                alt="Mission"
                fill
                className="object-cover opacity-30 transition-all duration-500 group-hover:blur-0 scale-105 group-hover:scale-100"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/35 group-hover:bg-orange-500 transition-colors duration-500 flex flex-col justify-end group-hover:justify-center p-8">
                <p className="text-sm leading-relaxed text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center mb-6">
                  {missionText}
                </p>
                <h2 className="text-3xl font-serif font-light text-white text-center">
                  Mission
                </h2>
              </div>
            </div>

          </div>
        </section>

       {/* Communities Section */}
      <section className="px-6 py-28 bg-gradient-to-r from-[#0e1a28] to-[#0b1622]">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-16 items-start">

          {/* Left intro */}
          <div className="col-span-1">
            <h2 className="text-5xl font-serif font-light leading-tight mb-8">
              Comunidades<br />de Practica
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
              Estas son las comunidades con las que comparto una visión, una misión y
              una vocación en común. Sirvo y reflexiono en/con ellas. Recibo de ellas
              retroalimentación y colaboración.
            </p>
          </div>

          {/* Harbor */}
          <div className="col-span-1">
            <div className="mb-6">
              <Image src="/harbor-logo.avif" alt="Harbor" width={140} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Aquí es donde me he congregado desde el 2017. En esta comunidad de
              servicio en los departamentos de Media, Misiones, Educación y
              Predicación.
            </p>
          </div>

          {/* National Youth Advocate Program */}
          <div className="col-span-1">
            <div className="mb-6">
              <Image src="/nyap-logo.avif" alt="National Youth Advocate Program" width={180} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Aquí es donde trabajo a tiempo completo desde el 2020 como Lead Educator
              en La Jornada Program, dedicado a servir a Niños Extranjeros no
              acompañados.
            </p>
          </div>

          {/* Welcome Network */}
          <div className="col-span-1">
            <div className="mb-6">
              <Image src="/welcome-network-logo.avif" alt="The Welcome Network" width={160} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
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

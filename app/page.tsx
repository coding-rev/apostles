"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<"bio" | "vision" | "mission" | null>(null)
  const [selectedCard, setSelectedCard] = useState<"bio" | "vision" | "mission" | null>(null)

  const bioText =
    "Robert Junior Owusu is a dedicated minister and youth organizer pursuing a Master of Divinity at McCormick Theological Seminary (expected May 2026). Born in a deprived village in Ghana and inspired by his mother Kate, he holds a BA in Psychology and the Study of Religions from the University of Ghana and has served in leadership roles across Ghanaian Baptist ministries and in Chicago."

  const vissionText =
    "A future where young people and communities are restored to flourishing — spiritually, socially, and ecologically — through prayer, education, and committed Christian stewardship."
  const missionText =
    "To empower youth and communities through organizing, prayer ministry, pastoral leadership, education, and active environmental reclamation, offering practical care, strategic insight, and hope wherever he serves."

  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
       {/* Hero Section */}
        <section className="py-12 md:py-28 relative overflow-hidden px-4 md:px-0">
          <div className="max-w-7xl mx-auto relative h-auto md:h-[680px] flex flex-col md:block">

            {/* Image container – responsive */}
            <div className="relative md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2 h-[300px] md:h-[740px] w-full md:w-[66%]  mb-8 md:mb-0">
              <Image
                src="/homepage/robert.jpeg"
                alt="Owusu JuniorRobert"
                fill
                priority
                className="object-contain md:object-fill rounded-lg"
              />
            </div>

            {/* Text – left, overlapping image */}
            <div className="relative z-20 max-w-xl pt-0 md:pt-28">
              <p className="text-slate-600 text-xs md:text-sm mb-4 md:mb-6">
                Religion and Ethics Educator | Master of  Master of Divinity in Ministry (MAM)
              </p>
              <h1 className="text-3xl md:text-6xl font-serif font-light leading-tight text-slate-900">
                Robert Junior Owusu
              </h1>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="bg-slate-50 py-12 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <p className="text-xl md:text-4xl text-slate-900 leading-relaxed mb-6 md:mb-8 font-light">
             " If you are a theologian, you truly pray.  If you truly pray, you are a theologian."
            </p>
            <p className="text-slate-600 text-sm md:text-base">Evagrius Ponticus</p>
          </div>
        </section>

        {/* Three Column Section */}
        <section className="bg-white px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-20">

            {/* Bio */}
            <div 
              className={`relative h-[300px] md:h-[580px] rounded overflow-hidden group cursor-pointer transition-all duration-500`}
              onMouseEnter={() => setHoveredCard("bio")}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(selectedCard === "bio" ? null : "bio")}
            >
              <Image
                src="/preaching-pictures/church 19.jpeg"
                alt="Bio"
                fill
                className={`object-cover opacity-70 transition-all duration-500 ${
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
                src="/preaching-pictures/church 16.jpeg"
                alt="Vision"
                fill
                className={`object-cover opacity-70 transition-all duration-500 ${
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
                src="/preaching-pictures/com.jpeg"
                alt="Mission"
                fill
                className={`object-cover opacity-70 transition-all duration-500 ${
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
      <section className="px-4 md:px-6 py-12 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 items-start">

          {/* Left intro */}
          <div className="col-span-1">
            <h2 className="text-3xl md:text-5xl font-serif font-light leading-tight mb-6 md:mb-8 text-slate-900">
              Communities<br />of Practice
            </h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed max-w-xs">
              These communities shape and sustain Robert's ministry — youth organizing,
              prayer ministry, pastoral leadership, and ecological stewardship. He serves,
              learns, and partners with them to bring practical care, education, and hope.
            </p>
          </div>

          {/* Harbor */}
          <div className="col-span-1">
            <div className="mb-4 md:mb-6 bg-slate-700 p-4 rounded-sm shadow-lg items-center flex justify-center">
              <Image src="/pensa.png" alt="Harbor" width={140} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Congregated here since 2017, serving across Media, Missions, Education,
              and Preaching. This community has been central to his pastoral and youth
              work, providing ongoing opportunities for formation and service.
            </p>
          </div>

          {/* National Youth Advocate Program */}
          <div className="col-span-1">
            <div className="mb-4 md:mb-6 bg-slate-700 p-4 rounded-sm shadow-lg">
              <Image src="/nyap-logo.avif" alt="National Youth Advocate Program" width={180} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Lead Educator since 2020 in the La Jornada Program, serving unaccompanied
              children and young people. His work here centers on education, care, and
              creating safe pathways for vulnerable youth.
            </p>
          </div>

          {/* Welcome Network */}
          <div className="col-span-1">
            <div className=" mb-4 md:mb-6 bg-slate-300 p-4 rounded-sm shadow-lg center flex items-center justify-center">
              <Image src="/new-alliances.webp" alt="The Welcome Network" width={160} height={60} className="object-contain"
              />
            </div>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Internship since 2024 as Coordinator of New Alliances, connecting churches,
              community partners, and newcomers to practical services and integration
              supports — work that complements his commitment to accompaniment and care.
            </p>
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  )
}

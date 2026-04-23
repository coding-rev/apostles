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

        {/* NEW BEST DESIGN 1 */}
        {/* 2. Formacion Intelectual */}
        
          <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
            <div className="mb-10">
            <h2 className="text-xl uppercase tracking-[0.1em] text-slate-900 mb-4 font-semibold">
              Academic Community at McCormick Theological Seminary
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-4xl text-sm md:text-base">
              This gallery highlights Robert’s meaningful interactions with students and professors at McCormick Theological Seminary, reflecting moments of learning, dialogue, collaboration, and shared theological exploration within the seminary community.
            </p>
          </div>
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div className="space-y-6 order-2 md:order-1">
                <h2 className="text-2xl md:text-4xl font-semibold">Pilgrimage in Faithfulness (PIF)</h2>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                  Participating in the "Pilgrimage in Faithfulness" course has been a transformative journey that deepened my understanding of Christian practices and their implications in a pluralistic world. Through critical examination and dialogue, I engaged with diverse theological perspectives, enhancing my appreciation for the interconnectedness within the Christian community. This course empowered me to critically assess major practices like baptism and communion, encouraging a reflective evaluation of my own religious heritage and its place within a broader theological context.
I selected the vocational statement as an artifact for my e-folio because it represents a pivotal element of my spiritual journey, capturing my evolving understanding of vocation and ministry. This artifact serves as a testament to my ongoing exploration of purpose, as I strive to live out my calling to the Glory of God.
The course has fostered significant growth in my theological insight, ministry skills, and spiritual formation, facilitating a deeper vocational understanding. By engaging with course materials and participating in communal worship and discussions, I developed a more nuanced perspective on the socio-political dimensions of Christian practices.
To enhance McCormick's programs, I suggest that McCormick continually make this course a foundation and one of the first courses for any master's level student to encounter. 
                </p>
                <button onClick={() => window.open("/pif-pdf.pdf", "_blank")} className="bg-slate-900 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded cursor-pointer">
                  Read more
                </button>
              </div>
              <div className="relative h-[400px] md:h-[550px] rounded-sm overflow-hidden shadow-2xl order-1 md:order-2">
                <Image 
                  src="/rob-and-prez.jpeg" 
                  alt="Formacion Intelectual"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </section>
  
          {/* 3. Formacion Vocacional */}
          <section className="py-12 md:py-24 px-6 bg-slate-50">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div className="relative h-[400px] md:h-[550px] rounded-sm overflow-hidden shadow-2xl">
                <Image 
                  src="/ethics-class.jpeg" 
                  alt="Vocacional Formation"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                
              </div>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-semibold">Introduction to Christian Theology</h2>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">
Reflecting on the Introduction to Theology course at McCormick Theological Seminary, I experienced significant growth in both my theological understanding and personal faith. The course's constructive and cross-cultural approach provided a robust framework to explore Christian doctrines, particularly the Trinity, which is central to my belief system.
Choosing the statement of faith as an artifact for my e-folio was intentional. It allowed me to boldly declare and affirm my belief in the Trinity, grounding my theological reflections in this core doctrine. This exercise not only enhanced my ability to articulate my faith coherently but also deepened my vocational understanding as a future leader in ministry.
Throughout the course, I developed critical thinking skills, learning to engage with diverse theological perspectives and construct well-informed interpretations. The curriculum's emphasis on contextual theology equipped me to address contemporary issues within church and society, fostering an inclusive and ecumenical outlook.
                </p>
                <button onClick={() => window.open("/theology.pdf", "_blank")} className="bg-slate-900 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded cursor-pointer">
                  Read more
                </button>
              </div>
            </div>
          </section>

           <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div className="space-y-6 order-2 md:order-1">
                <h2 className="text-2xl md:text-4xl font-semibold">Introduction to Biblical Studies (IBS)</h2>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">
As I reflect on the Introduction to Biblical Studies (IBS) course at McCormick Theological Seminary, I recognize a profound growth in my understanding of biblical exegesis and hermeneutics. The course's focus on becoming better readers and interpreters of the Bible has been pivotal in aligning with the program's learning outcomes, particularly in fostering critical thinking and cross-cultural competence.
Choosing the IBS final essay as an artifact for my e-folio was deliberate. It represents the discipline I developed to engage deeply with biblical texts, remaining faithful to their contexts while applying them to contemporary issues. This discipline is essential for accurate biblical exegesis, ensuring that my preaching and teaching are both relevant and transformative.
Through this course, I've significantly enhanced my skills in constructing theologically meaningful interpretations that resonate with diverse audiences. The emphasis on understanding both ancient and modern social contexts has enriched my vocational understanding, equipping me to lead just and sustainable communities through informed biblical interpretation.
Spiritually, the course has deepened my commitment to stay within the text, grounding my ministry in scriptural integrity. This foundation supports my pursuit of just leadership and pastoral imagination.
To further enhance McCormick's programs, I suggest incorporating MORE opportunities for practical application of exegetical skills in diverse community settings.
                </p>
                <button  onClick={() => window.open("/ibs-pdf.pdf", "_blank")} className="bg-slate-900 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded cursor-pointer">
                  Read more
                </button>
              </div>
              <div className="relative h-[400px] md:h-[600px] rounded-sm overflow-hidden shadow-2xl order-1 md:order-2">
                <Image 
                  src="/rob-in-library.jpeg" 
                  alt="#"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                
              </div>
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
import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

export default function About() {
  return (
    <div className="bg-[#0f172a] text-white min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-1 bg-gradient-to-r from-[#0e1a28] to-[#0b1622]">
        {/* 1. Hero Section with Background */}
        <section className="py-4 md:py-8 px-4 md:px-0">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[150px] md:h-[200px] lg:h-[240px] w-full flex items-center justify-center overflow-hidden rounded-sm shadow-2xl bg-black">

              {/* Background Image – fully visible */}
              <Image
                src="/preaching-pictures/church 19.jpeg"
                alt="My Journey Background"
                fill
                priority
                className="object-cover"
              />
              {/* Hero Text */}
              <div className="relative z-20 text-center">
                <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight text-slate-600">
                  My Journey: From Theology to Vocational Calling
                </h1>
              </div>

            </div>
          </div>
        </section>

        {/* 2. Ikigai Section */}
        <section className="py-12 md:py-20 px-4 md:px-6 max-w-7xl mx-auto bg-gradient-to-r from-[#0e1a28] to-[#0b1622]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 items-center text-xs md:text-sm leading-relaxed text-slate-300">
            {/* Left Column */}
            <div className="text-right font-bold space-y-6">
              <p>
                My time at McCormick has been transformative, deeply impacting my well-being, 
                ministerial focus, and the importance of building community.
                My time at McCormick has been transformative, deeply impacting my well-being, 
                ministerial focus, and the importance of building community.
              </p>
              <p>
                My ministry evolved towards social work and advocacy for the migrant and refugee community.
                My ministry evolved towards social work and advocacy for the migrant and refugee community.
              </p>
            </div>

            {/* Middle Column: Ikigai Diagram */}
            <div className="flex justify-center">
              <div className="relative w-90 h-90">
                <Image 
                  src="/ikigai-diagram.avif" 
                  alt="Ikigai Diagram"
                  width={320}
                  height={320}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="text-left space-y-6">
              <p className="font-bold text-white italic">
                IKIGAI is a Japanese concept that describes the intersection of four key elements: what you love, 
                what the world needs, what you can obtain, and what you are good at.
              </p>
              <p>
                My mission is to serve migrant and Latin communities, providing them with spiritual 
                and emotional support, defending their rights with compassion.
                My mission is to serve migrant and Latin communities, providing them with spiritual 
                and emotional support, defending their rights with compassion.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Vocation Video Grid Section */}
        <section className="py-6 bg-gradient-to-r from-[#0e1a28] to-[#0b1622] px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-16 text-slate-500">
              Ways I’ve Responded to My calling
            </h2>

            <div className="space-y-12 md:space-y-20">

              {/* Row 1: Predicación (VIDEOS) */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                <div className="md:col-span-3 grid grid-cols-3 gap-4">
                  {[
                    "https://www.youtube.com/embed/C_G1iZSUU2g?si=v0we64VqheYJeKti",
                    "https://www.youtube.com/embed/wqPgoNBtOlA?si=uXFk62pfZMUTnS16",
                    "https://www.youtube.com/embed/xuIDpSutdbs?si=uKsYfr1sf2ElSk9_",
                  ].map((src, i) => (
                    <div
                      key={i}
                      className="aspect-video bg-slate-800 rounded-lg overflow-hidden"
                    >
                      <iframe
                        className="w-full h-full"
                        src={src}
                        title={`Predicación ${i + 1}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ))}
                </div>

                <div className="text-slate-400 text-sm">
                  <p>
                    <span className="text-white font-bold">In preaching</span>, my
                    theological studies have helped me improve my approach, allowing me
                    to address contemporary topics responsibly.
                    <span className="text-white font-bold">In preaching</span>, my
                    theological studies have helped me improve my approach, allowing me
                    to address contemporary topics responsibly.
                  </p>
                </div>
              </div>

              {/* Row 2: Misiones (IMAGES – unchanged) */}
              <div className="grid md:grid-cols-4 gap-6 items-center">
                <div className="md:col-span-3 grid grid-cols-3 gap-4">
                  {["/preaching-pictures/church 22.jpeg", "/preaching-pictures/church 3.jpeg", "/preaching-pictures/church 4.jpeg"].map(
                    (src, i) => (
                      <div
                        key={i}
                        className="aspect-video bg-slate-800 rounded-lg relative overflow-hidden"
                      >
                        <Image src={src} alt="Mission" fill className="object-cover"
                        />
                      </div>
                    )
                  )}
                </div>

                <div className="text-slate-400 text-sm">
                  <p>
                    My experience in <span className="text-white font-bold">missions</span>{" "}
                    has been crucial in my vocational development. I have worked in Guatemala,
                    Honduras and India.
                    My experience in <span className="text-white font-bold">missions</span>{" "}
                    has been crucial in my vocational development. I have worked in Ghana,
                    uk and kumasi-Ghana.
                  </p>
                </div>
              </div>

              {/* Row 3: Música (VIDEOS) */}
              <div className="grid md:grid-cols-4 gap-8 items-center">
                <div className="md:col-span-3 grid grid-cols-3 gap-6">
                  {[
                    "https://www.youtube.com/embed/C_G1iZSUU2g?si=v0we64VqheYJeKti",
                    "https://www.youtube.com/embed/wqPgoNBtOlA?si=uXFk62pfZMUTnS16",
                    "https://www.youtube.com/embed/xuIDpSutdbs?si=uKsYfr1sf2ElSk9_", 
                  ].map((src, i) => (
                    <div
                      key={i}
                      className="aspect-video bg-slate-800 rounded-lg overflow-hidden"
                    >
                      <iframe
                        className="w-full h-full"
                        src={src}
                        title={`Música ${i + 1}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ))}
                </div>

                <div className="text-slate-400 text-md">
                  <p>
                    <span className="text-white font-bold">Music</span> has been another
                    way I have responded to my vocation. Under the stage name
                    MC ZBL, I have created songs like <em>Pure Grace</em>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
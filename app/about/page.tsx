import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

export default function About() {
  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-1 bg-white">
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent z-10" />
              {/* Hero Text */}
              <div className="relative z-20 text-center">
                <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white">
                  My Journey: From Theology to Vocational Calling
                </h1>
              </div>

            </div>
          </div>
        </section>

        {/* 2. Formation & Calling Section */}
        <section className="py-12 md:py-20 px-4 md:px-6 max-w-7xl mx-auto bg-slate-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 items-center text-xs md:text-sm leading-relaxed text-slate-600">
            {/* Left Column */}
            <div className="text-right font-bold space-y-6">
              <p className = "text-slate-900 italic">
                Robert's time at McCormick has been deeply formative, shaping his pastoral
                sensibilities, theological outlook, and commitment to community-centered
                ministry. Theological study has strengthened his emphasis on prayer,
                pastoral care, and education as pathways to holistic restoration.
              </p>
              <p className="text-slate-900 italic">
                Rooted in a childhood in a deprived Ghanaian village and inspired by his
                mother Kate, Robert's vocation centers on youth empowerment, advocacy,
                and ecological stewardship, together with hands-on ministry leadership.
              </p>
            </div>

            {/* Middle Column: Formation Diagram */}
            <div className="flex justify-center">
              <div className="relative w-90 h-90">
                <Image 
                  src="/preaching-pictures/rbt2.PNG" 
                  alt="Formation diagram"
                  width={320}
                  height={320}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className=" font-bold text-left space-y-6">
                  <p className="text-slate-900 italic">
                    Core commitments: Prayer, Youth Empowerment, Education, Pastoral Care,
                and Environmental Reclamation.
              </p>
              <p className=" text-slate-900 italic">
                His mission is to serve migrant and Latin communities with practical
                care and advocacy, while bringing strategic insight to environmental
                stewardship and community restoration both in Ghana and wherever he serves.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Vocation Video Grid Section */}
        <section className="py-6 bg-white gradient-to-r from-[#0e1a28] to-[#0b1622] px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-16 text-slate-900">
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

                <div className="text-slate-600 text-sm">
                  <p>
                    <span className="text-slate-900 font-bold">In preaching</span>, Robert
                    combines theological formation from McCormick with pastoral
                    experience in Ghana and Chicago. His sermons emphasize prayer,
                    pastoral care, youth formation, and social concern — shaped by
                    roles such as pastor at Solid Rock Baptist Church and minister at
                    Liberty Baptist Church of Chicago.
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

                <div className="text-slate-600 text-sm">
                  <p>
                    Robert's <span className="text-slate-900 font-bold">missions</span> and
                    ministry leadership began in Ghana — founding the Spiritlife Gospel
                    Movement, serving under the Ghana Baptist Convention, and leading
                    youth missions and prayer groups. His work centers on youth
                    empowerment, education, and community restoration both in Ghana
                    and in the United States.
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

                <div className="text-slate-600 text-md">
                  <p>
                    <span className="text-slate-900 font-bold">Worship and prayer ministry</span>
                    are central tools for healing and formation in Robert's work. He uses
                    music, communal prayer, and youth organizing to foster recovery,
                    spiritual growth, and community resilience, and integrates
                    environmental stewardship into pastoral practice.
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
import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import Link from "next/link"

const artifacts = [
  {
    slug: "como-estudiar-la-biblia",
    img: "/artifact-1.avif",
    title: "Ensayo sobre 'Como estudiar la Biblia' de Alicia Vargas - (LBPC)",
    desc: "Ante la extrema socialización de la Biblia, por la que se ha deshumanizado su mensaje y se ha...",
    date: "Mar 20, 2025",
    readTime: "8 min read",
    stats: { views: 245, comments: 12, likes: 38 }
  },
  {
    slug: "teologia-latinx",
    img: "/artifact-2.avif",
    title: "Importancia de la Teología Latinxs (TALL)",
    desc: "En el marco de nuestros estudios sobre la teología latinx, hemos estudiado las migraciones hacia los...",
    date: "Mar 15, 2025",
    readTime: "10 min read",
    stats: { views: 512, comments: 28, likes: 94 }
  },
  {
    slug: "un-partido-de-barrio",
    img: "/artifact-3.avif",
    title: "'Un Partido de Barrio' - Declaración Vocacional Revisada (PIF)",
    desc: "Este proyecto de integración fe representa una reflexión profunda sobre mi vocación ministerial...",
    date: "Mar 10, 2025",
    readTime: "7 min read",
    stats: { views: 189, comments: 8, likes: 45 }
  },
  {
    slug: "espiritu-libertador",
    img: "/artifact-4.avif",
    title: "Reseña de 'El Espíritu Libertador' de Eldin Villafañe - (TAHII)",
    desc: "En el marco de nuestros estudios sobre la historia del cristianismo y el desarrollo de su pensamiento teológico...",
    date: "Mar 5, 2025",
    readTime: "9 min read",
    stats: { views: 267, comments: 15, likes: 62 }
  }
]

export default function BlogPage() {
  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Posts</h1>
            <p className="text-slate-600 text-lg">Exploración teológica y reflexión académica sobre fe, ministerio y justicia social</p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-16 md:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {artifacts.map((post) => (
                <Link key={post.slug} href={`/huella-academica/artifact/${post.slug}`}>
                  <article className="group cursor-pointer overflow-hidden shadow hover:shadow-lg transition-all duration-300 flex flex-col h-full bg-white border border-slate-200 hover:border-slate-300">
                    {/* Featured Image */}
                    <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={post.img}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      {/* Meta */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-blue-600 overflow-hidden flex-shrink-0 relative">
                          <Image src="/profile-mini.avif" alt="Daniel Soto" fill className="object-cover" />
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900">Daniel Soto</p>
                          <p className="text-slate-500 text-xs">{post.date} · {post.readTime}</p>
                        </div>
                      </div>

                      {/* Title */}
                      <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors leading-tight">
                        {post.title}
                      </h2>

                      {/* Description */}
                      <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                        {post.desc}
                      </p>

                      {/* Stats */}
                      <div className="pt-6 border-t border-slate-200 flex justify-between items-center text-slate-500 text-sm">
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1">👁 {post.stats.views}</span>
                          <span className="flex items-center gap-1">💬 {post.stats.comments}</span>
                        </div>
                        <span className="text-red-500">❤️ {post.stats.likes}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { read } from "fs"

const artifacts = [
  {
    slug: "be-wise-nuggets",
    img : "/persistent-prayer.jpg",
    title: "Could Prayer Be the Believer’s End-Time Survival Strategy?",
    desc: "In uncertain times, believers often ask: How should we live faithfully in a troubled world? One answer repeatedly echoed in Scripture is prayer. The Lord Jesus Himself modeled a life centered on communion with God, rising early to pray as recorded in Gospel of Mark 1:35. His disciples...",
    stats: { views: 5, comments: 0 },
    date: "June 01, 2025",
    readTime: "10 min read",
  },
  {
    slug: "embracing-stewardship",
    img : "/environmental.jpg",
    title: "Embracing Stewardship: A Call to Action for Environmental Care in Ghana",
    desc: "Many of us are familiar with the biblical call to 'dominate the earth,' but do we truly understand what that means? Instead of seeing dominion as a license for exploitation, it should be viewed as a profound responsibility to nurture and protect the environment.  What if our dominion over the earth is, in fact, a call to stewardship?  This perspective shifts our focus from exploitation to...",
    stats: { views: 5, comments: 0 },
    date: "Auguest 18, 2025",
    readTime: "08 min read",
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
            <p className="text-slate-600 text-lg">Theological exploration and academic reflection on faith, ministry, and social justice</p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-16 md:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {artifacts.map((post) => (
                <Link key={post.slug} href={`/footprint/artifact/${post.slug}`}>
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
                          <Image src="/homepage/Bob_ori_1.png" alt="Daniel Soto" fill className="object-cover" />
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900">Robert Junior Owusu</p>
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

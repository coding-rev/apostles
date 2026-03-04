import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Heart, MessageCircle, Share2 } from "lucide-react"
import FacebookIcon from "@/components/icons/FacebookIcon"
import XIcon from "@/components/icons/XIcon"
import LinkedInIcon from "@/components/icons/LinkedInIcon"
import TikTokIcon from "@/components/icons/TikTokIcon"
import InstagramIcon from "@/components/icons/InstagramIcon"

const artifacts = {
  "como-estudiar-la-biblia": {
    title: "Essay on 'How to Study the Bible' by Alicia Vargas - (LBPC)",
    author: "Robert Junior Owusu",
    date: "Mar 20, 2025",
    readTime: "8 min read",
    img: "/preaching-pictures/church 1.jpeg",
    content: `Given the extreme socialization of the Bible, through which its message has been dehumanized and subordinated to political and ideological interests, it is necessary for us as theology students to pause and reflect on how we read the Bible.

In the context of our Cultural Perspective Biblical Reading (LBPC) class, we have had the opportunity to delve into hermeneutical methods that allow us to access the scriptures in a more critical and contextualized way.

Alicia Vargas, in her essay "How to Study the Bible", presents an approach that goes beyond superficial reading, inviting us to consider the social, political, and economic contexts in which these texts were written.

The importance of this type of approach lies in that it allows us to:

1. **Decolonize our reading**: Recognize that many biblical interpretations have been used to justify oppressive systems against marginalized communities, especially Latinx communities.

2. **Contextualize God's word**: Understand that the Bible is not a timeless document, but a text that must be read in dialogue with concrete realities.

3. **Recover silenced voices**: Through Latin and feminist hermeneutics, we can rescue the perspectives of those who have historically been excluded from biblical interpretation.

In conclusion, studying the Bible in a critical and contextualized way is essential for those of us committed to prophetic ministry and social justice.`,
    stats: { views: 245, comments: 12, likes: 38 },
  },
  "teologia-latinx": {
    title: "Importance of Latinx Theology (TALL)",
    author: "Robert Junior Owusu",
    date: "Mar 15, 2025",
    readTime: "10 min read",
    img: "/preaching-pictures/church 17.jpeg",
    content: `Latinx theology emerges as a prophetic response to the specific realities of Latin and Latin American communities in contexts of migration, marginalization, and the search for justice.

In the context of our studies on Latinx theology, we have studied migrations to the United States, the challenges our communities face, and how faith can be a source of resistance and hope.

The importance of Latinx Theology (TALL) lies in its ability to articulate a theological vision that is:

**Contextual**: Born from the concrete realities of our communities
**Prophetic**: That critiques structures of injustice
**Liberating**: That offers paths toward dignity and justice

Currently, Latinx Theology is more important than ever. Migrant and Latin communities face unprecedented challenges: discriminatory policies, xenophobic violence, labor exploitation, and limited access to basic services.

From faith, we can articulate a response that is not only resistance, but also the construction of alternatives. Latinx Theology teaches us that the God of the Bible is a God of the oppressed, who identifies with the poor and marginalized.

Conclusion

Latinx Theology is an invitation to reimagine our ministerial commitment from the specific realities of our communities. It is not a theology of luxury, but a theology of necessity and hope.`,
    stats: { views: 512, comments: 28, likes: 94 },
  },
  "un-partido-de-barrio": {
    title: "'A Neighborhood Party' - Revised Vocational Declaration (PIF)",
    author: "Robert Junior Owusu",
    date: "Mar 10, 2025",
    readTime: "7 min read",
    img: "/preaching-pictures/church 3.jpeg",
    content: `This faith integration project (PIF) represents a deep reflection on my ministerial vocation in the context of urban Latin communities.

The title "A Neighborhood Party" evokes the experience of growing up in a neighborhood, where soccer was not just a game, but a space for community, identity, and resistance.

Knowing different visions about what the Bible, vocation, baptism, and Eucharist have to tell us about community life has been fundamental in my formation.

Through this PIF, I have explored:

- Ecclesiology in marginal urban contexts
- The prophetic role of the church in social transformation
- Liturgy as a political act of resistance
- Spirituality as the foundation of community organization

My vocation revolves around the question: How can the church be a community that celebrates, denounces, and announces a different world in contexts of oppression?

This project is a testimony of my commitment to the communities I serve and a record of my theological and spiritual growth.`,
    stats: { views: 189, comments: 8, likes: 45 },
  },
  "espiritu-libertador": {
    title: "Review of 'The Liberating Spirit' by Eldin Villafañe - (TAHII)",
    author: "Robert Junior Owusu",
    date: "Mar 5, 2025",
    readTime: "9 min read",
    img: "/preaching-pictures/church 14.jpeg",
    content: `In the context of our studies on the history of Christianity and the development of its theological thought, we have had the opportunity to read and reflect on "The Liberating Spirit" by Eldin Villafañe.

This work is fundamental to understanding how the Holy Spirit has acted throughout the history of the church, especially in contexts of social transformation and liberation.

Villafañe presents us with a theology of the Holy Spirit that is:

**Prophetic**: The Spirit calls us to denounce injustices
**Liberating**: The Spirit empowers us for transformation
**Communal**: The Spirit gathers us in a community of resistance

The importance of this work lies in its ability to connect the Pentecostal tradition with liberation theology, showing how these two theological currents can dialogue and enrich each other.

For Latinx communities, this reflection is especially relevant. Pentecostalism has been a powerful force in our communities, but it has often been misinterpreted as an apolitical force. Villafañe helps us recover the prophetic dimension of Latin Pentecostalism.

Conclusion

"The Liberating Spirit" is an invitation to discover how the Holy Spirit continues to act in history, driving us toward justice and liberation.`,
    stats: { views: 267, comments: 15, likes: 62 },
  },
}

export default async function ArtifactDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const artifact = artifacts[slug as keyof typeof artifacts]

  if (!artifact) {
    return (
      <div className="bg-white text-slate-900 min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Post not found</h1>
          <Link href="/huella-academica/blog" className="text-blue-600 hover:text-blue-700">
            ← Back to All Posts
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full">
        {/* Navigation */}
        <div className="max-w-3xl mx-auto px-4 py-8">
          <Link href="/huella-academica/blog" className="text-sm text-slate-600 hover:text-blue-700 flex items-center gap-2">
            All Posts
          </Link>
        </div>

        {/* Article Container */}
        <article className="max-w-3xl mx-auto px-4 mb-16">
          {/* Author Info */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-600 overflow-hidden relative flex-shrink-0">
              <Image src="/homepage/Bob_ori_1.png" alt="Robert Junior Owusu" fill className="object-cover" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">{artifact.author}</p>
              <p className="text-sm text-slate-500">{artifact.date} · {artifact.readTime}</p>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
            {artifact.title}
          </h1>

          {/* Featured Image */}
          <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
              src={artifact.img}
              alt={artifact.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            {artifact.content.split('\n\n').map((paragraph, idx) => {
              // Check if it's a highlighted quote
              if (paragraph.includes('La teología normativa') || paragraph.includes('Lorem ipsum')) {
                return (
                  <blockquote
                    key={idx}
                    className="border-l-4 border-orange-500 pl-6 py-4 my-8 text-slate-700 italic bg-slate-50 rounded-r"
                  >
                    {paragraph}
                  </blockquote>
                )
              }

              return (
                <p key={idx} className="text-slate-700 leading-relaxed mb-6">
                  {paragraph}
                </p>
              )
            })}
          </div>

          {/* Social Actions */}
          <div className="border-y border-slate-200 py-6 mb-12 flex items-center justify-between">
            <div className="flex gap-8">
              {/* Facebook */}
              <button className="flex items-center gap-2 text-slate-600 hover:text-blue-700 transition-colors text-sm">
                <FacebookIcon className="w-5 h-5" />
              </button>

              {/* X */}
              <button className="flex items-center gap-2 text-slate-600 hover:text-black transition-colors text-sm">
                <XIcon className="w-4.5 h-4.5" />
              </button>

              {/* LinkedIn */}
              <button className="flex items-center gap-2 text-slate-600 hover:text-blue-700 transition-colors text-sm">
                <LinkedInIcon className="w-4 h-4" />
              </button>
            </div>
          </div>


          {/* Social Actions */}
          <div className=" border-slate-200 mb-12 flex items-center justify-between">
            <div className="flex gap-8">
              <button className="flex items-center gap-2 text-slate-600 hover:text-red-500 transition-colors group text-sm">
                <Heart size={20} className="group-hover:fill-current" />
                <span>{artifact.stats.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-slate-600 hover:text-blue-500 transition-colors text-sm">
                <MessageCircle size={20} />
                <span>{artifact.stats.comments}</span>
              </button>
            </div>
            {/* <button className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Share2 size={20} />
            </button> */}
          </div>
        </article>

        {/* Recent Posts */}
        <section className="bg-slate-50 py-16 mb-12">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-bold text-slate-900">Recent Posts</h2>
              <Link href="/huella-academica/blog" className="text-sm text-slate-600 hover:text-blue-700">
                See All
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.entries(artifacts)
                .filter(([artSlug]) => artSlug !== slug)
                .slice(0, 3)
                .map(([artSlug, post]) => (
                  <Link key={artSlug} href={`/huella-academica/artifact/${artSlug}`}>
                    <div className="group cursor-pointer overflow-hidden bg-white rounded-lg shadow hover:shadow-lg transition-all">
                      <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                        <Image
                          src={post.img}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-slate-900 text-sm leading-snug mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-slate-500 text-xs mb-4">
                          {post.date}
                        </p>
                        <div className="pt-4 border-t border-slate-200 flex gap-4 text-slate-500 text-xs">
                          <span>👁 {post.stats.views}</span>
                          <span>💬 {post.stats.comments}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* Comments Section */}
        <section className="max-w-3xl mx-auto px-4 pb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Comments</h2>
          <div className="border border-slate-200 rounded-lg p-6">
            <textarea
              placeholder="Share a comment..."
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
            />
            <div className="mt-4 flex justify-end gap-3">
              <button className="px-6 py-2 text-slate-600 hover:text-slate-900 text-sm">
                Cancel
              </button>
              <button className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm">
                Post Comment
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
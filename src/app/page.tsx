import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-28 px-4 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Ideas Worth Sharing</h1>
        <p className="text-xl text-indigo-100 mb-8 max-w-xl mx-auto">Discover articles on tech, design, and trends — written by passionate creators.</p>
        <Link href="/items" className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-full hover:bg-indigo-50 transition">Explore Blog →</Link>
      </section>

      {/* Featured Posts */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Featured Posts</h2>
        <p className="text-gray-500 text-center mb-10">Hand-picked articles for you</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.id} href={`/items/${p.id}`} className="group border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
              <img src={p.imageUrl} alt={p.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-4">
                <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">{p.category}</span>
                <h3 className="font-bold text-gray-800 mt-2 mb-1">{p.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{p.shortDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Browse Categories</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Tech", "Design", "Trends", "Lifestyle", "Career"].map((cat) => (
              <Link key={cat} href={`/items?category=${cat}`} className="bg-white border px-6 py-3 rounded-full text-gray-700 font-medium hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition shadow-sm">
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Odyssey */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Why Odyssey?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "📝", title: "Quality Content", desc: "Carefully written posts by experienced authors in their fields." },
            { icon: "🔍", title: "Easy to Search", desc: "Find exactly what you need with powerful filters and search." },
            { icon: "🚀", title: "Always Fresh", desc: "New articles published regularly to keep you up to date." },
          ].map((f) => (
            <div key={f.title} className="text-center border rounded-xl p-6 hover:shadow-md transition">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-indigo-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">What Readers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { quote: "Odyssey changed how I learn about tech. Clear, concise, and always relevant.", name: "Sarah K.", role: "Frontend Developer" },
              { quote: "The design articles here are truly top-notch. I share them with my whole team!", name: "James T.", role: "Product Designer" },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm text-left">
                <p className="text-gray-600 italic mb-4">&quot;{t.quote}&quot;</p>
                <div className="font-bold text-gray-800">{t.name}</div>
                <div className="text-sm text-gray-400">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-indigo-600 text-white text-center py-16 px-4">
        <h2 className="text-3xl font-bold mb-3">Start Reading Today</h2>
        <p className="text-indigo-100 mb-6">Join hundreds of readers who learn something new every week.</p>
        <Link href="/register" className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-full hover:bg-indigo-50 transition">Get Started Free</Link>
      </section>
    </div>
  );
}
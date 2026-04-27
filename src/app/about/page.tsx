export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">About Odyssey</h1>
      <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800" alt="about" className="w-full h-64 object-cover rounded-xl mb-8" />
      <p className="text-lg text-gray-600 leading-relaxed mb-4">
        Odyssey is a modern blogging platform where curious minds come to read, share, and grow. We believe great ideas deserve great writing — and great writing deserves a great home.
      </p>
      <p className="text-gray-500 leading-relaxed">
        Our mission is simple: connect readers with high-quality articles on technology, design, career growth, and life. Whether you&apos;re a seasoned developer or just starting out, there&apos;s something here for you.
      </p>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[{ n: "6+", l: "Articles" }, { n: "3+", l: "Categories" }, { n: "100%", l: "Free to Read" }].map((s) => (
          <div key={s.l} className="bg-indigo-50 rounded-xl py-6">
            <div className="text-3xl font-extrabold text-indigo-600">{s.n}</div>
            <div className="text-gray-600 mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
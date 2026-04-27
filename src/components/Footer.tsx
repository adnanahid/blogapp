import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">✍️ Odyssey</h3>
          <p className="text-sm">A modern blog platform for curious minds.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/items" className="hover:text-white">Blog</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/login" className="hover:text-white">Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Social</h4>
          <div className="flex gap-3 text-xl">
            <a href="#" className="hover:text-white">🐦</a>
            <a href="#" className="hover:text-white">💼</a>
            <a href="#" className="hover:text-white">🐙</a>
          </div>
        </div>
      </div>
      <div className="text-center mt-8 text-xs border-t border-gray-700 pt-6">
        © {new Date().getFullYear()} Odyssey Blog. All rights reserved.
      </div>
    </footer>
  );
}
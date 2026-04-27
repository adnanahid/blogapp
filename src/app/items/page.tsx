"use client";
import { useState } from "react";
import Link from "next/link";
import { getPosts, Post } from "@/lib/posts";
import { useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ItemsPage() {
  const [posts] = useState<Post[]>(() => getPosts());
  const [search, setSearch] = useState("");
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "";

  const categories = ["All", "Tech", "Design", "Trends", "Lifestyle", "Career"];

  const filtered = posts.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDesc.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      !category || category === "All" ? true : p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">All Posts</h1>
        <p className="text-gray-500 mb-8">Browse all articles</p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select
            value={category}
            onChange={() => {}}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {categories.map((c) => (
              <option key={c} value={c === "All" ? "" : c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="text-gray-500 text-center py-20">No posts found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition group"
              >
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-4">
                  <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
                    {p.category}
                  </span>
                  <h2 className="font-bold text-gray-800 mt-2 mb-1">
                    {p.title}
                  </h2>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {p.shortDesc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{p.date}</span>
                    <Link
                      href={`/items/${p.id}`}
                      className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}

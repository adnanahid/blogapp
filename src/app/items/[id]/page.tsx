"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const post = getPost(id);
  const related = post
    ? getPosts()
        .filter((r) => r.category === post.category && r.id !== post.id)
        .slice(0, 3)
    : [];

  useEffect(() => {
    if (!post) router.push("/items");
  }, [post, router]);

  if (!post)
    return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <button
          onClick={() => router.push("/items")}
          className="text-indigo-600 hover:underline mb-6 flex items-center gap-1"
        >
          ← Back to Blog
        </button>
        <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
          {post.category}
        </span>
        <h1 className="text-4xl font-bold text-gray-800 mt-3 mb-2">
          {post.title}
        </h1>
        <p className="text-sm text-gray-400 mb-6">
          By {post.author} · {post.date}
        </p>
        <Image
          src={post.imageUrl}
          alt={post.title}
          width={800}
          height={400}
          className="w-full h-64 object-cover rounded-xl mb-8"
        />
        <p className="text-gray-700 leading-relaxed text-lg">{post.fullDesc}</p>

        <div className="mt-8 p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-bold text-gray-700 mb-2">Post Info</h3>
          <p className="text-sm text-gray-500">Category: {post.category}</p>
          <p className="text-sm text-gray-500">Published: {post.date}</p>
          <p className="text-sm text-gray-500">Author: {post.author}</p>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Related Posts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/items/${r.id}`}
                  className="border rounded-xl overflow-hidden hover:shadow-md transition"
                >
                  <Image
                    src={r.imageUrl}
                    alt={r.title}
                    className="w-full h-28 object-cover"
                    width={300}
                    height={100}
                  />
                  <div className="p-3">
                    <h4 className="font-semibold text-sm text-gray-800">
                      {r.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}

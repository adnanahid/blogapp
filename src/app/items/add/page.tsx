"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { addPost } from "@/lib/posts";
import toast from "react-hot-toast";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AddPost() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    shortDesc: "",
    fullDesc: "",
    category: "Tech",
    imageUrl: "",
    author: "",
  });
  const authorName = user?.displayName || user?.email || "Anonymous";

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPost({ ...form, author: form.author || authorName });
    toast.success("Post published!");
    router.push("/items/manage");
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Add New Post</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            {
              label: "Title",
              key: "title",
              type: "text",
              placeholder: "Post title...",
            },
            {
              label: "Short Description",
              key: "shortDesc",
              type: "text",
              placeholder: "One-line summary...",
            },
            {
              label: "Image URL",
              key: "imageUrl",
              type: "url",
              placeholder: "https://...",
            },
            {
              label: "Author",
              key: "author",
              type: "text",
              placeholder: "Your name...",
            },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>
              <input
                type={type}
                placeholder={placeholder}
                value={
                  key === "author"
                    ? form.author || authorName
                    : form[key as keyof typeof form]
                }
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                required
                className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {["Tech", "Design", "Trends", "Lifestyle", "Career"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Description
            </label>
            <textarea
              placeholder="Write the full post content here..."
              value={form.fullDesc}
              onChange={(e) => setForm({ ...form, fullDesc: e.target.value })}
              required
              rows={6}
              className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Publish Post
          </button>
        </form>
      </div>
    </ProtectedRoute>
  );
}

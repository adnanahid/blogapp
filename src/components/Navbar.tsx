"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-indigo-600">
          ✍️ Odyssey
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>
          <Link href="/items" className="hover:text-indigo-600">
            Blog
          </Link>
          <Link href="/about" className="hover:text-indigo-600">
            About
          </Link>
          <Link href="/items#contact" className="hover:text-indigo-600">
            Contact
          </Link>
        </div>

        {/* Auth */}
        {/* Auth */}
        <div className="hidden md:flex items-center gap-3">
          {loading ? (
            // Show a small placeholder or nothing while checking auth status
            <div className="w-8 h-8 animate-pulse bg-gray-200 rounded-full" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
              >
                <Image
                  src={
                    user.photoURL ||
                    `https://ui-avatars.com/api/?name=${user.email}`
                  }
                  className="w-8 h-8 rounded-full"
                  alt="avatar"
                  width={32}
                  height={32}
                />
                <span className="hidden lg:inline truncate max-w-[120px]">
                  {user.displayName || user.email}
                </span>
                <span>▾</span>
              </button>
              {/* Dropdown Menu Code remains the same... */}
              {dropOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-1 text-sm">
                  <p className="px-4 py-2 text-gray-500 truncate">
                    {user.email}
                  </p>
                  <hr />
                  <Link
                    href="/items/add"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setDropOpen(false)}
                  >
                    Add Post
                  </Link>
                  <Link
                    href="/items/manage"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setDropOpen(false)}
                  >
                    Manage Posts
                  </Link>
                  <hr />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-gray-600 hover:text-indigo-600"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="text-2xl">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm border-t bg-white">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-indigo-600"
          >
            Home
          </Link>
          <Link
            href="/items"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-indigo-600"
          >
            Blog
          </Link>
          <Link
            href="/about"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-indigo-600"
          >
            About
          </Link>
          {user ? (
            <>
              <Link
                href="/items/add"
                onClick={() => setMenuOpen(false)}
                className="py-1 hover:text-indigo-600"
              >
                Add Post
              </Link>
              <Link
                href="/items/manage"
                onClick={() => setMenuOpen(false)}
                className="py-1 hover:text-indigo-600"
              >
                Manage Posts
              </Link>
              <button onClick={handleLogout} className="text-left text-red-500">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="py-1"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="py-1"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

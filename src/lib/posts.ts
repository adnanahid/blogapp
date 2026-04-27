export interface Post {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  imageUrl: string;
  date: string;
  author: string;
}

const SEED: Post[] = [
  { id: "1", title: "Getting Started with Next.js", shortDesc: "Learn the basics of Next.js App Router.", fullDesc: "Next.js 14 introduces the App Router which uses React Server Components by default. This guide walks you through creating your first app, understanding layouts, and deploying to Vercel. You'll learn about file-based routing, data fetching patterns, and how to use client components when needed.", category: "Tech", imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600", date: "2025-01-15", author: "Alice" },
  { id: "2", title: "Mastering Tailwind CSS", shortDesc: "Utility-first CSS for rapid UI development.", fullDesc: "Tailwind CSS allows you to build modern websites without ever leaving your HTML. In this deep-dive, we explore responsive design, dark mode, custom themes, and component patterns. Stop writing custom CSS and embrace the utility-first workflow that thousands of developers love.", category: "Design", imageUrl: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600", date: "2025-02-10", author: "Bob" },
  { id: "3", title: "Firebase Authentication Guide", shortDesc: "Secure your app with Firebase Auth.", fullDesc: "Firebase Authentication provides backend services to help authenticate users. It supports email/password, phone numbers, and popular federated identity providers like Google. This tutorial covers setup, protecting routes, managing user sessions, and best practices for production apps.", category: "Tech", imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600", date: "2025-03-05", author: "Carol" },
  { id: "4", title: "The Art of Minimalist Design", shortDesc: "Less is more in modern UI design.", fullDesc: "Minimalist design removes the unnecessary so that the necessary may speak. This post covers whitespace, typography hierarchy, color theory, and why constraints lead to better creativity. We look at real-world examples from Apple, Linear, and Notion that prove simplicity converts.", category: "Design", imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600", date: "2025-03-20", author: "David" },
  { id: "5", title: "TypeScript Best Practices", shortDesc: "Write safer, cleaner TypeScript code.", fullDesc: "TypeScript catches bugs before they reach production. In this guide, we cover strict mode, utility types, generics, discriminated unions, and how to type your React components properly. Whether you're migrating a JavaScript project or starting fresh, these patterns will save you hours of debugging.", category: "Tech", imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600", date: "2025-04-01", author: "Emma" },
  { id: "6", title: "Building for the Web in 2025", shortDesc: "Trends shaping the future of web development.", fullDesc: "From edge computing and AI-assisted coding to WebAssembly and the resurgence of server-side rendering, 2025 is a pivotal year for the web. This post breaks down the most important trends, tools, and mindset shifts every developer needs to understand to stay relevant and productive.", category: "Trends", imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600", date: "2025-04-12", author: "Frank" },
];

function init() {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem("blog_posts")) {
    localStorage.setItem("blog_posts", JSON.stringify(SEED));
  }
}

export function getPosts(): Post[] {
  init();
  if (typeof window === "undefined") return SEED;
  return JSON.parse(localStorage.getItem("blog_posts") || "[]");
}

export function getPost(id: string): Post | undefined {
  return getPosts().find((p) => p.id === id);
}

export function addPost(post: Omit<Post, "id" | "date">): Post {
  const posts = getPosts();
  const newPost: Post = {
    ...post,
    id: Date.now().toString(),
    date: new Date().toISOString().split("T")[0],
  };
  localStorage.setItem("blog_posts", JSON.stringify([newPost, ...posts]));
  return newPost;
}

export function deletePost(id: string) {
  const posts = getPosts().filter((p) => p.id !== id);
  localStorage.setItem("blog_posts", JSON.stringify(posts));
}
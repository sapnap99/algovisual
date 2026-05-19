"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl">
      <div className="w-full max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            AlgoVisual
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              pathname === "/"
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            Home
          </Link>
          <Link
            href="/sorting"
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              pathname === "/sorting"
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            Sorting
          </Link>
          <Link
            href="/graph"
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              pathname === "/graph"
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            Graph
          </Link>
          <Link
            href="/tree"
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              pathname === "/tree"
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            Tree
          </Link>
          <Link
            href="/dp"
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              pathname === "/dp"
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            DP
          </Link>
          <Link
            href="/playground"
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              pathname === "/playground"
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            Playground
          </Link>
        </nav>
      </div>
    </header>
  );
}

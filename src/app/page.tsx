"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Eye,
  Code2,
  Layers,
  BarChart3,
  GitBranch,
  TreePine,
  Network,
  Search,
  Play,
} from "lucide-react";

const algorithmCategories = [
  {
    title: "Sorting",
    description: "Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, Radix, Counting, Bucket Sort",
    icon: BarChart3,
    href: "/sorting",
    available: true,
    gradient: "from-indigo-500 to-purple-600",
    count: 10,
  },
  {
    title: "Graph",
    description: "BFS, DFS, Dijkstra, A*, Bellman-Ford, Floyd-Warshall, Topological Sort",
    icon: GitBranch,
    href: "/graph",
    available: true,
    gradient: "from-emerald-500 to-teal-600",
    count: 7,
  },
  {
    title: "Tree",
    description: "BST, AVL, Red-Black Tree, B-Tree, Segment Tree, Trie, Union-Find",
    icon: TreePine,
    href: "/tree",
    available: true,
    gradient: "from-amber-500 to-orange-600",
    count: 7,
  },
  {
    title: "Dynamic Programming",
    description: "Fibonacci, Knapsack, LCS, LIS, Edit Distance, Coin Change, Matrix Chain",
    icon: Network,
    href: "/dp",
    available: true,
    gradient: "from-rose-500 to-pink-600",
    count: 7,
  },
  {
    title: "Searching",
    description: "Binary Search, Linear Search, Jump Search, Interpolation Search",
    icon: Search,
    href: "/sorting",
    available: true,
    gradient: "from-cyan-500 to-blue-600",
    count: 4,
  },
  {
    title: "Code Playground",
    description: "Write, edit, and run algorithm code with Monaco Editor",
    icon: Play,
    href: "/playground",
    available: true,
    gradient: "from-violet-500 to-fuchsia-600",
    count: 6,
  },
];

const features = [
  {
    icon: Eye,
    title: "Visual Learning",
    description:
      "Watch algorithms come to life with smooth, step-by-step animations.",
  },
  {
    icon: Zap,
    title: "Interactive Controls",
    description:
      "Play, pause, step through, and adjust speed to learn at your own pace.",
  },
  {
    icon: Code2,
    title: "Complexity Analysis",
    description:
      "See time and space complexity for every algorithm at a glance.",
  },
  {
    icon: Layers,
    title: "Multiple Algorithms",
    description:
      "Compare different algorithms side by side with the same input data.",
  },
];

const stats = [
  { label: "Algorithms", value: "40+" },
  { label: "Categories", value: "6" },
  { label: "Visualizations", value: "100+" },
  { label: "Languages", value: "JS" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.15),transparent)]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              40+ Algorithms Visualized
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Learn Algorithms{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Visually
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-10 leading-relaxed">
              Interactive Data Structure & Algorithm Visualization Platform.
              Understand complex algorithms through beautiful, step-by-step
              animations.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Link
                href="/sorting"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-indigo-500/25"
              >
                Start Learning
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-medium hover:bg-white/10 transition-colors"
              >
                Try Playground
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-4 gap-8 max-w-lg mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-white/40 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-white/40" />
          </div>
        </motion.div>
      </section>

      {/* Algorithm Categories */}
      <section className="py-24 px-6">
        <div className="w-full max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Algorithm Categories
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Explore algorithms across different categories, from basic sorting
              to advanced graph algorithms.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {algorithmCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={category.available ? category.href : "#"}
                  className={`group relative block p-6 rounded-2xl border transition-all h-full ${
                    category.available
                      ? "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                      : "bg-white/[0.01] border-white/5 opacity-50 cursor-not-allowed pointer-events-none"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                    >
                      <category.icon size={22} className="text-white" />
                    </div>
                    <span className="px-2 py-1 bg-white/5 rounded-full text-white/40 text-xs">
                      {category.count} algorithms
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {category.description}
                  </p>

                  {category.available && (
                    <div className="mt-4 flex items-center gap-1 text-indigo-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore <ArrowRight size={14} />
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="w-full max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why AlgoVisual?
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Built for students, developers, and anyone who wants to truly
              understand how algorithms work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4">
                  <feature.icon size={20} className="text-indigo-400" />
                </div>
                <h3 className="text-white font-medium mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="w-full max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Master Algorithms?
            </h2>
            <p className="text-white/40 max-w-lg mx-auto mb-8">
              Start with sorting algorithms and work your way up to complex graph algorithms.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                href="/sorting"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all"
              >
                Get Started
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <svg
                width="12"
                height="12"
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
            <span className="text-white/30 text-sm">AlgoVisual</span>
          </div>
          <p className="text-white/20 text-sm">
            Built with Next.js, Framer Motion & Zustand
          </p>
        </div>
      </footer>
    </main>
  );
}

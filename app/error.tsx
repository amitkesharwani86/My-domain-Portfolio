"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel max-w-xl rounded-[2rem] p-10 text-center">
        <p className="display-font text-xs uppercase tracking-[0.45em] text-purple-300/80">Error</p>
        <h1 className="display-font mt-4 text-4xl text-white">Something went wrong</h1>
        <p className="mt-4 text-slate-300">
          An unexpected issue occurred while loading this page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}

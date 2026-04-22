import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel max-w-xl rounded-[2rem] p-10 text-center">
        <p className="display-font text-xs uppercase tracking-[0.45em] text-cyan-300/80">404</p>
        <h1 className="display-font mt-4 text-4xl text-white">Page not found</h1>
        <p className="mt-4 text-slate-300">
          The page you requested doesn’t exist or may have moved.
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

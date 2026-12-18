
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-[#080b16]">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-black tracking-widest text-cyan-400"
        >
          NEXUSDEX
        </Link>

        <div className="flex items-center gap-8 text-sm text-gray-300">
          <Link href="/" className="hover:text-cyan-400">
            Accueil
          </Link>

          <a href="#explorer" className="hover:text-cyan-400">
            Explorer
          </a>

          <span className="text-cyan-400 font-semibold">
            POKÉDEX
          </span>
        </div>

      </div>
    </nav>
  );
}

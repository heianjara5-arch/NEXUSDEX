
import Link from "next/link";
import type { Pokemon } from "@/types/pokemon";

const typeStyles: Record<string, { gradient: string; glow: string; badge: string }> = {
  fire: {
    gradient: "from-orange-500/20 via-red-600/10 to-transparent",
    glow: "group-hover:shadow-orange-500/20",
    badge: "border-orange-400/30 bg-orange-500/15 text-orange-300",
  },
  water: {
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    glow: "group-hover:shadow-cyan-500/20",
    badge: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300",
  },
  grass: {
    gradient: "from-green-500/20 via-emerald-400/10 to-transparent",
    glow: "group-hover:shadow-green-500/20",
    badge: "border-green-400/30 bg-green-500/15 text-green-300",
  },
  electric: {
    gradient: "from-yellow-400/20 via-amber-500/10 to-transparent",
    glow: "group-hover:shadow-yellow-400/20",
    badge: "border-yellow-400/30 bg-yellow-500/15 text-yellow-300",
  },
  psychic: {
    gradient: "from-pink-500/20 via-purple-500/10 to-transparent",
    glow: "group-hover:shadow-pink-500/20",
    badge: "border-pink-400/30 bg-pink-500/15 text-pink-300",
  },
  ice: {
    gradient: "from-cyan-300/20 via-blue-400/10 to-transparent",
    glow: "group-hover:shadow-cyan-300/20",
    badge: "border-cyan-300/30 bg-cyan-300/15 text-cyan-200",
  },
  dragon: {
    gradient: "from-indigo-500/20 via-purple-700/10 to-transparent",
    glow: "group-hover:shadow-indigo-500/20",
    badge: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
  },
  dark: {
    gradient: "from-gray-500/20 via-black/20 to-transparent",
    glow: "group-hover:shadow-gray-500/20",
    badge: "border-gray-400/30 bg-gray-500/15 text-gray-300",
  },
  fairy: {
    gradient: "from-pink-400/20 via-rose-400/10 to-transparent",
    glow: "group-hover:shadow-pink-400/20",
    badge: "border-pink-300/30 bg-pink-400/15 text-pink-200",
  },
  normal: {
    gradient: "from-gray-400/20 via-gray-500/10 to-transparent",
    glow: "group-hover:shadow-gray-400/20",
    badge: "border-gray-400/30 bg-gray-400/15 text-gray-300",
  },
  fighting: {
    gradient: "from-red-700/20 via-orange-700/10 to-transparent",
    glow: "group-hover:shadow-red-500/20",
    badge: "border-red-400/30 bg-red-500/15 text-red-300",
  },
  flying: {
    gradient: "from-sky-400/20 via-indigo-400/10 to-transparent",
    glow: "group-hover:shadow-sky-400/20",
    badge: "border-sky-400/30 bg-sky-500/15 text-sky-300",
  },
  poison: {
    gradient: "from-purple-600/20 via-fuchsia-600/10 to-transparent",
    glow: "group-hover:shadow-purple-500/20",
    badge: "border-purple-400/30 bg-purple-500/15 text-purple-300",
  },
  ground: {
    gradient: "from-yellow-700/20 via-amber-600/10 to-transparent",
    glow: "group-hover:shadow-amber-500/20",
    badge: "border-amber-400/30 bg-amber-500/15 text-amber-300",
  },
  rock: {
    gradient: "from-stone-500/20 via-stone-700/10 to-transparent",
    glow: "group-hover:shadow-stone-500/20",
    badge: "border-stone-400/30 bg-stone-500/15 text-stone-300",
  },
  bug: {
    gradient: "from-lime-500/20 via-green-600/10 to-transparent",
    glow: "group-hover:shadow-lime-500/20",
    badge: "border-lime-400/30 bg-lime-500/15 text-lime-300",
  },
  ghost: {
    gradient: "from-violet-700/20 via-indigo-800/10 to-transparent",
    glow: "group-hover:shadow-violet-500/20",
    badge: "border-violet-400/30 bg-violet-500/15 text-violet-300",
  },
  steel: {
    gradient: "from-slate-400/20 via-gray-500/10 to-transparent",
    glow: "group-hover:shadow-slate-400/20",
    badge: "border-slate-400/30 bg-slate-500/15 text-slate-300",
  },
};

export default function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const mainType = pokemon.types[0] || "normal";
  const style = typeStyles[mainType] || typeStyles.normal;

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      aria-label={`Voir la fiche de ${pokemon.name}`}
      className="block h-full"
    >
      <article
        className={`group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#101629] p-5 transition-all duration-500 hover:-translate-y-3 hover:border-cyan-400/50 hover:shadow-2xl ${style.glow}`}
      >
        {/* TYPE BACKGROUND */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-80`}
        />

        {/* HOLOGRAPHIC LIGHT */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl transition-all duration-500 group-hover:bg-purple-400/20" />

        {/* CARD CONTENT */}
        <div className="relative z-10">

          {/* HEADER */}
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-white/10 bg-black/20 px-3 py-1 text-xs font-bold tracking-widest text-gray-400">
              NO. {String(pokemon.id).padStart(3, "0")}
            </span>

            <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              ONLINE
            </span>
          </div>

          {/* POKEMON IMAGE */}
          <div className="relative my-6 flex h-44 items-center justify-center">
            <div className="absolute h-36 w-36 rounded-full border border-cyan-400/10 bg-cyan-400/5 blur-sm transition-all duration-500 group-hover:scale-125 group-hover:border-purple-400/30" />

            <img
              src={pokemon.image}
              alt={pokemon.name}
              loading="lazy"
              className="relative z-10 h-40 w-40 object-contain drop-shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
            />
          </div>

          {/* NAME */}
          <div className="text-center">
            <p className="mb-2 text-[10px] font-bold tracking-[0.4em] text-purple-400">
              SPECIMEN IDENTIFIED
            </p>

            <h3 className="text-2xl font-black capitalize tracking-wide text-white">
              {pokemon.name}
            </h3>
          </div>

          {/* TYPES */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {pokemon.types.map((type) => {
              const badgeStyle = typeStyles[type] || typeStyles.normal;

              return (
                <span
                  key={type}
                  className={`rounded-full border px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest ${badgeStyle.badge}`}
                >
                  {type}
                </span>
              );
            })}
          </div>

          {/* FOOTER */}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-[10px] tracking-widest text-gray-500">
              NEXUS DATABASE
            </span>

            <span className="text-xs font-bold text-cyan-400 transition-transform duration-300 group-hover:translate-x-1">
              VIEW PROFILE →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

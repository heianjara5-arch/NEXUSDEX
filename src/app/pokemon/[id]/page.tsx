
export const instant = false;

import { getPokemonById } from "@/services/pokemonService";

interface PokemonPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PokemonPage({
  params,
}: PokemonPageProps) {
  const { id } = await params;
  const pokemon = await getPokemonById(id);

  return (
    <main className="min-h-screen bg-[#070914] text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">

        {/* RETOUR */}
        <a
          href="/"
          className="text-cyan-400 hover:text-purple-400 transition"
        >
          ← RETOUR AU POKÉDEX
        </a>

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">

          {/* IMAGE POKEMON */}
          <div className="rounded-3xl border border-purple-500/30 bg-[#11162b] p-8 shadow-[0_0_40px_rgba(139,92,246,0.12)]">
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="w-full max-w-sm mx-auto drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            />
          </div>

          {/* INFORMATIONS */}
          <div>

            <p className="text-cyan-400 tracking-widest">
              POKÉMON N° {String(pokemon.id).padStart(3, "0")}
            </p>

            <h1 className="text-6xl font-black capitalize mt-4">
              {pokemon.name}
            </h1>

            {/* TYPES */}
            <div className="flex flex-wrap gap-3 mt-6">
              {pokemon.types.map((type) => (
                <span
                  key={type}
                  className="px-5 py-2 rounded-full bg-purple-600/20 border border-purple-400/30 text-cyan-300 uppercase"
                >
                  {type}
                </span>
              ))}
            </div>

            {/* HEIGHT AND WEIGHT */}
            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="glass-panel p-5 rounded-xl border border-white/10">
                <p className="text-gray-400 text-sm">Height</p>
                <p className="text-2xl font-bold">
                  {pokemon.height / 10} m
                </p>
              </div>

              <div className="glass-panel p-5 rounded-xl border border-white/10">
                <p className="text-gray-400 text-sm">Weight</p>
                <p className="text-2xl font-bold">
                  {pokemon.weight / 10} kg
                </p>
              </div>

            </div>

            {/* BASE STATS */}
            <h2 className="text-2xl font-bold mt-10 mb-5">
              BASE STATS
            </h2>

            <div className="space-y-4">
              {Object.entries(pokemon.stats).map(([name, value]) => (
                <div key={name}>

                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize text-gray-400">
                      {name}
                    </span>

                    <span className="text-cyan-400">
                      {value}
                    </span>
                  </div>

                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                      style={{
                        width: `${Math.min(Number(value), 150) / 150 * 100}%`,
                      }}
                    />
                  </div>

                </div>
              ))}
            </div>

            {/* ABILITIES */}
            <h2 className="text-2xl font-bold mt-10 mb-4">
              ABILITIES
            </h2>

            <div className="flex flex-wrap gap-3">
              {pokemon.abilities.map((ability) => (
                <span
                  key={ability}
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 capitalize"
                >
                  {ability}
                </span>
              ))}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

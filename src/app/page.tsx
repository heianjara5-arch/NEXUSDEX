export const instant = false;
import Navbar from "@/components/Navbar";
import type { Pokemon } from "@/types/pokemon";
import PokemonGrid from "@/components/PokemonGrid";
import { getPokemons } from "@/services/pokemonService";


export default async function Home() {
  let pokemons: Pokemon[] = [];
  let error = false;

  try {
    pokemons = await getPokemons(151);
  } catch (e) {
    console.error("Erreur PokéAPI :", e);
    error = true;
  }

  return (
    <main className="min-h-screen bg-[#070914] text-white">
      <Navbar />

      <section className="relative overflow-hidden px-8 md:px-20 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(124,58,237,0.2),transparent_55%)]" />

        <div className="relative z-10 max-w-3xl">
          <p className="text-cyan-400 tracking-[0.5em] text-xs mb-8">
            NEXT GENERATION POKEMON DATABASE
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-tight">
            ENTER THE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">
              NEXUS
            </span>
            <span className="text-4xl md:text-6xl">
              POKEMON UNIVERSE
            </span>
          </h1>

          <p className="text-gray-400 mt-8 max-w-xl leading-8">
            Discover, explore and analyze your favorite Pokemon.
            Welcome to a new generation of Pokedex.
          </p>

          <a href="#explorer" className="inline-block mt-10 px-10 py-5 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-lg font-bold tracking-widest text-sm hover:scale-105 transition">
            EXPLORE POKEMON →
          </a>

          <div className="flex gap-12 mt-16">
            <div>
              <p className="text-3xl font-black text-cyan-400">151</p>
              <p className="text-xs text-gray-500 tracking-widest">POKEMON</p>
            </div>
            <div>
              <p className="text-3xl font-black text-purple-400">18</p>
              <p className="text-xs text-gray-500 tracking-widest">TYPES</p>
            </div>
            <div>
              <p className="text-3xl font-black text-pink-400">∞</p>
              <p className="text-xs text-gray-500 tracking-widest">DISCOVERY</p>
            </div>
          </div>
        </div>
      </section>

      <section id="explorer" className="px-6 md:px-16 py-20 bg-[#0c1020]">
        <div className="mb-12">
          <p className="text-purple-400 tracking-[0.4em] text-xs mb-4">
            DATABASE ACCESS
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            POKEMON <span className="text-cyan-400">DATABASE</span>
          </h2>
          <p className="text-gray-500 mt-4">
            Discover the first 151 Pokemon.
          </p>
        </div>

        {error ? (
          <p className="text-center text-red-400 py-20">
            Impossible de charger les Pokémon. Vérifie ta connexion à PokéAPI.
          </p>
        ) : (
          <PokemonGrid pokemons={pokemons} />
        )}
      </section>

      <footer className="text-center py-10 text-gray-600 text-xs tracking-widest">
        NEXUSDEX © 2026 — POWERED BY POKÉAPI
      </footer>
    </main>
  );
}

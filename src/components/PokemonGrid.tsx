
"use client";

import { useMemo, useState } from "react";
import type { Pokemon } from "@/types/pokemon";
import PokemonCard from "./PokemonCard";

interface PokemonGridProps {
  pokemons: Pokemon[];
}

const TYPE_NAMES: Record<string, string> = {
  normal: "Normal",
  fire: "Feu",
  water: "Eau",
  electric: "Électrik",
  grass: "Plante",
  ice: "Glace",
  fighting: "Combat",
  poison: "Poison",
  ground: "Sol",
  flying: "Vol",
  psychic: "Psy",
  bug: "Insecte",
  rock: "Roche",
  ghost: "Spectre",
  dragon: "Dragon",
  dark: "Ténèbres",
  steel: "Acier",
  fairy: "Fée",
};

const ITEMS_PER_PAGE = 20;

export default function PokemonGrid({ pokemons }: PokemonGridProps) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const availableTypes = useMemo(
    () => Array.from(new Set(pokemons.flatMap((pokemon) => pokemon.types))).sort(),
    [pokemons]
  );

  const filteredPokemons = useMemo(() => {
    return pokemons.filter((pokemon) => {
      const matchesSearch =
        pokemon.name.toLowerCase().includes(search.toLowerCase()) ||
        String(pokemon.id).includes(search.trim());

      const matchesType =
        selectedType === "all" || pokemon.types.includes(selectedType);

      return matchesSearch && matchesType;
    });
  }, [pokemons, search, selectedType]);

  const totalPages = Math.ceil(filteredPokemons.length / ITEMS_PER_PAGE);

  const displayedPokemons = filteredPokemons.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function changeSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function changeType(value: string) {
    setSelectedType(value);
    setCurrentPage(1);
  }

  return (
    <div className="space-y-10">

      {/* SEARCH AND FILTERS */}
      <div className="rounded-2xl border border-purple-500/20 bg-[#11162b] p-5 md:p-7 shadow-[0_0_30px_rgba(124,58,237,0.08)]">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* SEARCH */}
          <div>
            <label className="block text-xs tracking-[0.3em] text-cyan-400 mb-3">
              SEARCH DATABASE
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#070914] px-4 py-4 focus-within:border-cyan-400 transition">
              <span className="text-cyan-400 text-xl">⌕</span>

              <input
                type="text"
                value={search}
                onChange={(e) => changeSearch(e.target.value)}
                placeholder="Nom ou numéro du Pokémon..."
                className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
              />

              {search && (
                <button
                  onClick={() => changeSearch("")}
                  className="text-gray-400 hover:text-white"
                  aria-label="Effacer la recherche"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* TYPE FILTER */}
          <div>
            <label className="block text-xs tracking-[0.3em] text-purple-400 mb-3">
              FILTER BY TYPE
            </label>

            <select
              value={selectedType}
              onChange={(e) => changeType(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#070914] px-4 py-4 text-white outline-none focus:border-purple-400"
            >
              <option value="all">Tous les types</option>

              {availableTypes.map((type) => (
                <option key={type} value={type}>
                  {TYPE_NAMES[type] ?? type}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* RESULTS COUNT */}
        <div className="flex flex-wrap justify-between items-center gap-3 mt-6 pt-5 border-t border-white/10">
          <p className="text-sm text-gray-400">
            DATABASE RESULTS
          </p>

          <p className="text-sm font-bold text-cyan-400">
            {filteredPokemons.length} Pokémon trouvés
          </p>
        </div>
      </div>

      {/* POKEMON GRID */}
      {displayedPokemons.length === 0 ? (
        <div className="text-center py-20 rounded-2xl border border-white/10 bg-[#11162b]">
          <p className="text-5xl mb-5">🔍</p>
          <h3 className="text-xl font-bold text-white">
            Aucun Pokémon trouvé
          </h3>
          <p className="text-gray-400 mt-3">
            Essaie un autre nom, numéro ou type.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setSelectedType("all");
              setCurrentPage(1);
            }}
            className="mt-6 px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 transition font-bold"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedPokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-5 pt-8">

          <button
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="px-5 py-3 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-600/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            ← Précédent
          </button>

          <span className="text-sm text-gray-300">
            Page <span className="text-cyan-400 font-bold">{currentPage}</span>
            {" "} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
            disabled={currentPage === totalPages}
            className="px-5 py-3 rounded-lg border border-cyan-500/30 text-cyan-300 hover:bg-cyan-600/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            Suivant →
          </button>

        </div>
      )}

    </div>
  );
}

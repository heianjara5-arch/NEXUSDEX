
import type { Pokemon, PokemonApiResponse } from "@/types/pokemon";
import { cacheLife } from "next/cache";

const API_URL = "https://pokeapi.co/api/v2/pokemon";

function formatPokemon(data: PokemonApiResponse): Pokemon {
  const stats = Object.fromEntries(
    data.stats.map((item) => [item.stat.name, item.base_stat])
  );

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other["official-artwork"].front_default ??
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
    types: data.types.map((item) => item.type.name),
    height: data.height,
    weight: data.weight,
    stats: {
      hp: stats.hp ?? 0,
      attack: stats.attack ?? 0,
      defense: stats.defense ?? 0,
      specialAttack: stats["special-attack"] ?? 0,
      specialDefense: stats["special-defense"] ?? 0,
      speed: stats.speed ?? 0,
    },
    abilities: data.abilities.map((item) => item.ability.name),
  };
}

async function getPokemonDetails(url: string): Promise<Pokemon> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(url, {
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error("Erreur lors du chargement du Pokémon.");
  }

  const data: PokemonApiResponse = await response.json();

  return formatPokemon(data);
}

export async function getPokemons(limit = 151): Promise<Pokemon[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}?limit=${limit}`, {
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les Pokémon.");
  }

  const result: { results: { url: string }[] } =
    await response.json();

  const pokemons: Pokemon[] = [];

  // Chargement par groupes de 10 pour limiter les requêtes simultanées.
  for (let i = 0; i < result.results.length; i += 10) {
    const batch = result.results.slice(i, i + 10);

    const loaded = await Promise.allSettled(
      batch.map((pokemon) => getPokemonDetails(pokemon.url))
    );

    for (const item of loaded) {
      if (item.status === "fulfilled") {
        pokemons.push(item.value);
      }
    }
  }

  return pokemons;
}

export async function getPokemonById(id: string): Promise<Pokemon> {
  return getPokemonDetails(`${API_URL}/${id}`);
}

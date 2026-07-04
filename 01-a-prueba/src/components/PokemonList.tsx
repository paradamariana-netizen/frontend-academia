import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard.tsx";
import "./PokemonList.css";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
}

function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    const loadPokemons = async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=10",
      );

      const data = await response.json();

      const pokemonData = await Promise.all(
        data.results.map(async (pokemon: { url: string }) => {
          const res = await fetch(pokemon.url);
          return await res.json();
        }),
      );

      setPokemons(pokemonData);
    };

    loadPokemons();
  }, []);

  return (
    <div className="pokemon-grid">
      {pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          id={pokemon.id}
          name={pokemon.name}
          image={pokemon.sprites.front_default}
        />
      ))}
    </div>
  );
}

export default PokemonList;

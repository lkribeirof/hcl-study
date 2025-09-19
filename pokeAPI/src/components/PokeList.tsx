import React from "react";
import { usePoke } from "hooks/usePoke";
import PokemonCard from "./pokeCard";

export default function PokemonList() {
  const { pokemons, loading, error, lastPokemonRef } = usePoke();

  return (
    <div className="container">
      <h1>Pokédex</h1>

      {error && <p style={{ color: "red" }}> {error}</p>}

      <div className="grid">
        {pokemons.map((pokemon, index) => {
          if (index === pokemons.length - 1) {
            return (
              <div ref={lastPokemonRef} key={pokemon.id}>
                <PokemonCard pokemon={pokemon} />
              </div>
            );
          }
          return <PokemonCard key={pokemon.id} pokemon={pokemon} />
        })}
      </div>

      {loading && <p>Carregando...</p>}
    </div>
  );
}
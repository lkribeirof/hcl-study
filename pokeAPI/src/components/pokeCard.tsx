import React from "react";
import { Pokemon } from "../types/pokeapi";
import "./pokeAPI.css";

interface PokeCardProps {
  pokemon: Pokemon;
}

export default function PokeCard({ pokemon }: PokeCardProps) {
  return (
    <div className="card">
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <p>
        <b>#{pokemon.id}</b> {pokemon.name}
      </p>
    </div>
  );
}

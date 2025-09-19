import { pokeApi } from "../api/pokeapi";
import { PokemonListResponse, Pokemon } from "../types/pokeapi";

// Buscar lista de pokémons paginada
export async function getPokemonList(offset = 0, limit = 20): Promise<PokemonListResponse> {
  try {
    const response = await pokeApi.get<PokemonListResponse>(`/pokemon`, {
      params: { offset, limit },
    });
    return response.data; 
  } catch (error) {
    throw new Error("Erro ao buscar lista de pokémons");
  }
}

export async function getPokemonDetails(url: string): Promise<Pokemon> {
  try {
    const response = await pokeApi.get<Pokemon>(url);
    return response.data;
  } catch (error) {
    throw new Error("Erro ao buscar detalhes do pokémon");
  }
}

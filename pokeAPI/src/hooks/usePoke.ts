import { useCallback, useEffect, useRef, useState } from "react";
import { getPokemonList, getPokemonDetails } from "services/pokeService";
import { Pokemon } from "types/pokeapi";

export function usePoke(limit: number = 20) {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef<IntersectionObserver | null>(null);

  const lastPokemonRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setOffset((prev) => prev + limit);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore, limit]
  );

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    async function fetchPokemons() {
      try {
        const data = await getPokemonList(offset, limit);
        const detailedPokemons = await Promise.all(
          data.results.map((p) => getPokemonDetails(p.url))
        );
      
      if (isMounted) {
        setPokemons((prev) => [...prev, ...detailedPokemons]);
        if (!data.next) setHasMore(false);
      }
      } catch (err) {
        if (isMounted) setError("Falha ao carregar pokemons");
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchPokemons();

    return () => {
      isMounted = false;
    };
  }, [offset, limit]);

  return { pokemons, loading, error, lastPokemonRef, hasMore };
}

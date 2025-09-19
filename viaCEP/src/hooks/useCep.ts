import { useState } from "react";
import { buscarCep } from "../services/viacepService";
import { ViaCepResponse } from "../types/viacep";

export function useCep() {
  const [data, setData] = useState<ViaCepResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function getCep(cep: string) {
    setLoading(true);
    setError(null);
    try {
      const result = await buscarCep(cep);
      setData(result);
    } catch (err: any) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, error, getCep };
}

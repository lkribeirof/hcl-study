import { viacepApi } from "../api/viacep";
import { ViaCepResponse } from "../types/viacep";

export async function buscarCep(cep: string): Promise<ViaCepResponse> {
  try {
    const response = await viacepApi.get<ViaCepResponse>(`/${cep}/json/`);
    if (response.data.erro) {
      throw new Error("CEP não encontrado");
    }
    return response.data;
  } catch (error) {
    throw new Error("Erro ao buscar CEP");
  }
}

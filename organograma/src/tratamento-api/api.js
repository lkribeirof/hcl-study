const apiUrl = `https://foundry-dev.al.sp.gov.br/services/RH_API/organograma`

export async function buscarUnidades() {
  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error('Erro na API');
  const dados = await res.json();
  return dados;
}
import React from "react";
import { useState } from "react";
import { useCep } from "../hooks/useCep";
import "./CepSearch.css"

export function CepSearch() {
  const [cep, setCep] = useState("");
  const { data, loading, error, getCep } = useCep();

  const handleSearch = () => {
    if (cep.length === 8) getCep(cep);
    else alert("Digite um CEP válido (8 dígitos)");
  };

  return (
    <div className="container-search">

      <div className="input-button">

        <input
          className="input-search"
          type="text"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          placeholder="Digite o CEP"
        />
        <button
          onClick={handleSearch}
          className="button-search"
        >Buscar</button>

      </div>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div className="search-response">
          <p><b>CEP:</b> {data.cep}</p>
          <p><b>Rua:</b> {data.logradouro}</p>
          <p><b>Bairro:</b> {data.bairro}</p>
          <p><b>Cidade:</b> {data.localidade} - {data.uf}</p>
          <p><b>região: </b> {data.regiao}</p>
        </div>
      )}
    </div>
  );
}

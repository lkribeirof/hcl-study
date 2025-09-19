import React from 'react';

function formataCard(str) {
    if (!str) return '';

    const palavras = str.toLowerCase().split(' ');
    const primeirasSete = palavras.slice(0, 7);

    const formatadas = primeirasSete.map(word => word.charAt(0).toUpperCase() + word.slice(1));

    return formatadas.join(' ');
}

export default function BlocoOrganograma({ id, dadosUnidades = [], classe, mostrarNome }) {
    const dadosArray = Array.isArray(dadosUnidades) ? dadosUnidades : [];
    const dados = dadosArray.find(item => parseInt(item.id) === parseInt(id));
    return (
        <a href={`https://www.al.sp.gov.br/servidor/lista/?idUA=${id}`} target='_blank' id={id} className={`organograma-item ${classe}`}>
            <p>{formataCard(dados?.nomeOficialUnidade) || 'Cargo'}</p>
            {mostrarNome === true && (
                <h5><strong>{formataCard(dados?.nomeResponsavel) || 'pessoa'}</strong></h5>
            )}
        </a>
    );
}


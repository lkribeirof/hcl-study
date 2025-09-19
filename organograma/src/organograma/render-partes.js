import React from 'react';
import { TreeNode } from 'react-organizational-chart';
import BlocoOrganograma from './bloco-organograma.js';

function renderUnidadesPorPaiParlamentar(unidades, idSuperior = null, nivel = 0, mostrarNome) {
    const filhos = unidades.filter((u) =>
        u.idUnidadeSuperior === idSuperior &&
        Object.prototype.hasOwnProperty.call(u, 'nomeResponsavel')
    );

    const nodes = filhos.map((unidade) => {
        const filhosDoNo = unidades.filter(u => u.idUnidadeSuperior === unidade.id);
        const temFilhos = filhosDoNo.length > 0;
        let classe = 'organograma-item';

        if (idSuperior === 53392) {
            if (temFilhos) {
            classe += ' lider-dpt-parlamentar';
            } else {
            classe += ' lider-parlamentar';
            }
        } else if (nivel >= 2) {
            classe += ' item-lista-parlamentar';
        }

        return (
            <TreeNode key={unidade.id} label={<BlocoOrganograma id={unidade.id} mostrarNome={mostrarNome} dadosUnidades={unidades} classe={classe}/>}>
            {renderUnidadesPorPaiParlamentar(unidades, unidade.id, nivel + 1)}
            </TreeNode>
        );
    });

    if (nivel >= 2 && nodes.length > 0) {
        return <div className="vertical-wrapper">{nodes}</div>;
        }
    return nodes;
}

function renderUnidadesPorPaiAdm(unidades, idSuperior = null, nivel = 0, mostrarNome) {
    const filhos = unidades.filter((u) =>
        u.idUnidadeSuperior === idSuperior &&
        Object.prototype.hasOwnProperty.call(u, 'nomeResponsavel')
    );

    const nodes = filhos.map((unidade) => {
        const filhosDoNo = unidades.filter(u => u.idUnidadeSuperior === unidade.id);
        const temFilhos = filhosDoNo.length > 0;

        let classe = 'organograma-item';

        if (idSuperior === 53436) {
            if (temFilhos) {
            classe += ' lider-dpt-adm';
            } else {
            classe += ' lider-adm';
            }
        } else if (nivel >= 2) {
            classe += ' item-lista-adm';
        }

        return (
            <TreeNode key={unidade.id} label={<BlocoOrganograma id={unidade.id} dadosUnidades={unidades} mostrarNome={mostrarNome} classe={classe}/>}>
            {renderUnidadesPorPaiAdm(unidades, unidade.id, nivel + 1)}
            </TreeNode>
        );
    });

    if (nivel >= 2 && nodes.length > 0) {
        return <div className="vertical-wrapper">{nodes}</div>;
    }

    return nodes;
}

export {renderUnidadesPorPaiAdm, renderUnidadesPorPaiParlamentar};
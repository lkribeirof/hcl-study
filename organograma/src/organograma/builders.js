import React from 'react';
import { renderUnidadesPorPaiAdm, renderUnidadesPorPaiParlamentar } from './render-partes.js';
import { Tree, TreeNode } from 'react-organizational-chart';
import './organograma.css'
import 'bootstrap/dist/css/bootstrap.css'
import BlocoOrganograma from './bloco-organograma.js';


function SecaoAdm({ dadosUnidades, mostrarNome }) {
    const idRaiz = 53436;
    const filhos = dadosUnidades?.filter((u) =>
        u.idUnidadeSuperior === idRaiz && Object.prototype.hasOwnProperty.call(u, 'nomeResponsavel')
    );

    const filhosSemFilhos = filhos?.filter((u) =>!dadosUnidades.some((du) => du.idUnidadeSuperior === u.id));

    const filhosComFilhos = filhos?.filter((u) =>dadosUnidades.some((du) => du.idUnidadeSuperior === u.id));

    return (
    <TreeNode label={<BlocoOrganograma mostrarNome={mostrarNome} id={idRaiz} dadosUnidades={dadosUnidades} classe="lider-adm"/>}>
        {filhosSemFilhos?.length > 0 && (
        <Tree>
            {filhosSemFilhos?.map((unidade) => (<TreeNode key={unidade.id} className='height-fit' label={<BlocoOrganograma mostrarNome={mostrarNome} id={unidade.id} dadosUnidades={dadosUnidades} classe="organograma-item lider-adm"/>}/>))}
        </Tree>)}

        {filhosComFilhos?.length > 0 && (
        <Tree>
            {filhosComFilhos?.map((unidade) => (
            <TreeNode key={unidade.id} label={<BlocoOrganograma mostrarNome={mostrarNome} id={unidade.id} dadosUnidades={dadosUnidades} classe="organograma-item lider-dpt-adm"/>}>
                {renderUnidadesPorPaiAdm(dadosUnidades, unidade.id, 2, mostrarNome)}
            </TreeNode>
            ))}
        </Tree>
        )}
        
    </TreeNode>
    );
}

function SecaoParlamentar({ dadosUnidades, mostrarNome }) {
    const idRaiz = 53392;
    const filhos = dadosUnidades?.filter((u) =>
        u.idUnidadeSuperior === idRaiz && Object.prototype.hasOwnProperty.call(u, 'nomeResponsavel')
    );

    const filhosSemFilhos = filhos?.filter((u) =>!dadosUnidades.some((du) => du.idUnidadeSuperior === u.id));

    const filhosComFilhos = filhos?.filter((u) =>dadosUnidades.some((du) => du.idUnidadeSuperior === u.id));

    return (
    <TreeNode label={<BlocoOrganograma id={idRaiz} mostrarNome={mostrarNome} dadosUnidades={dadosUnidades} classe="lider-parlamentar"/>}>
        {filhosSemFilhos?.length > 0 && (
        <Tree>
            {filhosSemFilhos?.map((unidade) => (<TreeNode key={unidade.id} label={<BlocoOrganograma mostrarNome={mostrarNome} id={unidade.id} dadosUnidades={dadosUnidades} classe="organograma-item lider-parlamentar"/>}/>))}
        </Tree>)}

        {filhosComFilhos?.length > 0 && (
        <Tree>
            {filhosComFilhos?.map((unidade) => (
            <TreeNode key={unidade.id} label={<BlocoOrganograma mostrarNome={mostrarNome} id={unidade.id} dadosUnidades={dadosUnidades} classe="organograma-item lider-dpt-parlamentar"/>}>
                {renderUnidadesPorPaiParlamentar(dadosUnidades, unidade.id, 2, mostrarNome)}
            </TreeNode>
            ))}
        </Tree>
        )}
        
    </TreeNode>
    );
}

function SecaoMesaDiretoraInf({ dadosUnidades, mostrarNome }) {
    const unidadesOutros = dadosUnidades?.filter(
        (u) => u.tipoUnidade === "Outros" && u.nomeResponsavel && !u.nomeOficialUnidade.toLowerCase().includes('assistência')
    );

    return (
        <div className="organograma-header-inf d-flex justify-content-center ">
            <Tree>
                <TreeNode label={
                        <div className="mesa-diretora-grid">
                            {unidadesOutros?.map((unidade) => (<BlocoOrganograma mostrarNome={mostrarNome} key={unidade.id} id={unidade.id} dadosUnidades={dadosUnidades} classe="mesa-diretora-lower"/>))}
                        </div>
                    }
                />
            </Tree>
        </div>
    );
}


function SecaoMesaDiretora({ dadosUnidades, mostrarNome }) {
    const idRaiz = 53339;
        const unidadesMesa = dadosUnidades?.filter(
        (u) => u.tipoUnidade === "Outros" && u.nomeResponsavel && u.id !== idRaiz && 
        ['assistência', 'núcleo de fiscalização'].some((termo) =>u.nomeOficialUnidade.toLowerCase().includes(termo)
)
    );
    return (
    <Tree label={<BlocoOrganograma mostrarNome={mostrarNome} id={idRaiz} dadosUnidades={dadosUnidades} classe="mesa-diretora-upper"/>}>
        <TreeNode>
            {unidadesMesa?.map((unidade) => (<TreeNode key={unidade.id} label={<BlocoOrganograma mostrarNome={mostrarNome} id={unidade.id} dadosUnidades={dadosUnidades} classe="organograma-item mesa-diretora-upper"/>}/>))}
        </TreeNode>

    </Tree>
    );
}


export { SecaoAdm, SecaoParlamentar, SecaoMesaDiretoraInf, SecaoMesaDiretora };
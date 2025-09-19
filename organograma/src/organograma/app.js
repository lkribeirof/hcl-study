import React from 'react';
import { Tree } from 'react-organizational-chart';
import { useEffect, useState } from 'react';
import { buscarUnidades } from '../tratamento-api/api';
import './organograma.css'
import 'bootstrap/dist/css/bootstrap.css'
import BlocoOrganograma from './bloco-organograma.js';
import { SecaoAdm, SecaoMesaDiretoraInf, SecaoParlamentar, SecaoMesaDiretora } from './builders.js';


export default function BaseOrganograma() {
    const [dadosUnidades, setDadosUnidades] = useState([]);
    const [mostrarNome, setmostrarNome]= useState(true);

    useEffect(() => {
        buscarUnidades().then((res) => {
            setDadosUnidades(res.responseList);
        })
            .catch((err) => console.error(err));
    }, []);


    return (
        <div>
            <MesaDiretora mostrarNome={mostrarNome} dadosUnidades={dadosUnidades} />
            <SecaoMesaDiretoraInf mostrarNome={mostrarNome}  dadosUnidades={dadosUnidades} />
            <Tree>
                <SecaoAdm mostrarNome={mostrarNome} dadosUnidades={dadosUnidades} />
                <SecaoParlamentar mostrarNome={mostrarNome} dadosUnidades={dadosUnidades} />
            </Tree>
        </div>
    )
}


function MesaDiretora({ dadosUnidades, mostrarNome }) {
    return (
        <div className='d-flex w-100'>
            <div className='d-flex flex-column subdiv-mesa-diretora'>
                <a href="https://google.com" className='btn-azul'>Mesa Antecessora</a>
                <a href="https://google.com" className='btn-branco'>Gabinetes de lideranças</a>
            </div>
            <div className="organograma-header mx-auto">
                <h5 className='text-center'>Mesa Diretora</h5>
                <div className='d-flex justify-content-between'>
                    <Tree label={<BlocoOrganograma id="53353" mostrarNome={mostrarNome} dadosUnidades={dadosUnidades} classe="mesa-diretora-upper" />} />
                    <Tree label={<BlocoOrganograma id="53357" mostrarNome={mostrarNome} dadosUnidades={dadosUnidades} classe="mesa-diretora-upper" />} />
                </div>
                <SecaoMesaDiretora dadosUnidades={dadosUnidades} mostrarNome={mostrarNome} />
            </div>
            <div className='d-flex flex-column subdiv-mesa-diretora'>
                <a href="https://google.com" className='btn-azul'>Mesa Diretora</a>
                <a href="https://google.com" className='btn-branco'>Gabinetes de Deputados</a>
            </div>
        </div>
    )
}
import { useState } from 'react' // Importamos o useState
import './App.css'

function App() {
  // Criamos o estado. Ele começa valendo 'AMD'
  const [marcaSelecionada, setMarcaSelecionada] = useState('AMD');

  const processadoresAMD = [
    { id: 1, modelo: "Ryzen 5 5600G", objetivo: "Possui vídeo integrado", sufixo: "G" },
    { id: 2, modelo: "Ryzen 5 7900", objetivo: "Padrão", sufixo: "nenhum" },
    { id: 3, modelo: "Ryzen 5 7800X3D", objetivo: "Cache extra (melhor para jogos)", sufixo: "X3D" },
    { id: 4, modelo: "Ryzen 5 7700X", objetivo: "Alto Desempenho", sufixo: "X" },
    { id: 5, modelo: "Ryzen 5 5600U", objetivo: "Menor Desempenho/Baixo consumo (Notebooks)", sufixo: "U"},
    { id: 6, modelo: "Ryzen 5 5600H", objetivo: "Maior Desempenho/Maior consumo (Notebooks)", sufixo: "H"}
  ];

  const processadoresIntel = [
    { id: 1, modelo: "Intel Core i5-12400", objetivo: "Padrão (com vídeo integrado)", sufixo: "nenhum" },
    { id: 2, modelo: "Intel Core i5-12400F", objetivo: "Sem vídeo integrado (precisa de placa de vídeo)", sufixo: "F" },
    { id: 3, modelo: "Intel Core i9-13900K", objetivo: "Alto Desempenho (Desbloqueado para Overclock)", sufixo: "K" },
    { id: 4, modelo: "Intel Core i7-13700U", objetivo: "Menor Desempenho/Baixo consumo (Notebooks)", sufixo: "U" },
    { id: 6, modelo: "Intel Core i7 13700H", objetivo: "Maior Desempenho/Maior consumo (Notebooks)", sufixo: "H"}
  ];

  const dadosDaTabela = marcaSelecionada === 'AMD' ? processadoresAMD : processadoresIntel;

  return (
    <div className="container">
      <h1 id="one">CPU Especificações</h1>
      <br></br>
      <h2 id="two">Entenda de uma forma simples e direta a função de cada processador <span>AMD</span> e <span>Intel.</span></h2>
      
      {}
      <div className="botoes-container">
        <button 
          className={`botao-marca ${marcaSelecionada === 'AMD' ? 'ativo-amd' : ''}`}
          onClick={() => setMarcaSelecionada('AMD')}
        >
          <img src="/amd.png" alt="AMD Logo" />
        </button>

        <button 
          className={`botao-marca ${marcaSelecionada === 'Intel' ? 'ativo-intel' : ''}`}
          onClick={() => setMarcaSelecionada('Intel')}
        >
          <img src="/intel.webp" alt="Intel Logo" />
        </button>
      </div>

      <table>
        {}
        <thead className={marcaSelecionada === 'AMD' ? 'header-amd' : 'header-intel'}>
          <tr>
            <th>Modelo</th>
            <th>Objetivo</th>
            <th>Sufixo</th>
          </tr>
        </thead>
        <tbody>
          {}
          {dadosDaTabela.map((cpu) => (
            <tr key={cpu.id}>
              <td>{cpu.modelo}</td>
              <td>{cpu.objetivo}</td>
              <td>{cpu.sufixo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
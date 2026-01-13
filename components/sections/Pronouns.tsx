import React from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

const Pronouns: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('adjectives');
  };

  const abstractWords = [
    { 
      word: 'Puranga', trans: 'Bonito', 
      examples: [
        { n: 'Ixé puranga.', p: 'Eu sou bonito.' },
        { n: 'Kunhã puranga.', p: 'A mulher é bonita.' }
      ]
    },
    { 
      word: 'Katú', trans: 'Bom', 
      examples: [
        { n: 'Indé katú.', p: 'Você é bom.' },
        { n: 'Aé katú.', p: 'Ele é bom.' }
      ]
    },
    { 
      word: 'Turusú', trans: 'Grande', 
      examples: [
        { n: 'Uka turusú.', p: 'A casa é grande.' },
        { n: 'Igara turusú.', p: 'A canoa é grande.' }
      ]
    },
    { 
      word: 'Pukú', trans: 'Longo/Comprido', 
      examples: [
        { n: 'Paranã pukú.', p: 'O rio é comprido.' },
        { n: 'Tape pukú.', p: 'O caminho é comprido.' }
      ]
    },
  ];

  const physicalWords = [
    { 
      word: 'Pusé', trans: 'Pesado', 
      examples: [
        { n: 'Se pusé.', p: 'Eu sou pesado.' },
        { n: 'Itá i pusé.', p: 'A pedra é pesada.' }
      ]
    },
    { 
      word: 'Sakú', trans: 'Quente (Calor)', 
      examples: [
        { n: 'Se sakú.', p: 'Estou com calor.' },
        { n: 'Ara i sakú.', p: 'O dia está quente.' }
      ]
    },
    { 
      word: 'Irusanga', trans: 'Frio', 
      examples: [
        { n: 'Se irusanga.', p: 'Estou com frio.' },
        { n: 'Ií i irusanga.', p: 'A água está fria.' }
      ]
    },
    { 
      word: 'Sasiara', trans: 'Triste / Dor', 
      examples: [
        { n: 'Se sasiara.', p: 'Estou triste.' },
        { n: 'Aé i sasiara.', p: 'Ele está triste.' }
      ]
    },
  ];

  return (
    <SectionContainer id="pronouns">
      <h2 className="text-3xl font-bold text-green-800 mb-6">👥 Classes de Pronomes Pessoais</h2>
      <p className="text-gray-600 mb-6">Em nheengatu, existem duas classes de pronomes pessoais. Entender a diferença entre elas é a chave para falar corretamente.</p>

      {/* Basic Reference Lists */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* First Class */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-sm border border-blue-200">
          <h3 className="text-2xl font-bold text-blue-800 mb-2">1ª Classe (Eu, Tu...)</h3>
          <p className="text-sm text-blue-600 mb-4 font-medium">Com substantivos, verbos e a maioria dos adjetivos</p>
          <div className="space-y-2">
            {[
              ['ixé', 'eu'], ['indé', 'você'], ['aé', 'ele, ela'],
              ['yandé', 'nós'], ['penhẽ', 'vocês'], ['aintá', 'eles, elas']
            ].map(([word, meaning], i) => (
              <div key={i} className="bg-white/80 p-2 px-3 rounded-lg flex justify-between items-center">
                <span className="font-bold text-blue-700 text-lg">{word}</span>
                <span className="text-sm text-gray-600">{meaning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Second Class */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 shadow-sm border border-orange-200">
          <h3 className="text-2xl font-bold text-orange-800 mb-2">2ª Classe (Meu, Teu...)</h3>
          <p className="text-sm text-orange-600 mb-4 font-medium">Com alguns adjetivos específicos de 2ª classe</p>
          <div className="space-y-2">
            {[
              ['se', 'eu'], ['ne', 'você'], ['i', 'ele, ela'],
              ['yané', 'nós'], ['pe', 'vocês'], ['aintá', 'eles, elas']
            ].map(([word, meaning], i) => (
              <div key={i} className="bg-white/80 p-2 px-3 rounded-lg flex justify-between items-center">
                <span className="font-bold text-orange-700 text-lg">{word}</span>
                <span className="text-sm text-gray-600">{meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Logic of Separation */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8 border-l-4 border-purple-500">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">🧠 A Lógica da Separação</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-blue-700 text-lg mb-2">1ª Classe: Qualidades Estáveis</h4>
            <p className="text-gray-600 mb-3 text-sm leading-relaxed">
              Reúne palavras que descrevem características que "são" da pessoa ou do objeto de forma mais permanente ou abstrata.
            </p>
            <div className="bg-blue-50 p-3 rounded-lg mb-3">
              <p className="text-sm font-bold text-blue-800">Exemplos:</p>
              <p className="text-sm text-gray-700">puranga (bonito), pisasú (novo), turusú (grande).</p>
            </div>
            <p className="text-sm font-bold text-gray-700">Regra:</p>
            <p className="text-sm text-gray-600">Não precisam de conectivo. Você diz apenas:</p>
            <p className="font-bold text-blue-700 mt-1">"Ixé puranga." <span className="font-normal text-gray-500">(Eu bonito; Eu sou bonito)</span></p>
          </div>

          <div>
            <h4 className="font-bold text-orange-700 text-lg mb-2">2ª Classe: Estados e Sentimentos</h4>
            <p className="text-gray-600 mb-3 text-sm leading-relaxed">
              Reúne palavras que descrevem estados temporários, sensações físicas ou sentimentos profundos. A língua entende que esse estado "pertence" à pessoa naquele momento.
            </p>
            <div className="bg-orange-50 p-3 rounded-lg mb-3">
              <p className="text-sm font-bold text-orange-800">Exemplos:</p>
              <p className="text-sm text-gray-700">kweré (cansado), yumasí (com fome), surí (alegre), sasiara (triste).</p>
            </div>
            <p className="text-sm font-bold text-gray-700">Regra:</p>
            <p className="text-sm text-gray-600">Exigem o marcador de posse (se, ne, i):</p>
            <p className="font-bold text-orange-700 mt-1">"Ixé se kweré." <span className="font-normal text-gray-500">(Eu, meu cansado/cansaço; Eu estou cansado)</span></p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="font-bold text-gray-800 mb-2">Resumo Prático:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold">➢</span>
                    <span>Se for uma <strong>característica</strong> (bonito, grande, novo): Use o pronome direto <strong>(Ixé...)</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold">➢</span>
                    <span>Se for um <strong>estado ou sensação</strong> (cansado, com fome, triste): Use o possessivo <strong>(Ixé se...)</strong>.</span>
                </li>
            </ul>
        </div>
      </div>

      {/* Abstract vs Physical */}
      <h3 className="text-xl font-bold text-gray-800 mb-4">Exemplos Práticos</h3>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
         {/* Abstract Column */}
         <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
            <h4 className="font-bold text-indigo-800 mb-2 flex items-center gap-2">
                <span>👁️</span> Qualidade Abstrata (1ª Classe)
            </h4>
            <p className="text-xs text-gray-600 mb-4 italic">
                Qualidades mais abstratas, visuais ou de julgamento de valor.
            </p>
            <div className="space-y-4">
              {abstractWords.map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center border-b border-indigo-100 pb-2 mb-2">
                    <span className="font-bold text-indigo-700">{item.word}</span>
                    <span className="text-xs text-gray-500 uppercase">{item.trans}</span>
                  </div>
                  <div className="space-y-1">
                    {item.examples.map((ex, i) => (
                      <div key={i} className="text-sm">
                        <span className="font-medium text-gray-800">{ex.n}</span>
                        <span className="text-gray-500 ml-1 text-xs">- {ex.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
         </div>

         {/* Physical Column */}
         <div className="bg-red-50 p-5 rounded-xl border border-red-100">
            <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                <span>🔥</span> Propriedade Física (2ª Classe)
            </h4>
            <p className="text-xs text-gray-600 mb-4 italic">
                Propriedades que você sente na pele, no corpo ou que são "quantidades".
            </p>
            <div className="space-y-4">
              {physicalWords.map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center border-b border-red-100 pb-2 mb-2">
                    <span className="font-bold text-red-700">{item.word}</span>
                    <span className="text-xs text-gray-500 uppercase">{item.trans}</span>
                  </div>
                  <div className="space-y-1">
                    {item.examples.map((ex, i) => (
                      <div key={i} className="text-sm">
                        <span className="font-medium text-gray-800">{ex.n}</span>
                        <span className="text-gray-500 ml-1 text-xs">- {ex.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
         </div>
      </div>

      {/* Natural Speech */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-xl mb-8">
        <div className="flex items-start gap-3 mb-4">
            <div className="text-3xl">🗣️</div>
            <div>
                <h3 className="text-xl font-bold text-yellow-800">Fala Cotidiana: A Forma Natural</h3>
                <p className="text-gray-700 text-sm mt-1">
                    Na fala cotidiana, palavras como fome, tristeza e preguiça são tratadas como <strong>substantivos (nomes)</strong>. Por isso, basta usar o pronome possessivo.
                </p>
            </div>
        </div>
        
        <p className="text-gray-700 text-sm mb-4 leading-relaxed">
            O uso do <strong>Ixé</strong> (Eu) junto com o <strong>Se</strong> (Meu) soa como uma repetição enfática ("Eu, a minha fome..."). A forma mais natural é dispensar o "Ixé" e usar apenas o possessivo:
        </p>

        <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm text-sm">
                <thead className="bg-yellow-100 text-yellow-900">
                    <tr>
                        <th className="py-3 px-4 text-left">Português</th>
                        <th className="py-3 px-4 text-left">Estrutura Enfática</th>
                        <th className="py-3 px-4 text-left font-bold bg-green-100 text-green-800 border-b-2 border-green-300">Forma Natural</th>
                        <th className="py-3 px-4 text-left text-gray-500">Tradução Literal</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    <tr>
                        <td className="py-3 px-4 text-gray-800">Estou com fome</td>
                        <td className="py-3 px-4 text-gray-600">Ixé se yumasí</td>
                        <td className="py-3 px-4 font-bold text-green-700 bg-green-50">Se yumasí</td>
                        <td className="py-3 px-4 text-gray-400 italic">(Minha fome)</td>
                    </tr>
                    <tr>
                        <td className="py-3 px-4 text-gray-800">Estou alegre</td>
                        <td className="py-3 px-4 text-gray-600">Ixé se surí</td>
                        <td className="py-3 px-4 font-bold text-green-700 bg-green-50">Se surí</td>
                        <td className="py-3 px-4 text-gray-400 italic">(Minha alegria)</td>
                    </tr>
                    <tr>
                        <td className="py-3 px-4 text-gray-800">Estou triste</td>
                        <td className="py-3 px-4 text-gray-600">Ixé se sasiara</td>
                        <td className="py-3 px-4 font-bold text-green-700 bg-green-50">Se sasiara</td>
                        <td className="py-3 px-4 text-gray-400 italic">(Minha tristeza)</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('verbs')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Adjetivos →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Pronouns;
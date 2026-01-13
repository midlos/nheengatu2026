import React, { useState } from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

interface Example {
  n: string; // Nheengatu
  p: string; // Portuguese
}

interface WordItem {
  n: string; // Nheengatu
  p: string; // Portuguese
  examples: Example[];
}

interface WordCategory {
  id: string;
  title: string;
  icon: string;
  color: string; // Tailwind color name
  words: WordItem[];
}

const vocabularyData: WordCategory[] = [
  {
    id: 'store',
    title: 'Na Cidade e Compras',
    icon: '🛍️',
    color: 'blue',
    words: [
      {
        n: 'tawa', p: 'cidade / aldeia',
        examples: [
          { n: "Tawa turusú.", p: "A cidade é grande." },
          { n: "Yandé yasú tawa kití.", p: "Nós vamos para a cidade." }
        ]
      },
      {
        n: 'garapá', p: 'porto',
        examples: [
          { n: "Igara uikú garapá upé.", p: "A canoa está no porto." },
          { n: "Asú garapá kití.", p: "Vou para o porto." }
        ]
      },
      {
        n: 'piripanasawa', p: 'compra / loja',
        examples: [
          { n: "Asú piripanasawa ruka kití.", p: "Vou para a casa de compras (loja)." },
          { n: "Amunhã piripanasawa.", p: "Faço compras." }
        ]
      },
      {
        n: 'meẽsara', p: 'vendedor',
        examples: [
          { n: "Meẽsara upupeka maã-itá.", p: "O vendedor embrulha as coisas." },
          { n: "Anheẽ meẽsara supé.", p: "Falo com o vendedor." }
        ]
      },
      {
        n: 'piripana', p: 'comprar',
        examples: [
          { n: "Apiripana timbiú.", p: "Compro comida." },
          { n: "Maria upiripana xirura.", p: "Maria compra calça." }
        ]
      },
      {
        n: 'meẽ', p: 'dar / vender',
        examples: [
          { n: "Remeẽ ixé arama.", p: "Dê para mim." },
          { n: "Maria usepimeẽ.", p: "Maria paga (dá o preço/vende)." }
        ]
      },
      {
        n: 'kamixá', p: 'camisa',
        examples: [
          { n: "Aputari yepé kamixá.", p: "Quero uma camisa." },
          { n: "Kamixá puranga.", p: "Camisa bonita." }
        ]
      },
      {
        n: 'xirura', p: 'calça',
        examples: [
          { n: "Xirura pisasú.", p: "Calça nova." },
          { n: "Se xirura suruka.", p: "Minha calça está rasgada." }
        ]
      },
      {
        n: 'sekuyara', p: 'dinheiro / pagamento',
        examples: [
          { n: "Xukúi sekuyara.", p: "Eis o dinheiro." },
          { n: "Nti arikú sekuyara.", p: "Não tenho dinheiro." }
        ]
      },
      {
        n: 'sepiasuíma', p: 'barato',
        examples: [
          { n: "Kwá kamixá sepiasuíma.", p: "Esta camisa é barata." },
          { n: "Pirá sepiasuíma wií.", p: "O peixe está barato hoje." }
        ]
      },
      {
        n: 'suruka', p: 'rasgado',
        examples: [
          { n: "Kamixá suruka.", p: "Camisa rasgada." },
          { n: "I xirura suruka.", p: "A calça dele está rasgada." }
        ]
      },
      {
        n: 'muíri', p: 'quanto / quantos',
        examples: [
          { n: "Muíri taá kwá xirura?", p: "Quanto é esta calça?" },
          { n: "Muíri akayú taá rerikú?", p: "Quantos anos você tem?" }
        ]
      }
    ]
  },
  {
    id: 'time_space',
    title: 'Tempo e Espaço',
    icon: '⏳',
    color: 'orange',
    words: [
      {
        n: 'wirandé', p: 'amanhã',
        examples: [
          { n: "Asú wirandé.", p: "Vou amanhã." },
          { n: "Wirandé kurí yamunhã.", p: "Amanhã faremos." }
        ]
      },
      {
        n: 'amukwesé', p: 'anteontem',
        examples: [
          { n: "Aé usika amukwesé.", p: "Ele chegou anteontem." },
          { n: "Amukwesé suí.", p: "Desde anteontem." }
        ]
      },
      {
        n: 'mairamé', p: 'quando (futuro)',
        examples: [
          { n: "Mairamé taá resú?", p: "Quando você vai?" },
          { n: "Mairamé taá kurí usika?", p: "Quando chegará?" }
        ]
      },
      {
        n: 'ariré', p: 'depois',
        examples: [
          { n: "Ariré asú.", p: "Depois eu vou." },
          { n: "Murasí riré.", p: "Depois da festa." }
        ]
      },
      {
        n: 'kuxiíma', p: 'antigamente',
        examples: [
          { n: "Kuxiíma nti aikwé tawa.", p: "Antigamente não havia cidade." }
        ]
      },
      {
        n: 'ruakí', p: 'perto',
        examples: [
          { n: "Aikú ne ruakí.", p: "Estou perto de ti." },
          { n: "Tawa ruakí.", p: "Perto da cidade." }
        ]
      },
      {
        n: 'apekatú', p: 'longe',
        examples: [
          { n: "Pedro usú apekatú.", p: "Pedro vai para longe." },
          { n: "Paranã apekatú.", p: "O rio é longe." }
        ]
      },
      {
        n: 'ape', p: 'lá / ali',
        examples: [
          { n: "Usika ape.", p: "Chegou lá." },
          { n: "Ape aikwé siía pirá.", p: "Lá há muitos peixes." }
        ]
      }
    ]
  },
  {
    id: 'nature_body',
    title: 'Corpo e Natureza',
    icon: '🌿',
    color: 'green',
    words: [
      {
        n: 'pu', p: 'mão',
        examples: [
          { n: "Se pu i kiá.", p: "Minha mão está suja." },
          { n: "Remunde ne pu.", p: "Dê (coloque) tua mão." }
        ]
      },
      {
        n: 'tĩ', p: 'nariz / bico',
        examples: [
          { n: "Tukana tĩ.", p: "Bico de tucano." },
          { n: "Se tĩ.", p: "Meu nariz." }
        ]
      },
      {
        n: 'putira', p: 'flor',
        examples: [
          { n: "Putira puranga.", p: "Flor bonita." },
          { n: "Yané putira.", p: "Nossa flor." }
        ]
      },
      {
        n: 'mirá', p: 'madeira / pau / árvore',
        examples: [
          { n: "Igara mirá suiwara.", p: "Canoa de madeira." },
          { n: "Mirá santá.", p: "Madeira dura." }
        ]
      },
      {
        n: 'iwí', p: 'terra / chão',
        examples: [
          { n: "Iwí wirarupí.", p: "Debaixo da terra." },
          { n: "Aikú iwí upé.", p: "Estou na terra (no chão)." }
        ]
      },
      {
        n: 'amana', p: 'chuva',
        examples: [
          { n: "Aiwã amana.", p: "Vai chover (haverá chuva)." },
          { n: "Amana usika.", p: "A chuva chegou." }
        ]
      },
      {
        n: 'akayú', p: 'ano / caju',
        examples: [
          { n: "Arikú mukũi akayú.", p: "Tenho dois anos." },
          { n: "Ambaú akayú.", p: "Como caju." }
        ]
      },
      {
        n: 'tukunaré', p: 'tucunaré (peixe)',
        examples: [
          { n: "Ayuká tukunaré.", p: "Pesco tucunaré." },
          { n: "Tukunaré puranga.", p: "O tucunaré é bonito." }
        ]
      }
    ]
  },
  {
    id: 'verbs_actions',
    title: 'Ações e Verbos',
    icon: '⚡',
    color: 'red',
    words: [
      {
        n: 'munhã', p: 'fazer',
        examples: [
          { n: "Amunhã uka.", p: "Faço a casa." },
          { n: "Remunhã sangawa rupí.", p: "Faça conforme o modelo." }
        ]
      },
      {
        n: 'purungitá', p: 'falar / conversar',
        examples: [
          { n: "Apurungitá nheengatu.", p: "Falo nheengatu." },
          { n: "Yapurungitá wirandé.", p: "Conversamos amanhã." }
        ]
      },
      {
        n: 'kiri', p: 'dormir',
        examples: [
          { n: "Aé ukiri.", p: "Ele dorme." },
          { n: "Ukiri murasí riré.", p: "Dormiu depois da festa." }
        ]
      },
      {
        n: 'sendú', p: 'ouvir / escutar',
        examples: [
          { n: "Asendú nheenga.", p: "Ouço a fala (voz)." },
          { n: "Indé resendú?", p: "Você ouve?" }
        ]
      },
      {
        n: 'yeréu', p: 'virar / rolar',
        examples: [
          { n: "Uyeréu mirá.", p: "Rolou a madeira." },
          { n: "Yasí uyeréu.", p: "A lua virou (mudou)." }
        ]
      }
    ]
  },
  {
    id: 'grammar_misc',
    title: 'Gramática e Expressões',
    icon: '🔮',
    color: 'purple',
    words: [
      {
        n: 'kwá', p: 'este / isto / aqui',
        examples: [
          { n: "Kwá tawa.", p: "Esta cidade." },
          { n: "Kwá suí.", p: "Daqui." }
        ]
      },
      {
        n: 'nhaã', p: 'aquele / aquilo / lá',
        examples: [
          { n: "Nhaã apigawa.", p: "Aquele homem." },
          { n: "Nhaã tawa puxiwera.", p: "Aquela cidade é feia." }
        ]
      },
      {
        n: 'aikwé', p: 'há / existe',
        examples: [
          { n: "Aikwé pirá.", p: "Há peixe." },
          { n: "Nti aikwé.", p: "Não há." }
        ]
      },
      {
        n: 'aiwã', p: 'haverá (logo)',
        examples: [
          { n: "Aiwã amana.", p: "Vai chover." },
          { n: "Aiwã pituna.", p: "Vai anoitecer." }
        ]
      },
      {
        n: 'xukúi', p: 'eis / aqui está',
        examples: [
          { n: "Xukúi sekuyara.", p: "Eis o dinheiro." },
          { n: "Xukúi kamixá.", p: "Aqui está a camisa." }
        ]
      },
      {
        n: 'kurí', p: 'partícula de futuro',
        examples: [
          { n: "Asú kurí.", p: "Irei." },
          { n: "Wirandé kurí.", p: "Amanhã (futuro)." }
        ]
      },
      {
        n: 'arama', p: 'para (finalidade)',
        examples: [
          { n: "Ixé arama.", p: "Para mim." },
          { n: "Maã arama?", p: "Para quê?" }
        ]
      },
      {
        n: 'retana', p: 'muito / demais',
        examples: [
          { n: "Puranga retana.", p: "Muito bonito." },
          { n: "Surí retana.", p: "Muito alegre." }
        ]
      }
    ]
  }
];

const VocabularyL3: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [selectedWord, setSelectedWord] = useState<WordItem | null>(null);

  const handleNext = () => {
    onComplete();
    onNavigate('recap-l3');
  };

  return (
    <SectionContainer id="vocabulary-l3">
      {/* Drawer */}
      <div 
        className={`
          fixed inset-y-0 left-0 w-full sm:w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50
          ${selectedWord ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {selectedWord && (
          <div className="h-full flex flex-col p-6 overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-3xl font-bold text-green-800 mb-1">{selectedWord.n}</h3>
                <p className="text-xl text-gray-600 font-medium border-b-2 border-green-100 pb-2 inline-block">
                    {selectedWord.p}
                </p>
              </div>
              <button 
                onClick={() => setSelectedWord(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition text-gray-500 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Exemplos de uso</h4>
              <div className="space-y-4">
                {selectedWord.examples.map((ex, i) => (
                  <div key={i} className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100 shadow-sm">
                    <p className="font-bold text-green-800 text-lg mb-2">{ex.n}</p>
                    <p className="text-gray-600 italic">{ex.p}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
              Nheengatu - Lição 3
            </div>
          </div>
        )}
      </div>

      {/* Overlay */}
      {selectedWord && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 backdrop-blur-sm"
          onClick={() => setSelectedWord(null)}
        />
      )}

      <h2 className="text-3xl font-bold text-green-800 mb-2">📚 Vocabulário da Lição 3</h2>
      <p className="text-gray-600 mb-8">Clique nas palavras para ver exemplos de uso.</p>

      <div className="space-y-10">
        {vocabularyData.map((category) => (
          <div key={category.id}>
             <div className={`flex items-center gap-3 mb-4 pb-2 border-b-2 border-${category.color}-100`}>
                <span className="text-2xl">{category.icon}</span>
                <h3 className={`font-bold text-xl text-${category.color}-800`}>{category.title}</h3>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.words.map((word, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedWord(word)}
                    className={`
                      relative group bg-white hover:bg-${category.color}-50 p-4 rounded-xl border-2 border-gray-100 hover:border-${category.color}-300 
                      transition-all duration-300 shadow-sm hover:shadow-md text-left flex flex-col justify-between h-32
                      ${selectedWord?.n === word.n ? `ring-2 ring-${category.color}-500 border-${category.color}-500` : ''}
                    `}
                  >
                    <div>
                        <span className="text-sm text-gray-500 font-medium block mb-1">{word.p}</span>
                        <span className={`text-xl font-bold text-gray-800 group-hover:text-${category.color}-800`}>
                            {word.n}
                        </span>
                    </div>
                    
                    <div className="flex justify-end w-full">
                        <span className={`text-${category.color}-300 group-hover:text-${category.color}-500 text-2xl`}>+</span>
                    </div>
                  </button>
                ))}
             </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-12 pt-6 border-t border-gray-100">
        <button onClick={() => onNavigate('misc')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition shadow-lg">
          Próximo: Recapitulação →
        </button>
      </div>
    </SectionContainer>
  );
};

export default VocabularyL3;
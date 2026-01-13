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
    id: 'verbs',
    title: 'Verbos',
    icon: '⚡',
    color: 'red',
    words: [
      {
        n: 'pinaitika', p: 'pescar',
        examples: [
          { n: "Pedro upinaitika paranã upé.", p: "Pedro pesca no rio." },
          { n: "Ixé apinaitika siía pirá.", p: "Eu pesco muitos peixes." },
          { n: "Indé repinaitika wií.", p: "Você pesca hoje." }
        ]
      },
      {
        n: 'yawáu', p: 'fugir',
        examples: [
          { n: "Pirá uyawáu.", p: "O peixe fugiu." },
          { n: "Suú uyawáu kaá kití.", p: "A caça fugiu para a mata." },
          { n: "Aintá uyawáu.", p: "Eles fugiram." }
        ]
      },
      {
        n: 'nheẽ', p: 'falar / dizer',
        examples: [
          { n: "Maria unheẽ Pedro supé.", p: "Maria fala para Pedro." },
          { n: "Ixé anheẽ nheengatu.", p: "Eu falo nheengatu." },
          { n: "Aé nti unheẽ.", p: "Ele não fala." }
        ]
      },
      {
        n: 'sú', p: 'ir',
        examples: [
          { n: "Pedro usú igarapé kití.", p: "Pedro vai para o igarapé." },
          { n: "Ixé asú São Gabriel kití.", p: "Eu vou para São Gabriel." },
          { n: "Yandé yasú paranã upé.", p: "Nós vamos no rio." }
        ]
      },
      {
        n: 'sika', p: 'chegar',
        examples: [
          { n: "Maria usika wií.", p: "Maria chega hoje." },
          { n: "Awá taá usika?", p: "Quem chegou?" },
          { n: "Aintá usika uka upé.", p: "Eles chegam em casa." }
        ]
      },
      {
        n: 'u', p: 'comer / beber',
        examples: [
          { n: "Ixé aú ií.", p: "Eu bebo água." },
          { n: "Aé uú timbiú.", p: "Ele come comida." },
          { n: "Indé reú pirá.", p: "Você come peixe." }
        ]
      },
      {
        n: 'pitá', p: 'ficar',
        examples: [
          { n: "Maria upitá São Gabriel upé.", p: "Maria fica em São Gabriel." },
          { n: "Ixé apitá iké.", p: "Eu fico aqui." },
          { n: "Indé repitá uka upé.", p: "Você fica em casa." }
        ]
      },
      {
        n: 'putari', p: 'querer',
        examples: [
          { n: "Ixé aputari pirá.", p: "Eu quero peixe." },
          { n: "Indé reputari ií.", p: "Você quer água." },
          { n: "Pedro uputari igara.", p: "Pedro quer a canoa." }
        ]
      },
      {
        n: 'kwáu', p: 'saber / conhecer',
        examples: [
          { n: "Ixé akwáu Pedro.", p: "Eu conheço Pedro." },
          { n: "Aé nti ukwáu.", p: "Ele não sabe." },
          { n: "Indé rekwáu nheengatu?", p: "Você sabe nheengatu?" }
        ]
      },
      {
        n: 'maã', p: 'ver / olhar',
        examples: [
          { n: "Ixé amaã Pedro.", p: "Eu vejo Pedro." },
          { n: "Maria nti umaã João.", p: "Maria não vê João." },
          { n: "Indé remaã igara.", p: "Você vê a canoa." }
        ]
      }
    ]
  },
  {
    id: 'nouns',
    title: 'Substantivos e Adjetivos',
    icon: '🛶',
    color: 'teal',
    words: [
      {
        n: 'Paranãwasu', p: 'Rio Negro (Rio grande)',
        examples: [
          { n: "Paranãwasu turusú.", p: "O Rio Negro é grande." },
          { n: "Pedro uikú Paranãwasu upé.", p: "Pedro está no Rio Negro." },
          { n: "Yandé yasú Paranãwasu kití.", p: "Nós vamos para o Rio Negro." }
        ]
      },
      {
        n: 'igarapé', p: 'riacho / igarapé',
        examples: [
          { n: "Igarapé mirĩ.", p: "O igarapé é pequeno." },
          { n: "Pirá uikú igarapé upé.", p: "Tem peixe no igarapé." },
          { n: "Asú igarapé kití.", p: "Vou para o igarapé." }
        ]
      },
      {
        n: 'pindá', p: 'anzol',
        examples: [
          { n: "Pindá pisasú.", p: "O anzol é novo." },
          { n: "Mamé taá pindá?", p: "Onde está o anzol?" },
          { n: "Pedro uputári pindá.", p: "Pedro quer o anzol." }
        ]
      },
      {
        n: 'pinaitikasara', p: 'pescador',
        examples: [
          { n: "Pedro pinaitikasara.", p: "Pedro é pescador." },
          { n: "Pinaitikasara usú.", p: "O pescador vai." },
          { n: "Aé pinaitikasara katú.", p: "Ele é um bom pescador." }
        ]
      },
      {
        n: 'mirĩ', p: 'pequeno',
        examples: [
          { n: "Igara mirĩ.", p: "Canoa pequena." },
          { n: "Kurumĩ mirĩ.", p: "Menino pequeno." },
          { n: "Pirá mirĩ.", p: "Peixe pequeno." }
        ]
      },
      {
        n: 'siía', p: 'muitos / muitas',
        examples: [
          { n: "Siía pirá.", p: "Muitos peixes." },
          { n: "Siía mira.", p: "Muita gente." },
          { n: "Siía igara.", p: "Muitas canoas." }
        ]
      },
      {
        n: 'kuia', p: 'cuia',
        examples: [
          { n: "Muíri kuia taá?", p: "Quantas cuias?" },
          { n: "Kuia mirĩ.", p: "Cuia pequena." },
          { n: "Ixé aputári kuia.", p: "Eu quero a cuia." }
        ]
      }
    ]
  },
  {
    id: 'particles',
    title: 'Expressões e Gramática',
    icon: '📍',
    color: 'orange',
    words: [
      {
        n: 'eẽ', p: 'sim',
        examples: [
          { n: "Eẽ, ixé aputári.", p: "Sim, eu quero." },
          { n: "Eẽ, Pedro usú.", p: "Sim, Pedro vai." },
          { n: "Eẽ, puranga.", p: "Sim, é bom." }
        ]
      },
      {
        n: 'umbaá', p: 'não (resposta)',
        examples: [
          { n: "Umbaá, ixé nti aputári.", p: "Não, eu não quero." },
          { n: "Umbaá, nti puranga.", p: "Não, não está bom." },
          { n: "Umbaá, Maria nti uikú.", p: "Não, Maria não está." }
        ]
      },
      {
        n: 'nti', p: 'não (negativa)',
        examples: [
          { n: "Ixé nti aputári.", p: "Eu não quero." },
          { n: "Aé nti usú.", p: "Ele não vai." },
          { n: "Nti puranga.", p: "Não é bom." }
        ]
      },
      {
        n: 'wií', p: 'hoje',
        examples: [
          { n: "Wií ara puranga.", p: "Hoje o dia está bonito." },
          { n: "Maria usika wií.", p: "Maria chega hoje." },
          { n: "Asú wií.", p: "Vou hoje." }
        ]
      },
      {
        n: 'masuí', p: 'de onde',
        examples: [
          { n: "Masuí taá indé?", p: "De onde você é?" },
          { n: "Masuí Pedro?", p: "De onde é Pedro?" },
          { n: "Masuí taá aintá usika?", p: "De onde eles chegam?" }
        ]
      },
      {
        n: 'makití', p: 'para onde',
        examples: [
          { n: "Makití taá resú?", p: "Para onde você vai?" },
          { n: "Makití yasú?", p: "Para onde vamos?" },
          { n: "Makití Pedro usú?", p: "Para onde Pedro vai?" }
        ]
      },
      {
        n: 'marupí', p: 'por onde',
        examples: [
          { n: "Marupí taá usú?", p: "Por onde ele vai?" },
          { n: "Marupí yasasá?", p: "Por onde passamos?" },
          { n: "Marupí taá igarapé?", p: "Por onde é o igarapé?" }
        ]
      },
      {
        n: 'maã', p: 'o que / qual',
        examples: [
          { n: "Maã taá indé reputári?", p: "O que você quer?" },
          { n: "Maã kití taá resú?", p: "Para onde (qual lugar) você vai?" },
          { n: "Maã igara?", p: "Qual canoa?" }
        ]
      },
      {
        n: 'será', p: 'será (interrogativo)',
        examples: [
          { n: "Indé reputári será?", p: "Você quer?" },
          { n: "Aé usú será?", p: "Ele vai?" },
          { n: "Puranga será?", p: "É bom?" }
        ]
      },
      {
        n: 'upé', p: 'em (lugar)',
        examples: [
          { n: "Maria uka upé.", p: "Maria em casa." },
          { n: "Pedro paranã upé.", p: "Pedro no rio." },
          { n: "Pirá igara upé.", p: "Peixe na canoa." }
        ]
      },
      {
        n: 'kití', p: 'para (lugar)',
        examples: [
          { n: "Asú uka kití.", p: "Vou para casa." },
          { n: "Aé usú paranã kití.", p: "Ele vai para o rio." },
          { n: "Maã kití taá resú?", p: "Para onde você vai?" }
        ]
      },
      {
        n: 'supé', p: 'para (pessoa)',
        examples: [
          { n: "Anheẽ Maria supé.", p: "Falo para Maria." },
          { n: "Pedro unheẽ se supé.", p: "Pedro fala para mim." },
          { n: "Kwekatú ne supé.", p: "Obrigado a você." }
        ]
      },
      {
        n: 'irũmu', p: 'com',
        examples: [
          { n: "Maria Pedro irũmu.", p: "Maria com Pedro." },
          { n: "Asú ne irũmu.", p: "Vou com você." },
          { n: "Pirá timbiú irũmu.", p: "Peixe com comida." }
        ]
      },
      {
        n: 'suí', p: 'de (origem)',
        examples: [
          { n: "Asemú uka suí.", p: "Saio de casa." },
          { n: "Maã suí taá indé?", p: "De onde você é?" },
          { n: "Aé usika São Gabriel suí.", p: "Ele chegou de São Gabriel." }
        ]
      },
      {
        n: 'rupí', p: 'por / através',
        examples: [
          { n: "Asú paranã rupí.", p: "Vou pelo rio." },
          { n: "Maã rupí taá resú?", p: "Por onde você vai?" },
          { n: "Aé usú kaá rupí.", p: "Ele vai pela mata." }
        ]
      },
      {
        n: 'yepé', p: 'um / uma',
        examples: [
          { n: "Yepé igara.", p: "Uma canoa." },
          { n: "Yepé apigawa.", p: "Um homem." },
          { n: "Aputári yepé pirá.", p: "Quero um peixe." }
        ]
      },
      {
        n: 'mukũi', p: 'dois / duas',
        examples: [
          { n: "Mukũi apigawa.", p: "Dois homens." },
          { n: "Mukũi pirá.", p: "Dois peixes." },
          { n: "Aputári mukũi.", p: "Quero dois." }
        ]
      }
    ]
  }
];

const VocabularyL2: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [selectedWord, setSelectedWord] = useState<WordItem | null>(null);

  const handleNext = () => {
    onComplete();
    onNavigate('exercises');
  };

  return (
    <SectionContainer id="vocabulary-l2">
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
              Nheengatu - Lição 2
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

      <h2 className="text-3xl font-bold text-green-800 mb-2">📚 Vocabulário da Lição 2</h2>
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
        <button onClick={() => onNavigate('nouns')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition shadow-lg">
          Próximo: Exercícios →
        </button>
      </div>
    </SectionContainer>
  );
};

export default VocabularyL2;
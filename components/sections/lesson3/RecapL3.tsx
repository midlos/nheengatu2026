import React, { useState } from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

interface Phrase {
  n: string;
  p: string;
  context?: string;
}

interface Situation {
  id: string;
  title: string;
  icon: string;
  color: string;
  bg: string;
  border: string;
  phrases: Phrase[];
}

const situations: Situation[] = [
  {
    id: 'shopping',
    title: 'Fazer Compras',
    icon: '🛍️',
    color: 'text-emerald-800',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    phrases: [
      { n: 'Ixé aputari piripana kamixá.', p: 'Eu quero comprar camisa.' },
      { n: 'Muíri rupí taá kwá?', p: 'Quanto custa isto?' },
      { n: 'Aé sepiasuíma.', p: 'É barato.' },
      { n: 'Xukúi sekuyara.', p: 'Aqui está o dinheiro.' }
    ]
  },
  {
    id: 'possession',
    title: 'Falar de Posse',
    icon: '🔐',
    color: 'text-blue-800',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    phrases: [
      { n: 'Kwá se igara.', p: 'Esta é minha canoa.' },
      { n: 'Nhaã ne mena.', p: 'Aquele é teu marido.' },
      { n: 'Maria ruka.', p: 'Casa de Maria.' },
      { n: 'Yané tawa.', p: 'Nossa cidade.' }
    ]
  },
  {
    id: 'future',
    title: 'Falar do Futuro',
    icon: '🚀',
    color: 'text-purple-800',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    phrases: [
      { n: 'Asú kurí wirandé.', p: 'Irei amanhã.' },
      { n: 'Apiripana kurí.', p: 'Comprarei.' },
      { n: 'Mairamé taá kurí resika?', p: 'Quando você chegará?' }
    ]
  },
  {
    id: 'existence',
    title: 'Existência e Localização',
    icon: '📍',
    color: 'text-orange-800',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    phrases: [
      { n: 'Aikwé siía pirá.', p: 'Há muito peixe.' },
      { n: 'Xukúi kamixá.', p: 'Eis a camisa / Aqui está a camisa.' },
      { n: 'Kwá suí.', p: 'Daqui.' },
      { n: 'Nhaã kití.', p: 'Para lá (aquela direção).' }
    ]
  }
];

const RecapL3: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleNext = () => {
    onComplete();
    onNavigate('exercises');
  };

  const dialogueLines = [
    {
      speaker: "Maria",
      n: "Puranga ara! Ixé aputari piripana yepé kamixá.",
      p: "Bom dia! Eu quero comprar uma camisa."
    },
    {
      speaker: "Meẽsara",
      n: "Xukúi kwá kamixá. Aé pisasú retana.",
      p: "Aqui está esta camisa. Ela é muito nova."
    },
    {
      speaker: "Maria",
      n: "Muíri rupí taá kwá kamixá?",
      p: "Por quanto é esta camisa?"
    },
    {
      speaker: "Meẽsara",
      n: "Mukũi real tẽ. Aé sepiasuíma.",
      p: "Dois reais apenas. Ela é barata."
    },
    {
      speaker: "Maria",
      n: "Puranga! Apiripana kurí se mena arama.",
      p: "Bom! Comprarei (futuro) para meu marido."
    }
  ];

  return (
    <SectionContainer id="recap-l3">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔄 Recapitulação</h2>
      <p className="text-gray-600 mb-8">
        Vamos rever tudo o que aprendemos nesta lição em uma situação real: fazendo compras e falando sobre a quem as coisas pertencem.
      </p>

      {/* Dialogue Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
        <div className="bg-green-50 p-4 border-b border-green-100 flex items-center gap-3">
          <span className="text-2xl">🛍️</span>
          <h3 className="font-bold text-green-800">Na Loja (Piripanasawa Ruka)</h3>
        </div>
        
        <div className="p-6 space-y-6">
          {dialogueLines.map((line, idx) => (
            <div key={idx} className={`flex gap-4 ${line.speaker === 'Meẽsara' ? 'flex-row-reverse' : ''}`}>
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-sm shrink-0
                ${line.speaker === 'Maria' ? 'bg-pink-100 text-pink-700' : 'bg-yellow-100 text-yellow-700'}
              `}>
                {line.speaker === 'Maria' ? '👩🏽' : '🏪'}
              </div>
              
              <div className={`flex flex-col ${line.speaker === 'Meẽsara' ? 'items-end' : 'items-start'} max-w-[80%]`}>
                <div className="text-xs text-gray-400 mb-1 font-bold uppercase tracking-wider">{line.speaker}</div>
                <div className={`
                  p-4 rounded-2xl text-lg leading-relaxed shadow-sm border border-gray-100
                  ${line.speaker === 'Maria' 
                    ? 'bg-pink-50 text-gray-800 rounded-tl-none' 
                    : 'bg-yellow-50 text-gray-800 rounded-tr-none'
                  }
                `}>
                  <p className="font-bold">{line.n}</p>
                  <p className="text-sm opacity-70 mt-1 italic border-t border-black/10 pt-1">{line.p}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Points */}
      <div className="grid md:grid-cols-3 gap-4 mb-12">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
            <span>👑</span> Posse
          </h4>
          <p className="text-sm text-gray-700">
            Usamos <strong>se</strong> (meu), <strong>ne</strong> (teu) para indicar dono.
            <br/>
            <em>Ex: Se mena (meu marido).</em>
          </p>
        </div>

        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
          <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
            <span>💲</span> Preço
          </h4>
          <p className="text-sm text-gray-700">
            Perguntamos "quanto custa" usando <strong>Muíri rupí taá...?</strong>
          </p>
        </div>

        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
          <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
            <span>🚀</span> Futuro
          </h4>
          <p className="text-sm text-gray-700">
            Adicionamos <strong>kurí</strong> para indicar que a ação vai acontecer.
            <br/>
            <em>Ex: Apiripana kurí (Comprarei).</em>
          </p>
        </div>
      </div>

      {/* Situational Summary Accordion */}
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        📚 Resumo por Situações
      </h3>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {situations.map((sit) => (
          <div 
            key={sit.id}
            onClick={() => toggleExpand(sit.id)}
            className={`
              rounded-xl border-2 transition-all duration-300 cursor-pointer overflow-hidden
              ${sit.bg} ${sit.border}
              ${expandedId === sit.id ? 'shadow-md ring-2 ring-opacity-50 ring-offset-2 ring-gray-300' : 'hover:shadow-md hover:-translate-y-1'}
            `}
          >
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{sit.icon}</span>
                <h3 className={`text-xl font-bold ${sit.color}`}>{sit.title}</h3>
              </div>
              <span className={`text-2xl transition-transform duration-300 ${sit.color} ${expandedId === sit.id ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </div>

            <div className={`
              overflow-hidden transition-all duration-500 ease-in-out bg-white/50
              ${expandedId === sit.id ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}
            `}>
              <div className="p-6 pt-0 space-y-3">
                <div className="h-px w-full bg-gray-200 mb-4"></div>
                {sit.phrases.map((phrase, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100 last:border-0">
                    <span className={`font-bold text-lg ${sit.color.replace('text-', 'text-opacity-90 ')}`}>
                      {phrase.n}
                    </span>
                    <span className="text-gray-600 italic text-sm sm:text-right">
                      {phrase.p}
                      {phrase.context && <span className="text-gray-400 text-xs not-italic ml-1">{phrase.context}</span>}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('vocabulary')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition shadow-lg">
          Próximo: Exercícios →
        </button>
      </div>
    </SectionContainer>
  );
};

export default RecapL3;
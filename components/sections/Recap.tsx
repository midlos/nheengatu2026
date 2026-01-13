import React, { useState } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

interface Phrase {
  n: string; // nheengatu
  p: string; // portuguese
  context?: string;
}

interface Situation {
  id: string;
  title: string;
  icon: string;
  color: string; // tailwind color name
  bg: string;
  border: string;
  phrases: Phrase[];
}

const situations: Situation[] = [
  {
    id: 'greetings',
    title: 'Cumprimentar e Saudar',
    icon: '👋',
    color: 'text-emerald-800',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    phrases: [
      { n: 'Puranga ara!', p: 'Bom dia!' },
      { n: 'Puranga karuka!', p: 'Boa tarde!' },
      { n: 'Puranga pituna!', p: 'Boa noite!' },
      { n: 'Mayé taá indé resasá?', p: 'Como você passa?' },
      { n: 'Mayé taá indé?', p: 'Como vai você?' },
      { n: 'Mayé taá aé usasá?', p: 'Como ele/ela passa?' },
      { n: 'Mayé taá aé?', p: 'Como ele/ela está?' },
      { n: 'Ixé asasá puranga.', p: 'Eu passo bem.' },
      { n: 'Ixé puranga aikú.', p: 'Eu estou bem.' },
      { n: 'Puranga tẽ.', p: 'Tudo bem / Bem mesmo.' }
    ]
  },
  {
    id: 'intro_self',
    title: 'Apresentar-se',
    icon: '🙋',
    color: 'text-blue-800',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    phrases: [
      { n: 'Ixé Maria.', p: 'Eu sou Maria.' },
      { n: 'Ixé Pedro.', p: 'Eu sou Pedro.' },
      { n: 'Ixé kurumĩ.', p: 'Eu sou um menino.' },
      { n: 'Ixé kunhã.', p: 'Eu sou uma mulher.' },
      { n: 'Ixé puranga.', p: 'Eu sou bonito(a).' }
    ]
  },
  {
    id: 'intro_others',
    title: 'Apresentar e Identificar Outros',
    icon: '🤝',
    color: 'text-purple-800',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    phrases: [
      { n: 'Awá taá indé?', p: 'Quem é você?' },
      { n: 'Awá taá aé?', p: 'Quem é ele/ela?' },
      { n: 'Aé Pedro.', p: 'Ele é Pedro.' },
      { n: 'Aé se mena.', p: 'Ele é meu marido.' },
      { n: 'Aé se anama.', p: 'Ele/Ela é meu parente.' },
      { n: 'Aé se mũ.', p: 'Ele é meu irmão.', context: '(fala masc.)' },
      { n: 'Aé se kiwíra.', p: 'Ele é meu irmão.', context: '(fala fem.)' },
      { n: 'Nhaã apigawa Pedro.', p: 'Aquele homem é Pedro.' }
    ]
  },
  {
    id: 'politeness',
    title: 'Polidez e Despedida',
    icon: '🙏',
    color: 'text-orange-800',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    phrases: [
      { n: 'Kwekatú.', p: 'Obrigado(a).' },
      { n: 'Kwekatú reté.', p: 'Muito obrigado(a).' },
      { n: 'Indé puranga.', p: 'Você é bom/gentil. (Elogio)' },
      { n: 'Yawé.', p: 'Tchau / Adeus.' }
    ]
  }
];

const simpleDialogue = [
  { speaker: 'A', text: 'Puranga ara!', trans: 'Bom dia!' },
  { speaker: 'B', text: 'Puranga ara! Awá taá indé?', trans: 'Bom dia! Quem é você?' },
  { speaker: 'A', text: 'Ixé Maria.', trans: 'Eu sou Maria.' },
  { speaker: 'A', text: 'Mayé taá indé resasá?', trans: 'Como você passa?' },
  { speaker: 'B', text: 'Ixé puranga aikú. Kwekatú.', trans: 'Eu estou bem. Obrigado.' },
  { speaker: 'B', text: 'Nhaã Pedro. Aé se mena.', trans: 'Aquele é Pedro. Ele é meu marido.' },
  { speaker: 'A', text: 'Pedro puranga!', trans: 'Pedro é bonito!' },
  { speaker: 'B', text: 'Kwekatú. Yawé!', trans: 'Obrigado. Tchau!' },
  { speaker: 'A', text: 'Yawé!', trans: 'Tchau!' }
];

const Recap: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showDialogue, setShowDialogue] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleNext = () => {
    onComplete();
    onNavigate('exercises');
  };

  return (
    <SectionContainer id="recap">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔄 Recapitulação Situacional</h2>
      <p className="text-gray-600 mb-8">
        Aqui está um resumo do que você aprendeu, organizado por situações de uso (Nível A1).
      </p>

      {/* Categories Grid */}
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

      {/* Simple Dialogue Section */}
      <div className="bg-gradient-to-r from-teal-50 to-green-50 rounded-xl p-6 border border-teal-100 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between mb-4">
            <div>
                <h3 className="text-2xl font-bold text-teal-800">💬 Diálogo Básico</h3>
                <p className="text-gray-600">Veja como usar essas frases em uma conversa real.</p>
            </div>
            <button 
                onClick={() => setShowDialogue(!showDialogue)}
                className="mt-4 md:mt-0 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-full transition shadow-md flex items-center gap-2"
            >
                {showDialogue ? 'Esconder Diálogo' : '🗣️ Ver Exemplo'}
            </button>
        </div>

        {showDialogue && (
            <div className="bg-white rounded-xl p-6 shadow-inner animate-fadeIn space-y-4">
                {simpleDialogue.map((line, idx) => (
                    <div key={idx} className={`flex gap-4 ${line.speaker === 'B' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0 ${line.speaker === 'A' ? 'bg-blue-500' : 'bg-green-500'}`}>
                            {line.speaker}
                        </div>
                        <div className={`flex flex-col ${line.speaker === 'B' ? 'items-end' : 'items-start'}`}>
                            <div className={`px-4 py-2 rounded-2xl max-w-xs md:max-w-md ${line.speaker === 'A' ? 'bg-blue-50 text-blue-900 rounded-tl-none' : 'bg-green-50 text-green-900 rounded-tr-none'}`}>
                                <p className="font-bold text-lg">{line.text}</p>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 px-1">{line.trans}</p>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h3 className="font-bold text-gray-800 mb-2">💡 Dica de Estudo</h3>
        <p className="text-gray-600">
          Pratique o diálogo acima trocando os nomes e as informações. Tente usar <strong>"Yawé"</strong> (Tchau) ao se despedir!
        </p>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('genitive')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Exercícios →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Recap;
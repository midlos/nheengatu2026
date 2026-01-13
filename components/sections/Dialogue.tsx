import React, { useState } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

type Speaker = 'visitor1' | 'visitor2' | 'maria' | 'pedro' | 'antonio';
type TokenType = 'pronoun' | 'verb' | 'adjective' | 'noun' | 'interrogative' | 'particle' | 'name' | 'other';

interface TextSegment {
  n: string; // nheengatu
  p: string; // portuguese
  t: TokenType;
}

interface DialogueLine {
  speaker: Speaker;
  segments: TextSegment[];
}

interface VocabularyGroup {
  type: TokenType;
  label: string;
  items: { n: string; p: string }[];
}

interface DialogueBlock {
  id: number;
  lines: DialogueLine[];
  vocabulary: VocabularyGroup[];
  grammarNote?: {
    title: string;
    content: string;
    example?: string;
  };
}

const colors: Record<TokenType, string> = {
  pronoun: 'text-blue-600',
  verb: 'text-red-600',
  adjective: 'text-purple-600',
  noun: 'text-teal-700',
  interrogative: 'text-orange-600',
  particle: 'text-pink-600',
  name: 'text-gray-900',
  other: 'text-gray-500',
};

const bgColors: Record<TokenType, string> = {
  pronoun: 'bg-blue-50',
  verb: 'bg-red-50',
  adjective: 'bg-purple-50',
  noun: 'bg-teal-50',
  interrogative: 'bg-orange-50',
  particle: 'bg-pink-50',
  name: 'bg-transparent',
  other: 'bg-gray-50',
};

const speakerConfig: Record<Speaker, { name: string; emoji: string; bg: string }> = {
  visitor1: { name: 'Visitante 1', emoji: '👤', bg: 'bg-gray-100' },
  visitor2: { name: 'Visitante 2', emoji: '🧢', bg: 'bg-cyan-50' },
  maria: { name: 'Maria', emoji: '👩🏽', bg: 'bg-pink-50' },
  pedro: { name: 'Pedro', emoji: '👨🏽', bg: 'bg-blue-50' },
  antonio: { name: 'Antônio', emoji: '👦🏽', bg: 'bg-green-50' },
};

const dialogueBlocks: DialogueBlock[] = [
  // Dialog 1
  {
    id: 1,
    vocabulary: [
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'ixé', p: 'eu' }, { n: 'indé', p: 'você' }] },
      { type: 'adjective', label: 'Adjetivos', items: [{ n: 'puranga', p: 'bom/bonito' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'ara', p: 'dia' }] },
      { type: 'interrogative', label: 'Interrogativos', items: [{ n: 'awá', p: 'quem' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'taá', p: 'partícula interrogativa' }] },
    ],
    grammarNote: {
      title: "Reforço Interrogativo (taá)",
      content: "O 'taá' é utilizado para indicar que uma frase é uma pergunta, funcionando como um reforço interrogativo.",
      example: "Awá (Quem) + taá (partícula) + uikú (está) + iké (aqui)?"
    },
    lines: [
      {
        speaker: 'visitor1',
        segments: [
          { n: "Puranga", p: "Bom", t: 'adjective' },
          { n: " ", p: " ", t: 'other' },
          { n: "ara", p: "dia", t: 'noun' },
          { n: "! ", p: "! ", t: 'other' },
          { n: "Awá", p: "Quem", t: 'interrogative' },
          { n: " ", p: " ", t: 'other' },
          { n: "taá", p: "(é que)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "indé", p: "você", t: 'pronoun' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'maria',
        segments: [
          { n: "Ixé", p: "Eu", t: 'pronoun' },
          { n: " ", p: " sou ", t: 'other' },
          { n: "Maria", p: "Maria", t: 'name' },
          { n: ".", p: ".", t: 'other' },
        ]
      },
      {
        speaker: 'visitor1',
        segments: [
          { n: "Indé", p: "Você", t: 'pronoun' },
          { n: " ", p: " é ", t: 'other' },
          { n: "puranga", p: "bonita", t: 'adjective' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "Maria", p: "Maria", t: 'name' },
          { n: "!", p: "!", t: 'other' },
        ]
      }
    ]
  },
  // Dialog 2
  {
    id: 2,
    vocabulary: [
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'indé', p: 'você' }] },
      { type: 'verb', label: 'Verbos', items: [{ n: 'ikú', p: 'estar' }, { n: 'sasá', p: 'passar' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'mena', p: 'marido' }, { n: 'pituna', p: 'noite' }] },
      { type: 'interrogative', label: 'Interrogativos', items: [{ n: 'awá', p: 'quem' }, { n: 'mayé', p: 'como' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'taá', p: 'partícula interrogativa' }] },
      { type: 'other', label: 'Outros', items: [{ n: 'iké', p: 'aqui' }, { n: 'tẽ', p: 'mesmo' }] },
    ],
    lines: [
      {
        speaker: 'visitor1',
        segments: [
          { n: "Awá", p: "Quem", t: 'interrogative' },
          { n: " ", p: " ", t: 'other' },
          { n: "taá", p: "(é que)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "uikú", p: "está", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "iké", p: "aqui", t: 'other' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'pedro',
        segments: [
          { n: "Pedro", p: "Pedro", t: 'name' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "Maria mena", p: "marido de Maria", t: 'noun' }, 
          { n: ", ", p: ", ", t: 'other' },
          { n: "uikú", p: "está", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "iké", p: "aqui", t: 'other' },
          { n: ".", p: ".", t: 'other' },
        ]
      },
      {
        speaker: 'visitor1',
        segments: [
          { n: "Puranga", p: "Boa", t: 'adjective' },
          { n: " ", p: " ", t: 'other' },
          { n: "pituna", p: "noite", t: 'noun' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "Pedro", p: "Pedro", t: 'name' },
          { n: "! ", p: "! ", t: 'other' },
          { n: "Mayé", p: "Como", t: 'interrogative' },
          { n: " ", p: " ", t: 'other' },
          { n: "taá", p: "(é que)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "indé", p: "você", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "resasá", p: "passa", t: 'verb' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'pedro',
        segments: [
          { n: "Puranga", p: "bem", t: 'adjective' },
          { n: " ", p: " ", t: 'other' },
          { n: "tẽ", p: "mesmo", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "asasá", p: "passo", t: 'verb' },
          { n: ".", p: ".", t: 'other' },
        ]
      }
    ]
  },
  // Dialog 3
  {
    id: 3,
    vocabulary: [
      { type: 'interrogative', label: 'Interrogativos', items: [{ n: 'awá', p: 'quem' }] },
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'aé', p: 'ele' }, { n: 'aintá', p: 'eles' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'mimbira', p: 'filho' }, { n: 'anama-itá', p: 'parentes' }, { n: 'karuka', p: 'tarde' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'taá', p: 'partícula interrogativa' }] },
      { type: 'other', label: 'Outros', items: [{ n: 'Kwekatú', p: 'obrigado' }, { n: 'reté', p: 'muito' }] },
    ],
    lines: [
      {
        speaker: 'visitor1',
        segments: [
          { n: "Awá", p: "Quem", t: 'interrogative' },
          { n: " ", p: " ", t: 'other' },
          { n: "taá", p: "(é que)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "aé", p: "ele", t: 'pronoun' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'visitor2',
        segments: [
          { n: "Aé", p: "Ele", t: 'pronoun' },
          { n: " ", p: " é ", t: 'other' },
          { n: "Antônio", p: "Antônio", t: 'name' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "Maria mimbira", p: "filho de Maria", t: 'noun' },
          { n: ". ", p: ". ", t: 'other' },
          { n: "Pedro", p: "Pedro", t: 'name' },
          { n: ", ", p: " e ", t: 'other' },
          { n: "Antônio", p: "Antônio", t: 'name' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "aintá", p: "eles", t: 'pronoun' },
          { n: " ", p: " são ", t: 'other' },
          { n: "Maria anama-itá", p: "familiares de Maria", t: 'noun' },
          { n: ".", p: ".", t: 'other' },
        ]
      },
      {
        speaker: 'visitor1',
        segments: [
          { n: "Puranga", p: "Boa", t: 'adjective' },
          { n: " ", p: " ", t: 'other' },
          { n: "karuka", p: "tarde", t: 'noun' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "Antônio", p: "Antônio", t: 'name' },
          { n: "! ", p: "! ", t: 'other' },
          { n: "Indé", p: "Você", t: 'pronoun' },
          { n: " ", p: " é ", t: 'other' },
          { n: "puranga", p: "bonito", t: 'adjective' },
          { n: "!", p: "!", t: 'other' },
        ]
      },
      {
        speaker: 'antonio',
        segments: [
          { n: "Kwekatú", p: "Obrigado", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "reté", p: "Muito", t: 'other' },
          { n: "!", p: "!", t: 'other' },
        ]
      }
    ]
  }
];

const Dialogue: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [revealedLines, setRevealedLines] = useState<Set<string>>(new Set());

  const toggleLine = (groupId: number, lineId: number) => {
    const key = `${groupId}-${lineId}`;
    const newSet = new Set(revealedLines);
    if (newSet.has(key)) newSet.delete(key);
    else newSet.add(key);
    setRevealedLines(newSet);
  };

  const showAll = () => {
    const all = new Set<string>();
    dialogueBlocks.forEach((block, gId) => {
      block.lines.forEach((_, lId) => all.add(`${gId}-${lId}`));
    });
    setRevealedLines(all);
  };

  const hideAll = () => setRevealedLines(new Set());

  const handleNext = () => {
    onComplete();
    onNavigate('vocabulary');
  };

  return (
    <SectionContainer id="dialogue">
      <h2 className="text-3xl font-bold text-green-800 mb-2">💬 Maria Anama</h2>
      <p className="text-xl text-gray-500 mb-6">A Família de Maria</p>

      {/* Main Legend */}
      <div className="flex flex-wrap gap-2 mb-6 text-xs bg-white p-3 rounded-lg shadow-sm border border-gray-100">
        <span className="font-bold text-gray-500 flex items-center">Legenda:</span>
        <span className="text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">Pronome</span>
        <span className="text-red-600 font-bold bg-red-50 px-2 py-1 rounded">Verbo</span>
        <span className="text-purple-600 font-bold bg-purple-50 px-2 py-1 rounded">Adjetivo</span>
        <span className="text-teal-700 font-bold bg-teal-50 px-2 py-1 rounded">Substantivo</span>
        <span className="text-orange-600 font-bold bg-orange-50 px-2 py-1 rounded">Interrogativo</span>
        <span className="text-pink-600 font-bold bg-pink-50 px-2 py-1 rounded">Partícula</span>
      </div>

      <div className="space-y-16 mb-12">
        {dialogueBlocks.map((block, blockIdx) => (
          <div key={block.id} className="relative">
             
            {/* Dialogue Header */}
            <div className="flex items-center gap-4 mb-4">
                 <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg shadow-md z-10">
                    {block.id}
                 </div>
                 <h3 className="text-xl font-bold text-gray-800">Diálogo {block.id}</h3>
                 <div className="h-px bg-gray-200 flex-1"></div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Left Column: Context Vocabulary */}
                <div className="lg:w-1/3 order-2 lg:order-1">
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5 sticky top-24">
                        <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4 border-b pb-2">Vocabulário deste trecho</h4>
                        <div className="space-y-4">
                            {block.vocabulary.map((group, idx) => (
                                <div key={idx}>
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${bgColors[group.type]} ${colors[group.type]}`}>
                                        {group.label}
                                    </span>
                                    <ul className="mt-1 space-y-1">
                                        {group.items.map((item, i) => (
                                            <li key={i} className="text-sm flex justify-between border-b border-gray-50 border-dashed last:border-0 py-1">
                                                <span className={`font-bold ${colors[group.type]}`}>{item.n}</span>
                                                <span className="text-gray-500 italic text-right">{item.p}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        
                        {/* Grammar Note */}
                        {block.grammarNote && (
                          <div className="mt-6 bg-pink-50 rounded-lg p-3 border border-pink-100">
                             <div className="flex items-center gap-2 mb-2">
                                <span className="text-lg">💡</span>
                                <h5 className="font-bold text-pink-800 text-sm">{block.grammarNote.title}</h5>
                             </div>
                             <p className="text-xs text-gray-700 leading-relaxed">
                                {block.grammarNote.content}
                             </p>
                             {block.grammarNote.example && (
                                <p className="text-xs text-pink-700 mt-2 font-medium italic">
                                   Ex: {block.grammarNote.example}
                                </p>
                             )}
                          </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Chat Bubbles */}
                <div className="lg:w-2/3 order-1 lg:order-2 space-y-6">
                    {block.lines.map((line, lineIdx) => {
                        const config = speakerConfig[line.speaker];
                        const isRevealed = revealedLines.has(`${blockIdx}-${lineIdx}`);
                        
                        return (
                        <div 
                            key={lineIdx}
                            className="group"
                        >
                            <div className="flex gap-4 items-start">
                            {/* Avatar */}
                            <div className={`
                                flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-sm border-2 border-white ring-2 ring-gray-50 transition-transform transform group-hover:scale-110 cursor-pointer
                                ${config.bg}
                            `}
                            >
                                {config.emoji}
                            </div>

                            {/* Bubble */}
                            <div className="flex-1 cursor-pointer" onClick={() => toggleLine(blockIdx, lineIdx)}>
                                <div className="flex items-center gap-2 mb-1 pl-1">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    {config.name}
                                </span>
                                </div>
                                
                                <div className="bg-white hover:bg-green-50/30 p-4 rounded-2xl rounded-tl-none border border-gray-100 transition-all shadow-sm hover:shadow-md relative overflow-hidden">
                                    {/* Accent line on left */}
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gray-100 to-transparent"></div>
                                    
                                    <p className="text-lg leading-relaxed pl-2">
                                        {line.segments.map((seg, i) => (
                                            <span key={i} className={`${colors[seg.t]} font-semibold`}>{seg.n}</span>
                                        ))}
                                    </p>
                                    
                                    {/* Translation */}
                                    <div className={`
                                    overflow-hidden transition-all duration-500 ease-in-out pl-2
                                    ${isRevealed ? 'max-h-32 opacity-100 mt-3 pt-3 border-t border-gray-100' : 'max-h-0 opacity-0'}
                                    `}>
                                        <p className="text-base">
                                            {line.segments.map((seg, i) => (
                                                <span key={i} className={`${colors[seg.t]} opacity-70`}>{seg.p}</span>
                                            ))}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        );
                    })}
                </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 mb-8 justify-center md:justify-start">
        <button onClick={showAll} className="bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold py-2 px-6 rounded-full transition shadow-sm">
          👁️ Mostrar Todas
        </button>
        <button onClick={hideAll} className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-full transition shadow-sm">
          🙈 Esconder Todas
        </button>
      </div>

      <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
        <button onClick={() => onNavigate('phonemes')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Vocabulário →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Dialogue;
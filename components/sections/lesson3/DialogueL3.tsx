import React, { useState } from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

type Speaker = 'narrator' | 'maria' | 'seller';
type TokenType = 'pronoun' | 'verb' | 'adjective' | 'noun' | 'interrogative' | 'particle' | 'name' | 'other' | 'adverb';

interface TextSegment {
  n: string; // nheengatu
  p: string | React.ReactNode; // portuguese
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
  adverb: 'text-amber-600',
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
  adverb: 'bg-amber-50',
};

const speakerConfig: Record<Speaker, { name: string; emoji: string; bg: string }> = {
  narrator: { name: 'Narrador', emoji: '📖', bg: 'bg-gray-100' },
  maria: { name: 'Maria', emoji: '👩🏽', bg: 'bg-pink-50' },
  seller: { name: 'Meẽsara', emoji: '🏪', bg: 'bg-yellow-50' },
};

const dialogueBlocks: DialogueBlock[] = [
  {
    id: 1,
    vocabulary: [
      { type: 'verb', label: 'Verbos', items: [{ n: 'semu', p: 'sair' }, { n: 'sú', p: 'ir' }, { n: 'piripana', p: 'comprar' }, { n: 'sika', p: 'chegar' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'igara', p: 'canoa' }, { n: 'maã', p: 'coisa' }, { n: 'mimbira', p: 'filho' }, { n: 'piripanasawa ruka', p: 'loja' }] },
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'aé', p: 'ele/ela' }, { n: 'i', p: 'seu/sua' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'irũmu', p: 'com' }, { n: 'kití', p: 'para' }, { n: 'kurí', p: 'futuro' }, { n: 'supé', p: 'para' }, { n: 'yepé', p: 'um/uma' }] },
      { type: 'adverb', label: 'Advérbios', items: [{ n: 'ape', p: 'lá' }] },
    ],
    lines: [
      {
        speaker: 'narrator',
        segments: [
          { n: "Maria", p: "Maria", t: 'name' },
          { n: " ", p: " ", t: 'other' },
          { n: "usemu", p: "sai", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "igara", p: "canoa", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "irũmu", p: "com", t: 'particle' },
          { n: ". ", p: ". ", t: 'other' },
          { n: "Aé", p: "Ela", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "usú", p: "vai", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "São Gabriel", p: "São Gabriel", t: 'name' },
          { n: " ", p: " ", t: 'other' },
          { n: "kití", p: "para", t: 'particle' },
          { n: ".", p: ".", t: 'other' },
        ]
      },
      {
        speaker: 'narrator',
        segments: [
          { n: "Aé", p: "Ela", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "upiripana", p: "compra", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "kurí", p: "(futuro)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "maã-itá", p: "coisas", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "i", p: "seu/sua", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "mimbira", p: "filho", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "supé", p: "para", t: 'particle' },
          { n: ".", p: ".", t: 'other' },
        ]
      },
      {
        speaker: 'narrator',
        segments: [
          { n: "Aé", p: "Ela", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "usika", p: "chega", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "ape", p: "lá", t: 'adverb' },
          { n: ", ", p: ", ", t: 'other' },
          { n: "usú", p: "vai", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "yepé", p: "uma", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "piripanasawa ruka", p: "loja (casa de compras)", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "kití", p: "para", t: 'particle' },
          { n: ".", p: ".", t: 'other' },
        ]
      }
    ]
  },
  {
    id: 2,
    vocabulary: [
      { type: 'verb', label: 'Verbos', items: [{ n: 'putari', p: 'querer' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'kamixá', p: 'camisa' }, { n: 'mimbira', p: 'filho' }] },
      { type: 'adjective', label: 'Adjetivos', items: [{ n: 'puranga', p: 'bonita' }, { n: 'sepiasuíma', p: 'barata' }] },
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'ixé', p: 'eu' }, { n: 'se', p: 'meu' }, { n: 'aé', p: 'ela' }, { n: 'kwá', p: 'esta' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'yepé', p: 'uma' }, { n: 'supé', p: 'para' }] },
      { type: 'adverb', label: 'Advérbios', items: [{ n: 'retana', p: 'muito' }] },
    ],
    lines: [
      {
        speaker: 'maria',
        segments: [
          { n: "Ixé", p: "Eu", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "aputari", p: "quero", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "yepé", p: "uma", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "kamixá", p: "camisa", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "se", p: "meu", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "mimbira", p: "filho", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "supé", p: "para", t: 'particle' },
          { n: ".", p: ".", t: 'other' },
        ]
      },
      {
        speaker: 'seller',
        segments: [
          { n: "Kwá", p: "Esta", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "kamixá", p: "camisa", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "puranga", p: "bonita", t: 'adjective' },
          { n: " ", p: " ", t: 'other' },
          { n: "retana", p: "muito", t: 'adverb' },
          { n: ".", p: ".", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "Aé", p: "Ela", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "sepiasuíma", p: "barata", t: 'adjective' },
          { n: ".", p: ".", t: 'other' },
        ]
      }
    ]
  },
  {
    id: 3,
    vocabulary: [
      { type: 'verb', label: 'Verbos', items: [{ n: 'putari', p: 'querer' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'mena', p: 'marido' }, { n: 'xirura', p: 'calça' }, { n: 'real', p: 'real' }] },
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'indé', p: 'você' }, { n: 'ne', p: 'teu' }, { n: 'aé', p: 'ele' }, { n: 'kwá', p: 'esta' }] },
      { type: 'adjective', label: 'Adjetivos', items: [{ n: 'pisasú', p: 'nova' }] },
      { type: 'interrogative', label: 'Perguntas', items: [{ n: 'maã', p: 'o que' }, { n: 'muíri', p: 'quanto' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'taá', p: 'interrog.' }, { n: 'supé', p: 'para' }, { n: 'yepé', p: 'uma' }, { n: 'rupí', p: 'por' }] },
      { type: 'other', label: 'Numerais', items: [{ n: 'mukũi', p: 'dois' }] },
    ],
    grammarNote: {
        title: "Perguntando o Preço",
        content: "Para perguntar 'quanto custa', usa-se 'Muíri rupí taá...?' (Por quanto é...?).",
        example: "Muíri rupí taá kwá xirura?"
    },
    lines: [
      {
        speaker: 'seller',
        segments: [
          { n: "Maã", p: "O que", t: 'interrogative' },
          { n: " ", p: " ", t: 'other' },
          { n: "taá", p: "(é que)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "indé", p: "você", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "reputari", p: "quer", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "ne", p: "teu", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "mena", p: "marido", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "supé", p: "para", t: 'particle' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'maria',
        segments: [
          { n: "Aé", p: "Ele", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "uputari", p: "quer", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "yepé", p: "uma", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "xirura", p: "calça", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "pisasú", p: "nova", t: 'adjective' },
          { n: ".", p: ".", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "Muíri", p: "Quanto", t: 'interrogative' },
          { n: " ", p: " ", t: 'other' },
          { n: "rupí", p: "por", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "taá", p: "(é que)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "kwá", p: "esta", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "xirura", p: "calça", t: 'noun' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'seller',
        segments: [
          { n: "Mukũi", p: "Dois", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "real", p: "reais", t: 'noun' },
          { n: ".", p: ".", t: 'other' },
        ]
      }
    ]
  },
  {
    id: 4,
    vocabulary: [
      { type: 'verb', label: 'Verbos', items: [{ n: 'putari', p: 'querer' }, { n: 'piripana', p: 'comprar' }] },
      { type: 'noun', label: 'Substantivos', items: [{ n: 'xirura', p: 'calça' }, { n: 'maã', p: 'coisa' }, { n: 'sekuyara', p: 'dinheiro' }] },
      { type: 'pronoun', label: 'Pronomes', items: [{ n: 'indé', p: 'você' }, { n: 'ixé', p: 'mim' }] },
      { type: 'particle', label: 'Partículas', items: [{ n: 'nti', p: 'não' }, { n: 'ne', p: 'nenhuma' }, { n: 'arama', p: 'para' }, { n: 'kurí', p: 'futuro' }] },
      { type: 'other', label: 'Expressões', items: [{ n: 'xukúi', p: 'eis/aqui está' }, { n: 'umbaá', p: 'não' }] },
      { type: 'adverb', label: 'Advérbios', items: [{ n: 'ariré', p: 'depois' }] },
    ],
    lines: [
      {
        speaker: 'seller',
        segments: [
          { n: "Xukúi", p: "Eis/Aqui está", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "xirura", p: "a calça", t: 'noun' },
          { n: ".", p: ".", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "Nti", p: "Não", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "reputari", p: "quer", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "ne", p: "nenhuma", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "maã", p: "coisa", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "indé", p: "você", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "arama", p: "para", t: 'particle' },
          { n: "?", p: "?", t: 'other' },
        ]
      },
      {
        speaker: 'maria',
        segments: [
          { n: "Umbaá", p: "Não", t: 'other' },
          { n: ". ", p: ". ", t: 'other' },
          { n: "Ariré", p: "Depois", t: 'adverb' },
          { n: " ", p: " ", t: 'other' },
          { n: "kurí", p: "(futuro)", t: 'particle' },
          { n: " ", p: " ", t: 'other' },
          { n: "apiripana", p: "compro", t: 'verb' },
          { n: " ", p: " ", t: 'other' },
          { n: "maã-itá", p: "coisas", t: 'noun' },
          { n: " ", p: " ", t: 'other' },
          { n: "ixé", p: "mim", t: 'pronoun' },
          { n: " ", p: " ", t: 'other' },
          { n: "arama", p: "para", t: 'particle' },
          { n: ".", p: ".", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "Xukúi", p: "Eis", t: 'other' },
          { n: " ", p: " ", t: 'other' },
          { n: "sekuyara", p: "dinheiro", t: 'noun' },
          { n: ".", p: ".", t: 'other' },
        ]
      }
    ]
  }
];

const DialogueL3: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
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
    onNavigate('possessives');
  };

  return (
    <SectionContainer id="dialogue">
      <h2 className="text-3xl font-bold text-green-800 mb-2">💬 São Gabriel Upé</h2>
      <p className="text-xl text-gray-500 mb-6">Em São Gabriel</p>

      {/* Main Legend */}
      <div className="flex flex-wrap gap-2 mb-6 text-xs bg-white p-3 rounded-lg shadow-sm border border-gray-100">
        <span className="font-bold text-gray-500 flex items-center">Legenda:</span>
        <span className="text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">Pronome</span>
        <span className="text-red-600 font-bold bg-red-50 px-2 py-1 rounded">Verbo</span>
        <span className="text-purple-600 font-bold bg-purple-50 px-2 py-1 rounded">Adjetivo</span>
        <span className="text-teal-700 font-bold bg-teal-50 px-2 py-1 rounded">Substantivo</span>
        <span className="text-orange-600 font-bold bg-orange-50 px-2 py-1 rounded">Interrogativo</span>
        <span className="text-pink-600 font-bold bg-pink-50 px-2 py-1 rounded">Partícula</span>
        <span className="text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded">Advérbio</span>
      </div>

      <div className="space-y-16 mb-12">
        {dialogueBlocks.map((block, blockIdx) => (
          <div key={block.id} className="relative">
             
            {/* Dialogue Header */}
            <div className="flex items-center gap-4 mb-4">
                 <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg shadow-md z-10">
                    {block.id}
                 </div>
                 <h3 className="text-xl font-bold text-gray-800">Parte {block.id}</h3>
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
                          <div className="mt-6 bg-yellow-50 rounded-lg p-3 border border-yellow-100">
                             <div className="flex items-center gap-2 mb-2">
                                <span className="text-lg">💡</span>
                                <h5 className="font-bold text-yellow-800 text-sm">{block.grammarNote.title}</h5>
                             </div>
                             <p className="text-xs text-gray-700 leading-relaxed">
                                {block.grammarNote.content}
                             </p>
                             {block.grammarNote.example && (
                                <p className="text-xs text-yellow-700 mt-2 font-medium italic">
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
        <button onClick={() => onNavigate('intro')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Pronomes Possessivos →
        </button>
      </div>
    </SectionContainer>
  );
};

export default DialogueL3;
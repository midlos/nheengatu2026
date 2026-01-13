import React, { useState, useEffect } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

interface MatchItem {
    id: number;
    word: string;
    pairId: number;
}

const initialLeftItems: MatchItem[] = [
    { id: 1, word: "puranga", pairId: 1 },
    { id: 2, word: "pisasú", pairId: 2 },
    { id: 3, word: "pixuna", pairId: 3 },
    { id: 4, word: "kweré (se)", pairId: 4 },
    { id: 5, word: "pusé (se)", pairId: 5 }
];

const initialRightItems: MatchItem[] = [
    { id: 1, word: "bonito", pairId: 1 },
    { id: 2, word: "novo", pairId: 2 },
    { id: 3, word: "preto", pairId: 3 },
    { id: 4, word: "cansado", pairId: 4 },
    { id: 5, word: "pesado", pairId: 5 }
];

const Exercises: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  // Exercise 2 State
  const [conjInputs, setConjInputs] = useState<string[]>(Array(5).fill(''));
  const [conjStatus, setConjStatus] = useState<('correct' | 'incorrect' | 'neutral')[]>(Array(5).fill('neutral'));
  
  // Exercise 3 State
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({}); // leftId -> rightId
  const [shuffledRightItems, setShuffledRightItems] = useState<MatchItem[]>([]);

  useEffect(() => {
    setShuffledRightItems([...initialRightItems].sort(() => Math.random() - 0.5));
  }, []);

  const checkConj = () => {
    const answers = [
        "resasá puranga", "usasá puranga", "yasasá puranga", "pesasá puranga", "usasá puranga"
    ];
    const newStatus = conjInputs.map((val, i) => 
        val.toLowerCase().trim() === answers[i] ? 'correct' : 'incorrect'
    );
    // @ts-ignore
    setConjStatus(newStatus);
  };

  const handleMatch = (id: number, side: 'left' | 'right') => {
    if (side === 'left') {
        if (matches[id]) return; // already matched
        setSelectedLeft(id);
    } else {
        // right side click
        if (selectedLeft === null) return;
        // Check if this right item is already matched
        if (Object.values(matches).includes(id)) return;

        setMatches(prev => ({...prev, [selectedLeft]: id}));
        setSelectedLeft(null);
    }
  };

  const checkMatching = () => {
      let correct = 0;
      Object.entries(matches).forEach(([leftId, rightId]) => {
          const l = initialLeftItems.find(i => i.id === Number(leftId));
          const r = initialRightItems.find(i => i.id === rightId);
          if (l && r && l.pairId === r.pairId) correct++;
      });
      alert(`Você acertou ${correct} de 5 combinações!`);
  };

  const handleNext = () => {
    onComplete();
    onNavigate('quiz');
  };

  return (
    <SectionContainer id="exercises">
      <h2 className="text-3xl font-bold text-green-800 mb-6">✏️ Purakisaua-itá (Exercícios)</h2>

      {/* Exercise 1 */}
      <div className="mb-8 bg-blue-50 rounded-xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-800 mb-4">I. Resuaxara (Responda)</h3>
        <div className="space-y-4">
            {[
                { q: "Awá taá indé?", hint: "Quem é você?" },
                { q: "Mayé taá indé resasá?", hint: "Como você passa/está?" },
                { q: "Awá taá Maria mena?", hint: "Quem é o marido de Maria?" },
                { q: "Awá taá Maria mimbira?", hint: "Quem é o filho de Maria?" },
                { q: "Awá taá Pedro?", hint: "Quem é Pedro?" },
                { q: "Mayé taá uikú ara?", hint: "Como está o dia?" }
            ].map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-lg">
                    <p className="font-bold text-blue-800 mb-2">{i+1}. {item.q}</p>
                    <input type="text" className="w-full p-2 border-2 border-blue-200 rounded-lg" placeholder={item.hint} />
                </div>
            ))}
        </div>
      </div>

      {/* Exercise 2 */}
      <div className="mb-8 bg-green-50 rounded-xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-green-800 mb-4">II. Remupinima sangaua rupi (Escreva conforme o modelo)</h3>
        <p className="text-gray-600 mb-4">Complete a conjugação de "asasá puranga" (passar bem):</p>
        <div className="grid md:grid-cols-2 gap-3 mb-4">
            <div className="bg-white p-3 rounded-lg flex items-center gap-2">
                <span className="font-bold w-16">Ixé</span>
                <input type="text" value="asasá puranga" className="flex-1 p-2 border rounded bg-green-50 text-gray-500" disabled />
            </div>
            {['Indé', 'Aé', 'Yandé', 'Penhẽ', 'Aintá'].map((p, i) => (
                <div key={i} className="bg-white p-3 rounded-lg flex items-center gap-2">
                    <span className="font-bold w-16">{p}</span>
                    <input 
                        type="text" 
                        className={`
                            flex-1 p-2 border-2 rounded outline-none
                            ${conjStatus[i] === 'correct' ? 'border-green-500 bg-green-50' : ''}
                            ${conjStatus[i] === 'incorrect' ? 'border-red-500 bg-red-50' : 'border-green-200'}
                        `}
                        value={conjInputs[i]}
                        onChange={e => {
                            const newInputs = [...conjInputs];
                            newInputs[i] = e.target.value;
                            setConjInputs(newInputs);
                        }}
                    />
                </div>
            ))}
        </div>
        <button onClick={checkConj} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition">
            Verificar
        </button>
      </div>

      {/* Exercise 3 */}
      <div className="mb-8 bg-purple-50 rounded-xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-purple-800 mb-4">III. Arraste para Combinar</h3>
        <p className="text-gray-600 mb-4">Clique em um item da esquerda e depois no correspondente da direita:</p>
        <div className="grid md:grid-cols-2 gap-8 mb-4">
            <div className="space-y-2">
                {initialLeftItems.map((item) => (
                    <div 
                        key={item.id}
                        onClick={() => handleMatch(item.id, 'left')}
                        className={`
                            p-3 rounded-lg cursor-pointer text-center font-bold border-2 transition-all flex items-center justify-center gap-2
                            ${matches[item.id] ? 'bg-purple-200 border-purple-400 opacity-50' : 'bg-green-100 hover:bg-green-200 border-transparent'}
                            ${selectedLeft === item.id ? 'ring-4 ring-yellow-400' : ''}
                        `}
                    >
                        {item.word}
                    </div>
                ))}
            </div>
            <div className="space-y-2">
                {shuffledRightItems.map((item) => {
                    const isMatched = Object.values(matches).includes(item.id);
                    return (
                        <div 
                            key={item.id}
                            onClick={() => handleMatch(item.id, 'right')}
                            className={`
                                p-3 rounded-lg cursor-pointer text-center border-2 transition-all
                                ${isMatched ? 'bg-purple-200 border-purple-400 opacity-50' : 'bg-blue-100 hover:bg-blue-200 border-transparent'}
                            `}
                        >
                            {item.word}
                        </div>
                    );
                })}
            </div>
        </div>
        <button onClick={checkMatching} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition">
            Verificar Respostas
        </button>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('genitive')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Quiz Final →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Exercises;
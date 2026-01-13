import React, { useState } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

const Genitive: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [inputs, setInputs] = useState<string[]>(['', '', '']);
  const [status, setStatus] = useState<('correct' | 'incorrect' | 'neutral')[]>(['neutral', 'neutral', 'neutral']);

  const items = [
    { portuguese: "casa de Maria", answer: "Maria ruka" },
    { portuguese: "canoa de Pedro", answer: "Pedro igara" },
    { portuguese: "filho de Ana", answer: "Ana mimbira" }
  ];

  const handleBlur = (index: number) => {
    const val = inputs[index].trim().toLowerCase();
    const ans = items[index].answer.toLowerCase();
    const newStatus = [...status];
    if (val === ans) newStatus[index] = 'correct';
    else if (val !== '') newStatus[index] = 'incorrect';
    else newStatus[index] = 'neutral';
    setStatus(newStatus);
  };

  const handleChange = (index: number, val: string) => {
    const newInputs = [...inputs];
    newInputs[index] = val;
    setInputs(newInputs);
  };

  const handleNext = () => {
    onComplete();
    onNavigate('recap');
  };

  return (
    <SectionContainer id="genitive">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔗 Relação Genitiva</h2>
      <p className="text-gray-600 mb-6">Em nheengatu, não existe preposição "de". A ordem é invertida!</p>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-blue-800 mb-4">📐 Regra: Ordem Invertida</h3>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-lg mb-4">
          <div className="bg-white px-4 py-2 rounded-lg shadow">
            <span className="text-gray-500 text-sm block">Português:</span>
            <span className="font-bold">A de B</span>
          </div>
          <span className="text-2xl transform rotate-90 md:rotate-0">→</span>
          <div className="bg-white px-4 py-2 rounded-lg shadow">
            <span className="text-gray-500 text-sm block">Nheengatu:</span>
            <span className="font-bold text-green-700">B A</span>
          </div>
        </div>
        <p className="text-center text-gray-600">Similar ao inglês: "menino de escritório" = "office boy"</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-green-50 p-5 rounded-xl shadow-sm">
          <h4 className="font-bold text-green-800 mb-3">Exemplos:</h4>
          <div className="space-y-3">
            {[
              ['Joana mena', 'marido de Joana'],
              ['Pedro igara', 'canoa de Pedro'],
              ['paranã ií', 'água do rio'],
              ['Maria mimbira', 'filho de Maria']
            ].map(([n, p], i) => (
              <div key={i} className="bg-white p-3 rounded-lg flex justify-between">
                <p className="font-bold text-green-700">{n}</p>
                <p className="text-gray-600 text-sm">{p}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-purple-50 p-5 rounded-xl shadow-sm">
          <h4 className="font-bold text-purple-800 mb-3">🎮 Pratique!</h4>
          <p className="text-gray-600 mb-4">Como se diz em nheengatu?</p>
          <div className="space-y-4">
            {items.map((item, i) => (
              <div key={i} className="bg-white p-3 rounded-lg">
                <p className="text-gray-600 mb-2 font-medium">{item.portuguese}:</p>
                <input 
                  type="text" 
                  className={`
                    w-full p-2 border-2 rounded-lg outline-none
                    ${status[i] === 'correct' ? 'border-green-500 bg-green-50' : ''}
                    ${status[i] === 'incorrect' ? 'border-red-500 bg-red-50' : 'border-purple-200'}
                  `}
                  placeholder="Digite em nheengatu..."
                  value={inputs[i]}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onBlur={() => handleBlur(i)}
                />
                {status[i] === 'correct' && <p className="text-green-600 mt-1 text-sm font-bold animate-bounce-in">✓ Correto!</p>}
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs text-gray-500 italic">
            *Dica: Para "casa de Maria", lembre-se que "uka" muda para "ruka" quando tem dono.
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('adjectives')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Recapitulação →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Genitive;
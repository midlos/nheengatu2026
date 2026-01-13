import React, { useState } from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const ExercisesL3: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('quiz');
  };

  // Exercise 1: Possessives
  const [possessiveInputs, setPossessiveInputs] = useState(['', '', '', '']);
  const [possessiveStatus, setPossessiveStatus] = useState<('neutral' | 'correct' | 'incorrect')[]>(['neutral', 'neutral', 'neutral', 'neutral']);
  const possessiveAnswers = [
    { label: "Minha canoa", correct: "se igara" },
    { label: "Teu marido", correct: "ne mena" },
    { label: "Nossa casa", correct: "yané ruka" },
    { label: "Filho dele", correct: "i mimbira" }
  ];

  const checkPossessive = (idx: number) => {
    const val = possessiveInputs[idx].toLowerCase().trim();
    const correct = possessiveAnswers[idx].correct;
    const newStatus = [...possessiveStatus];
    newStatus[idx] = val === correct ? 'correct' : 'incorrect';
    setPossessiveStatus(newStatus);
  };

  // Exercise 2: Future Tense
  const [futureInput, setFutureInput] = useState('');
  const [futureFeedback, setFutureFeedback] = useState('');

  return (
    <SectionContainer id="exercises-l3">
      <h2 className="text-3xl font-bold text-green-800 mb-6">✏️ Purakisaua-itá (Exercícios)</h2>

      {/* I - Possessives */}
      <div className="bg-blue-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-blue-800 mb-4">I. Remupinima (Traduza com Possessivos)</h3>
        <p className="text-gray-600 mb-4">Escreva em nheengatu:</p>
        
        <div className="space-y-4">
            {possessiveAnswers.map((item, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-2 items-center bg-white p-3 rounded-lg">
                    <span className="sm:w-1/3 font-medium text-gray-700">{item.label}:</span>
                    <input 
                        type="text" 
                        className={`flex-1 border-2 rounded p-2 outline-none w-full sm:w-auto
                            ${possessiveStatus[idx] === 'correct' ? 'border-green-500 bg-green-50' : ''}
                            ${possessiveStatus[idx] === 'incorrect' ? 'border-red-500 bg-red-50' : 'border-gray-200'}
                        `}
                        value={possessiveInputs[idx]}
                        onChange={(e) => {
                            const newInputs = [...possessiveInputs];
                            newInputs[idx] = e.target.value;
                            setPossessiveInputs(newInputs);
                        }}
                    />
                    <button 
                        onClick={() => checkPossessive(idx)}
                        className="bg-blue-100 text-blue-700 px-3 py-2 rounded font-bold hover:bg-blue-200 transition w-full sm:w-auto"
                    >
                        Verificar
                    </button>
                </div>
            ))}
        </div>
      </div>

      {/* II - Future Tense */}
      <div className="bg-orange-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-orange-800 mb-4">II. O Futuro (Kurí)</h3>
        <p className="text-gray-700 mb-2">Transforme a frase para o futuro:</p>
        <div className="bg-white p-4 rounded-lg">
            <p className="mb-2 font-medium">Frase: <span className="font-bold">Ne mena usika.</span> (Teu marido chega)</p>
            <p className="text-sm text-gray-500 mb-4">Futuro: "Teu marido chegará" (Use <em>kurí</em>)</p>
            
            <div className="flex gap-2 flex-col sm:flex-row">
                <input 
                    type="text" 
                    className="flex-1 border-2 border-orange-200 rounded-lg p-2 outline-none focus:border-orange-500"
                    placeholder="Escreva em nheengatu..."
                    value={futureInput}
                    onChange={(e) => setFutureInput(e.target.value)}
                />
                <button 
                    onClick={() => {
                        const val = futureInput.toLowerCase().trim();
                        if (val === "ne mena usika kurí" || val === "ne mena usika kuri") {
                            setFutureFeedback('Correto! 🎉');
                        } else {
                            setFutureFeedback('Tente novamente. Dica: Ne mena usika kurí.');
                        }
                    }}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-700"
                >
                    Verificar
                </button>
            </div>
            {futureFeedback && (
                <p className={`mt-2 font-bold ${futureFeedback.includes('Correto') ? 'text-green-600' : 'text-red-500'}`}>
                    {futureFeedback}
                </p>
            )}
        </div>
      </div>

      {/* III - Translation */}
      <div className="bg-purple-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-purple-800 mb-4">III. Tradução</h3>
        <div className="space-y-2">
            <p><strong>1.</strong> Pedro usika paranã suí.</p>
            <p className="text-gray-600 italic border-b border-purple-200 pb-2 mb-2">Pedro chega do rio.</p>
            
            <p><strong>2.</strong> Maria unheẽ i mimbira supé.</p>
            <p className="text-gray-600 italic border-b border-purple-200 pb-2 mb-2">Maria fala para seu filho.</p>

            <p><strong>3.</strong> Aikwé siía igara garapá upé.</p>
            <p className="text-gray-600 italic border-b border-purple-200 pb-2 mb-2">Há muitas canoas no porto.</p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('vocabulary')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Quiz Final →
        </button>
      </div>
    </SectionContainer>
  );
};

export default ExercisesL3;
import React, { useState } from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const ExercisesL2: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('quiz');
  };

  // Exercise 1: Questions & Answers (Flashcard Style)
  const [qaIndex, setQaIndex] = useState(0);
  const [showQaAnswer, setShowQaAnswer] = useState(false);
  const qaData = [
    { q: "Mamé taá Pedro uikú?", a: "Pedro uikú paranã upé." },
    { q: "Awá irũmu taá Pedro uikú?", a: "Pedro uikú Maria irũmu." },
    { q: "Pedro usú será igarapé kití?", a: "Umbaá (Não). Pedro uikú paranã upé." },
    { q: "Maã taá Pedro uputári?", a: "Pedro uputári pindá-itá." }
  ];

  // Exercise 2: Transform with Interrogatives (Drag/Drop sim)
  const [transformInput, setTransformInput] = useState('');
  const [transformFeedback, setTransformFeedback] = useState<string | null>(null);
  const correctTransform = "maã kití taá pedro usú";

  // Exercise 3: Translate
  const [translateInputs, setTranslateInputs] = useState(['', '', '']);
  const [translateStatus, setTranslateStatus] = useState<('neutral' | 'correct' | 'incorrect')[]>(['neutral', 'neutral', 'neutral']);
  const translations = [
    { pt: "Pedro vai ao igarapé?", ans: "Pedro usú será igarapé kití" },
    { pt: "Maria não vê João.", ans: "Maria nti umaã João" }, 
    { pt: "Quem chegou?", ans: "Awá taá usiká" }
  ];

  const checkTranslate = (idx: number) => {
    const val = translateInputs[idx].toLowerCase().replace(/[?.!]/g, '').trim();
    const correct = translations[idx].ans.toLowerCase();
    
    // Check match
    const isCorrect = val === correct;
    
    const newStatus = [...translateStatus];
    newStatus[idx] = isCorrect ? 'correct' : 'incorrect';
    setTranslateStatus(newStatus);
  };

  return (
    <SectionContainer id="exercises">
      <h2 className="text-3xl font-bold text-green-800 mb-6">✏️ Purakisaua-itá (Exercícios)</h2>

      {/* I - Resuaxara (Responda) */}
      <div className="bg-blue-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-blue-800 mb-4">I. Resuaxara (Responda)</h3>
        <p className="text-gray-600 mb-4">Pratique as perguntas sobre o texto. Tente responder antes de ver a resposta.</p>
        
        <div className="bg-white p-6 rounded-xl shadow text-center min-h-[200px] flex flex-col justify-center items-center relative">
            <p className="text-xl font-bold text-gray-800 mb-4">{qaData[qaIndex].q}</p>
            
            {showQaAnswer && (
                <p className="text-lg text-green-600 font-medium animate-fadeIn mb-4">{qaData[qaIndex].a}</p>
            )}

            <div className="flex gap-4 mt-4">
                <button 
                    onClick={() => setShowQaAnswer(!showQaAnswer)}
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-bold hover:bg-blue-200 transition"
                >
                    {showQaAnswer ? 'Esconder' : 'Ver Resposta'}
                </button>
                <button 
                    onClick={() => {
                        setQaIndex((qaIndex + 1) % qaData.length);
                        setShowQaAnswer(false);
                    }}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-bold hover:bg-gray-200 transition"
                >
                    Próxima →
                </button>
            </div>
            <p className="absolute bottom-2 right-4 text-xs text-gray-400">{qaIndex + 1} / {qaData.length}</p>
        </div>
      </div>

      {/* II - Transformação */}
      <div className="bg-purple-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-purple-800 mb-4">II. Repurandu (Pergunte)</h3>
        <p className="text-gray-700 mb-2">Transforme a frase usando o interrogativo correto.</p>
        <div className="bg-white p-4 rounded-lg">
            <p className="mb-2"><span className="font-bold">Pedro usú igarapé kití.</span> (Pedro vai para o igarapé)</p>
            <p className="text-sm text-gray-500 mb-4">Faça a pergunta: "Para onde Pedro vai?"</p>
            
            <div className="flex gap-2">
                <input 
                    type="text" 
                    className="flex-1 border-2 border-purple-200 rounded-lg p-2 outline-none focus:border-purple-500"
                    placeholder="Escreva em nheengatu..."
                    value={transformInput}
                    onChange={(e) => setTransformInput(e.target.value)}
                />
                <button 
                    onClick={() => {
                        const val = transformInput.toLowerCase().replace(/[?]/g, '').trim();
                        if (val === correctTransform) setTransformFeedback('Correto! 🎉');
                        else setTransformFeedback('Tente novamente. Dica: Maã kití taá...');
                    }}
                    className="bg-purple-600 text-white px-4 rounded-lg font-bold hover:bg-purple-700"
                >
                    Verificar
                </button>
            </div>
            {transformFeedback && (
                <p className={`mt-2 font-bold ${transformFeedback.includes('Correto') ? 'text-green-600' : 'text-red-500'}`}>
                    {transformFeedback}
                </p>
            )}
        </div>
      </div>

      {/* III - Tradução */}
      <div className="bg-orange-50 rounded-xl p-6 mb-8 shadow-sm">
        <h3 className="text-xl font-bold text-orange-800 mb-4">III. Tradução Rápida</h3>
        <div className="space-y-4">
            {translations.map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg flex flex-col md:flex-row gap-2 items-center">
                    <span className="md:w-1/3 font-medium text-gray-700">{item.pt}</span>
                    <input 
                        type="text" 
                        className={`flex-1 border-2 rounded p-2 outline-none w-full
                            ${translateStatus[idx] === 'correct' ? 'border-green-500 bg-green-50' : ''}
                            ${translateStatus[idx] === 'incorrect' ? 'border-red-500 bg-red-50' : 'border-gray-200'}
                        `}
                        placeholder="..."
                        value={translateInputs[idx]}
                        onChange={(e) => {
                            const newInputs = [...translateInputs];
                            newInputs[idx] = e.target.value;
                            setTranslateInputs(newInputs);
                        }}
                    />
                    <button 
                        onClick={() => checkTranslate(idx)}
                        className="bg-orange-200 text-orange-800 px-3 py-2 rounded font-bold hover:bg-orange-300 w-full md:w-auto"
                    >
                        OK
                    </button>
                </div>
            ))}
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

export default ExercisesL2;
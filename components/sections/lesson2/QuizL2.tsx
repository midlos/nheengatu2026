import React, { useState } from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps, QuizQuestion } from '../../../types';

const questions: QuizQuestion[] = [
  {
    question: "Como se diz 'Pedro está no rio'?",
    options: ["Pedro uikú paranã supé", "Pedro uikú paranã upé", "Pedro uikú paranã kití", "Pedro paranã irũmu"],
    correct: 1
  },
  {
    question: "Qual posposição indica 'para' (direção)?",
    options: ["upé", "irũmu", "kití", "supé"],
    correct: 2
  },
  {
    question: "Como se pergunta 'Quem é?' (pergunta aberta)?",
    options: ["Awá será?", "Awá taá?", "Maã taá?", "Mamé taá?"],
    correct: 1
  },
  {
    question: "Qual a forma negativa de 'Ixé aputári' (Eu quero)?",
    options: ["Ixé aputári niti", "Ixé nti aputári", "Ixé niti putári", "Niti ixé aputári"],
    correct: 1
  },
  {
    question: "O que significa 'Maã taá Pedro upurandú?'",
    options: ["O que Pedro perguntou?", "Quem Pedro perguntou?", "Onde Pedro perguntou?", "Como Pedro perguntou?"],
    correct: 0
  },
  {
    question: "Qual é o plural de 'igara' (canoa)?",
    options: ["igara-itá", "igara-ita", "igara-tá", "igaras"],
    correct: 0
  },
  {
    question: "Como se diz 'um peixe'?",
    options: ["yepé pirá", "pirá yepé", "pirá-itá", "o pirá"],
    correct: 0
  },
  {
    question: "Complete: 'Maria uikú Pedro ___' (com Pedro)",
    options: ["supé", "kití", "upé", "irũmu"],
    correct: 3
  },
  {
    question: "O que significa 'Maã kití'?",
    options: ["onde", "de onde", "para onde", "por onde"],
    correct: 2
  },
  {
    question: "Na frase 'mukũi igara', por que não usamos -itá?",
    options: ["Porque é singular", "Porque o numeral já indica plural", "Porque é verbo", "Está errado, devia usar"],
    correct: 1
  }
];

const QuizL2: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);
    if (idx === questions[currentQIndex].correct) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
      onComplete();
    }
  };

  const restart = () => {
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <SectionContainer id="quiz">
        <div className="text-center py-8">
          <div className="text-6xl mb-4">
            {score >= 8 ? '🏆' : score >= 5 ? '👍' : '📚'}
          </div>
          <h3 className="text-3xl font-bold text-green-800 mb-4">
            {score >= 8 ? 'Excelente!' : score >= 5 ? 'Bom trabalho!' : 'Continue estudando!'}
          </h3>
          <p className="text-xl text-gray-600 mb-4">Você completou a Lição 2!</p>
          <div className="text-4xl font-bold text-green-600 mb-6">
            {score}/{questions.length}
          </div>
          <button onClick={restart} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg">
            Tentar Novamente
          </button>
        </div>
      </SectionContainer>
    );
  }

  const q = questions[currentQIndex];

  return (
    <SectionContainer id="quiz">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🎯 Quiz Final (Lição 2)</h2>
      <p className="text-gray-600 mb-6">Teste seus conhecimentos sobre o Rio Negro e gramática básica.</p>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold">Pergunta {currentQIndex + 1}/{questions.length}</span>
          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold">Pontuação: {score}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-green-500 h-3 rounded-full transition-all duration-300" 
            style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-6 mb-6 shadow-sm">
        <p className="text-xl font-bold text-green-800">{q.question}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {q.options.map((opt, i) => {
            let extraClasses = '';
            if (showResult) {
                if (i === q.correct) extraClasses = 'bg-green-100 border-green-500';
                else if (i === selectedOption) extraClasses = 'bg-red-100 border-red-500 shake';
                else extraClasses = 'opacity-50';
            }

            return (
                <button 
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={showResult}
                    className={`
                        bg-white p-4 rounded-xl border-2 border-gray-200 text-left transition font-semibold
                        ${!showResult && 'hover:bg-green-50 hover:border-green-300'}
                        ${extraClasses}
                    `}
                >
                    <span className="mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
                </button>
            )
        })}
      </div>

      {showResult && (
        <div className={`mb-6 p-4 rounded-xl animate-bounce-in ${selectedOption === q.correct ? 'bg-green-100' : 'bg-red-100'}`}>
            {selectedOption === q.correct ? (
                <p className="text-green-700 font-bold">✓ Correto! Muito bem!</p>
            ) : (
                <p className="text-red-700 font-bold">✗ Incorreto. A resposta certa é: {q.options[q.correct]}</p>
            )}
        </div>
      )}

      <div className="flex justify-center h-16">
        {showResult && (
            <button onClick={nextQuestion} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg animate-bounce-in">
                {currentQIndex < questions.length - 1 ? 'Próxima Pergunta →' : 'Ver Resultado 🏆'}
            </button>
        )}
      </div>
    </SectionContainer>
  );
};

export default QuizL2;
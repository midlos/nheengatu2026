import React from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

const FirstWords: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('dialogue');
  };

  const words = [
    { 
      n: 'Ixé', 
      p: 'Eu', 
      cat: 'Pronome',
      color: 'blue',
      desc: 'Usado para falar de si mesmo.'
    },
    { 
      n: 'Indé', 
      p: 'Você', 
      cat: 'Pronome',
      color: 'blue',
      desc: 'Usado para falar com outra pessoa.'
    },
    { 
      n: 'Aé', 
      p: 'Ele / Ela', 
      cat: 'Pronome',
      color: 'blue',
      desc: 'Serve para masculino e feminino.'
    },
    { 
      n: 'Aintá', 
      p: 'Eles / Elas', 
      cat: 'Pronome',
      color: 'blue',
      desc: 'Plural de "Aé".'
    },
    { 
      n: 'Puranga', 
      p: 'Bom, Bonito(a)', 
      cat: 'Adjetivo',
      color: 'green',
      desc: 'Serve tanto para "bom dia" quanto para elogiar alguém.'
    },
    { 
      n: 'Ara', 
      p: 'Dia, Sol', 
      cat: 'Substantivo',
      color: 'yellow',
      desc: 'Usado em saudações como "Puranga ara" (Bom dia).'
    },
    { 
      n: 'Ikú', 
      p: 'Estar', 
      cat: 'Verbo',
      color: 'red',
      desc: 'Indica estado ou localização (ex: Eu estou aqui/ Ixé aikú iké).'
    },
    { 
      n: 'Sasá', 
      p: 'Passar', 
      cat: 'Verbo',
      color: 'red',
      desc: 'Usado na saudação "Como você passa?" (Mayé taá indé resasá?).'
    },
    { 
      n: 'Awá', 
      p: 'Quem', 
      cat: 'Interrogativo',
      color: 'orange',
      desc: 'Usado para fazer perguntas sobre pessoas.'
    },
    { 
      n: 'Mayé', 
      p: 'Como', 
      cat: 'Interrogativo',
      color: 'orange',
      desc: 'Usado para perguntar o estado de algo ou alguém.'
    },
    { 
      n: 'Taá', 
      p: 'É que (Partícula)', 
      cat: 'Partícula',
      color: 'pink',
      desc: 'Uma "cola" usada em perguntas. "Quem (é que) você?" (Awá taá indé?).'
    },
    { 
      n: 'Kwekatú', 
      p: 'Obrigado(a)', 
      cat: 'Expressão', 
      color: 'teal',
      desc: 'A forma de agradecimento.'
    }
  ];

  return (
    <SectionContainer id="first_words">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-green-800 mb-2">🌱 Primeiras Palavras</h2>
        <p className="text-gray-600">Antes de ler o diálogo, vamos conhecer as palavras essenciais.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {words.map((word, idx) => (
          <div 
            key={idx} 
            className={`
              bg-white rounded-xl shadow-md p-6 border-b-4 transition-transform hover:-translate-y-1
              border-${word.color}-500
            `}
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`
                text-xs font-bold px-2 py-1 rounded uppercase tracking-wider
                bg-${word.color}-50 text-${word.color}-700
              `}>
                {word.cat}
              </span>
            </div>
            
            <div className="text-center mb-4">
              <h3 className="text-3xl font-bold text-gray-800 mb-1">{word.n}</h3>
              <p className="text-lg text-gray-500 font-medium">{word.p}</p>
            </div>

            <p className="text-sm text-gray-600 text-center bg-gray-50 p-3 rounded-lg min-h-[80px] flex items-center justify-center">
              {word.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100 mb-8">
        <h3 className="font-bold text-green-800 mb-2 flex items-center gap-2">
          <span>💡</span> Dica: A Partícula "Taá"
        </h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          Você verá muito a palavra <strong>taá</strong> nas perguntas. Ela não tem uma tradução exata, mas funciona como o nosso "é que" em português (ex: "Quem <em>é que</em> está aí?"). <br/>
          Em Nheengatu, ela ajuda a identificar que a frase é uma pergunta!
        </p>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('phonemes')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition shadow-lg">
          Próximo: Diálogo →
        </button>
      </div>
    </SectionContainer>
  );
};

export default FirstWords;
import React from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

const Phonemes: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const phonemes = [
    { letter: 'K', desc: 'Usado em lugar de QU ou C antes de A ou U', example: 'katú (bom)', color: 'red' },
    { letter: 'S', desc: 'Nunca tem som de Z, mas sempre de Ç ou SS', example: 'asú (leia: açú) = vou', color: 'blue' },
    { letter: 'R', desc: 'É sempre brando, como em "arara"', example: 'ara (dia)', color: 'green' },
    { letter: 'G', desc: 'Tem sempre som gutural e nunca som de J', example: 'upurungitá (leia: upurunguitá)', color: 'purple' },
  ];

  const handleNext = () => {
    onComplete();
    onNavigate('first_words');
  };

  return (
    <SectionContainer id="phonemes">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🗣️ Fonemas do Nheengatu</h2>
      <p className="text-gray-600 mb-6">Exemplos de pronúncia:</p>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {phonemes.map((p) => (
          <div 
            key={p.letter}
            className={`
              bg-gradient-to-br from-${p.color}-50 to-${p.color}-100 p-6 rounded-xl border border-${p.color}-100 shadow-sm
            `}
          >
            <div className={`text-5xl font-bold text-${p.color}-600 mb-2`}>{p.letter}</div>
            <p className="text-gray-700 mb-3">{p.desc}</p>
            <div className="mt-auto text-sm bg-white/80 rounded-lg p-3">
                <strong>Exemplo:</strong> {p.example}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-bold text-yellow-800 mb-4">🔔 Vogais Nasais</h3>
        <p className="text-gray-700 mb-4">Todas as vogais têm correspondentes nasais: <strong>ã, ẽ, ĩ, ũ</strong>.</p>
        <p className="text-gray-600 mb-4 text-sm">Há uma tendência de certos fonemas nasais tornarem-se orais:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
                { w: "paranã / paraná", m: "rio" },
                { w: "nhaã / nhaá", m: "aquele(a)" },
                { w: "irũmu / irúmu", m: "com" }
            ].map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg text-center hover:shadow-md transition-all">
                    <span className="font-bold block">{item.w}</span>
                    <p className="text-sm text-gray-500">{item.m}</p>
                </div>
            ))}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('pronunciation')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Primeiras Palavras →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Phonemes;
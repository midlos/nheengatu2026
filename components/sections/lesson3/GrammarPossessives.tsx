import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarPossessives: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('pospositions_pronouns');
  };

  return (
    <SectionContainer id="possessives">
      <h2 className="text-3xl font-bold text-green-800 mb-6">👑 Posse e Parentesco</h2>

      {/* Pronomes Adjetivos Possessivos */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-blue-700 mb-4">Pronomes Adjetivos Possessivos</h3>
        <p className="text-gray-700 mb-4">
            São os pronomes usados para indicar posse ("meu", "teu", "sua", etc.).
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
                { p: "se", t: "meu(s), minha(s)", ex: "se igara (minha canoa)" },
                { p: "ne", t: "teu(s), tua(s)", ex: "ne manha (tua mãe)" },
                { p: "i", t: "dele, dela, seu, sua", ex: "i pindá-itá (os anzóis dele)" },
                { p: "yané", t: "nosso(s), nossa(s)", ex: "yané tawa (nossa cidade)" },
                { p: "pe", t: "vosso(s), de vocês", ex: "pe ruka (casa de vocês)" },
                { p: "aintá", t: "deles, delas", ex: "aintá xirura-itá (calças deles)" },
            ].map((item, i) => (
                <div key={i} className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col justify-between">
                    <div>
                        <div className="text-2xl font-bold text-blue-800 mb-1">{item.p}</div>
                        <div className="text-sm font-medium text-gray-600 mb-2">{item.t}</div>
                    </div>
                    <div className="text-base font-medium text-blue-700 italic bg-white p-3 rounded shadow-sm border border-blue-100">"{item.ex}"</div>
                </div>
            ))}
        </div>
      </div>

      {/* Substantivos Possuíveis Necessariamente */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-teal-700 mb-4">Substantivos "Possuíveis"</h3>
        <p className="text-gray-700 mb-4">
            Em nheengatu, certas palavras (partes do corpo de seres humanos e animais, parentesco) <strong>exigem</strong> um possessivo. Você não pode dizer apenas "mão" ou "filho"; tem que ser "minha mão" ou "filho de alguém".
        </p>

        <div className="bg-teal-50 p-6 rounded-xl border border-teal-100">
            <h4 className="font-bold text-teal-800 mb-4 uppercase text-sm tracking-wider">Obrigatoriamente Possuíveis</h4>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-lg font-bold text-teal-800">se pu</p>
                    <p className="text-gray-600">minha mão</p>
                    <p className="text-xs text-red-500 mt-1 line-through">pu (errado)</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-lg font-bold text-teal-800">ne mimbira</p>
                    <p className="text-gray-600">teu filho</p>
                    <p className="text-xs text-red-500 mt-1 line-through">mimbira (errado)</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-lg font-bold text-teal-800">Maria mena</p>
                    <p className="text-gray-600">marido de Maria</p>
                    <p className="text-xs text-red-500 mt-1 line-through">mena (errado)</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-lg font-bold text-teal-800">tukana tĩ</p>
                    <p className="text-gray-600">bico de tucano</p>
                    <p className="text-xs text-red-500 mt-1 line-through">tĩ (errado)</p>
                </div>
            </div>
        </div>

        {/* Opcionalmente Possuíveis */}
        <div className="mt-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span>🔓</span> Opcionalmente Possuíveis
            </h4>
            <p className="text-gray-700 mb-4">
                As outras categorias de substantivos são opcionalmente possuíveis. Eles podem ser usados sem determinante ou possessivo:
            </p>
            <div className="space-y-3">
                <div className="bg-white p-3 rounded-lg border-l-4 border-gray-400">
                    <p className="font-bold text-gray-900">tawa <span className="font-normal text-gray-600">- cidade.</span></p>
                    <p className="text-sm text-gray-500 italic mt-1">Poderíamos também dizer <span className="font-semibold text-gray-700">ne tawa</span> - tua cidade.</p>
                </div>
                <div className="bg-white p-3 rounded-lg border-l-4 border-gray-400">
                    <p className="font-bold text-gray-900">igara <span className="font-normal text-gray-600">- canoa.</span></p>
                    <p className="text-sm text-gray-500 italic mt-1">Poderíamos também dizer <span className="font-semibold text-gray-700">se igara</span> - minha canoa.</p>
                </div>
                <div className="bg-white p-3 rounded-lg border-l-4 border-gray-400">
                    <p className="font-bold text-gray-900">putira <span className="font-normal text-gray-600">- flor.</span></p>
                    <p className="text-sm text-gray-500 italic mt-1">Poderíamos também dizer <span className="font-semibold text-gray-700">yané putira</span> - nossa flor.</p>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('dialogue')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Posposições com Pronomes →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarPossessives;
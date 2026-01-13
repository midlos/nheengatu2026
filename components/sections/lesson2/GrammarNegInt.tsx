import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarNegInt: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('nouns');
  };

  return (
    <SectionContainer id="neg_int">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🚫 A Negativa e a Pergunta</h2>

      {/* Negation */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
            <span>II. A Forma Negativa</span>
        </h3>
        <div className="bg-red-50 rounded-xl p-6 border border-red-100">
            <p className="text-gray-800 mb-4 text-lg">
                Para negar, usa-se a partícula <strong>nti</strong> (pronuncia-se "ti") antes da palavra que se nega.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="font-bold text-lg mb-1">
                        <span className="text-blue-700">Ixé</span> <span className="text-red-600">nti</span> <span className="text-green-700">aputari</span> <span className="text-purple-700">pirá</span>.
                    </p>
                    <p className="text-gray-600">
                        <span className="text-blue-700">Eu</span> <span className="text-red-600">não</span> <span className="text-green-700">quero</span> <span className="text-purple-700">peixe</span>.
                    </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="font-bold text-lg mb-1">
                        <span className="text-blue-700">Indé</span> <span className="text-red-600">nti</span> <span className="text-purple-700">puranga</span>.
                    </p>
                    <p className="text-gray-600">
                        <span className="text-blue-700">Você</span> <span className="text-red-600">não</span> <span className="text-gray-400">(é)</span> <span className="text-purple-700">bonita</span>.
                    </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="font-bold text-lg mb-1">
                        <span className="text-blue-700">Maria</span> <span className="text-red-600">nti</span> <span className="text-green-700">umaã</span> <span className="text-purple-700">João</span>.
                    </p>
                    <p className="text-gray-600">
                        <span className="text-blue-700">Maria</span> <span className="text-red-600">não</span> <span className="text-green-700">vê</span> <span className="text-purple-700">João</span>.
                    </p>
                </div>
            </div>
        </div>
      </div>

      {/* Interrogation */}
      <div>
        <h3 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
            <span>III. A Forma Interrogativa</span>
        </h3>
        <p className="text-gray-700 mb-4">Existem duas formas principais de fazer perguntas:</p>

        <div className="space-y-6">
            {/* SERÁ */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-blue-200 text-blue-800 text-xs font-bold px-3 py-1 rounded-bl-lg">Sim / Não</div>
                <h4 className="font-bold text-lg text-blue-800 mb-2">1. Com "SERÁ"</h4>
                <p className="text-sm text-gray-600 mb-3">Usado quando a resposta esperada é Sim ou Não. Coloca-se logo após o verbo ou foco da pergunta.</p>
                <ul className="space-y-2">
                    <li className="bg-white p-3 rounded-lg">
                        <span className="font-bold block text-lg mb-1">
                            <span className="text-blue-700">Maria</span> <span className="text-green-700">uikú</span> <span className="text-pink-600">será</span> <span className="text-purple-700">igara upé</span>?
                        </span>
                        <span className="text-gray-500 text-sm">
                            <span className="text-blue-700">A Maria</span> <span className="text-green-700">está</span> <span className="text-pink-600">(interrogação)</span> <span className="text-purple-700">na canoa</span>?
                        </span>
                    </li>
                    <li className="bg-white p-3 rounded-lg">
                        <span className="font-bold block text-lg mb-1">
                            <span className="text-green-700">Reputári</span> <span className="text-pink-600">será</span> <span className="text-purple-700">pirá</span>?
                        </span>
                        <span className="text-gray-500 text-sm">
                            <span className="text-green-700">Queres</span> <span className="text-pink-600">(interrogação)</span> <span className="text-purple-700">o peixe</span>?
                        </span>
                    </li>
                </ul>
            </div>

            {/* TAÁ */}
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-purple-200 text-purple-800 text-xs font-bold px-3 py-1 rounded-bl-lg">Aberta</div>
                <h4 className="font-bold text-lg text-purple-800 mb-2">2. Com "TAÁ"</h4>
                <p className="text-sm text-gray-600 mb-3">Usado com interrogativos (quem, onde, como, quando, etc). A partícula <strong>taá</strong> vem logo após a palavra interrogativa.</p>
                <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-lg">
                        <span className="font-bold block text-purple-700 mb-1">Mamé taá...</span>
                        <span className="font-medium block mb-1">
                            <span className="text-orange-600">Mamé</span> <span className="text-pink-600">taá</span> <span className="text-blue-700">Pedro</span> <span className="text-green-700">uikú</span>?
                        </span>
                        <span className="text-gray-500 text-sm">
                             <span className="text-orange-600">Onde</span> <span className="text-pink-600">(interrogação)</span> <span className="text-blue-700">Pedro</span> <span className="text-green-700">está</span>?
                        </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                        <span className="font-bold block text-purple-700 mb-1">Awá taá...</span>
                        <span className="font-medium block mb-1">
                            <span className="text-orange-600">Awá</span> <span className="text-pink-600">taá</span> <span className="text-green-700">usika</span>?
                        </span>
                        <span className="text-gray-500 text-sm">
                            <span className="text-orange-600">Quem</span> <span className="text-pink-600">(interrogação)</span> <span className="text-green-700">chegou</span>?
                        </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                        <span className="font-bold block text-purple-700 mb-1">Maã taá...</span>
                        <span className="font-medium block mb-1">
                            <span className="text-orange-600">Maã</span> <span className="text-pink-600">taá</span> <span className="text-blue-700">indé</span> <span className="text-green-700">reputari</span>?
                        </span>
                        <span className="text-gray-500 text-sm">
                            <span className="text-orange-600">O que</span> <span className="text-pink-600">(interrogação)</span> <span className="text-blue-700">você</span> <span className="text-green-700">quer</span>?
                        </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                        <span className="font-bold block text-purple-700 mb-1">Muíri...</span>
                        <span className="font-medium block mb-1">
                            <span className="text-orange-600">Muíri</span> <span className="text-purple-700">kuia</span> <span className="text-pink-600">taá</span> <span className="text-blue-700">aé</span> <span className="text-green-700">uú</span>?
                        </span>
                        <span className="text-gray-500 text-sm">
                             <span className="text-orange-600">Quantas</span> <span className="text-purple-700">cuias</span> <span className="text-pink-600">(interrogação)</span> <span className="text-blue-700">ele</span> <span className="text-green-700">bebeu</span>?
                        </span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('pospositions')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Plural e Artigos →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarNegInt;
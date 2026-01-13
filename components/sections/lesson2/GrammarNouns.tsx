import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarNouns: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('vocabulary');
  };

  return (
    <SectionContainer id="nouns">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔢 Plural e Artigo</h2>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Plural Section */}
        <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
            <h3 className="text-xl font-bold text-orange-800 mb-4">IV. O Plural (-ITÁ)</h3>
            <p className="text-gray-700 mb-4">
                O plural dos substantivos é formado com o sufixo <strong>-ITÁ</strong>.
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="flex justify-between items-center mb-2 border-b border-orange-100 pb-2">
                    <span className="text-gray-500">Singular</span>
                    <span className="font-bold text-gray-800">kunhã</span>
                    <span className="text-xs text-gray-400">mulher</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-500">Plural</span>
                    <span className="font-bold text-orange-600">kunhã-itá</span>
                    <span className="text-xs text-gray-400">mulheres</span>
                </div>
            </div>

            <div className="bg-orange-100 p-3 rounded-lg text-sm text-orange-900 mb-4">
                <strong>⚠️ Regra de Omissão:</strong> O sufixo só é usado quando necessário. Se houver um número ou palavra que indique quantidade, ele é geralmente omitido.
            </div>

            <ul className="space-y-2 text-sm">
                <li className="flex justify-between bg-white px-3 py-2 rounded">
                    <span>mukũi apigawa</span>
                    <span className="text-gray-500">dois homens (não precisa -itá)</span>
                </li>
                <li className="flex justify-between bg-white px-3 py-2 rounded">
                    <span>Kunhã-itá usika.</span>
                    <span className="text-gray-500">As mulheres chegam.</span>
                </li>
            </ul>

            <div className="mt-4 text-sm text-gray-600 italic">
                Nota: Se o substantivo tiver adjetivo, o -ITÁ vai no substantivo, não no adjetivo.<br/>
                Ex: <strong>Uka-itá mirĩ</strong> (Casas pequenas).
            </div>
        </div>

        {/* Article Section */}
        <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
            <h3 className="text-xl font-bold text-indigo-800 mb-4">V. O Artigo Indefinido (YEPÉ)</h3>
            <p className="text-gray-700 mb-4">
                O artigo indefinido (um, uma) é <strong>YEPÉ</strong>. Ele é usado apenas para o singular.
            </p>
            
            <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="font-bold text-indigo-700 text-lg">yepé apigawa</p>
                    <p className="text-gray-600">um homem</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="font-bold text-indigo-700 text-lg">yepé kunhã</p>
                    <p className="text-gray-600">uma mulher</p>
                </div>
            </div>

            <div className="mt-6 bg-indigo-100 p-4 rounded-lg border-l-4 border-indigo-500">
                <p className="text-indigo-900 font-medium">Não existe artigo definido (o, a, os, as) em Nheengatu.</p>
                <div className="mt-2 text-sm text-indigo-800">
                    <p>apigawa = homem <em>ou</em> o homem</p>
                    <p>kunhã = mulher <em>ou</em> a mulher</p>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('neg_int')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Vocabulário →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarNouns;
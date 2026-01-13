import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarExistential: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('demonstratives');
  };

  return (
    <SectionContainer id="existential">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔮 Verbos de Existência</h2>

      <div className="mb-10">
        <h3 className="text-2xl font-bold text-teal-700 mb-4">Haver e Existir</h3>
        <p className="text-gray-600 mb-4">Em nheengatu, o verbo "haver" é traduzido por formas verbais invariáveis que aparecem quase sempre no início da frase.</p>
        
        <div className="grid gap-6">
            <div className="bg-teal-50 p-6 rounded-xl border-l-4 border-teal-500 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-2xl text-teal-800">1. AIKWÉ</h4>
                    <span className="text-xs bg-teal-200 text-teal-900 px-2 py-1 rounded-full font-bold">HÁ / EXISTE</span>
                </div>
                <p className="text-gray-700 mb-4">Usado para indicar existência atual.</p>
                <div className="bg-white p-3 rounded-lg border border-teal-100">
                    <p className="font-medium text-lg"><strong>Aikwé</strong> mukũi igara paranã upé.</p>
                    <p className="text-gray-500 italic">Há duas canoas no rio.</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-teal-100 mt-2">
                    <p className="font-medium text-lg"><strong>Aikwé</strong> kamixá-itá puranga.</p>
                    <p className="text-gray-500 italic">Há camisas bonitas.</p>
                </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-2xl text-blue-800">2. AIWÃ</h4>
                    <span className="text-xs bg-blue-200 text-blue-900 px-2 py-1 rounded-full font-bold">HAVERÁ (IMINENTE)</span>
                </div>
                <p className="text-gray-700 mb-4">Usado quando algo vai existir logo, é iminente.</p>
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                    <p className="font-medium text-lg"><strong>Aiwã</strong> amana.</p>
                    <p className="text-gray-500 italic">Já haverá chuva (vai chover logo).</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-blue-100 mt-2">
                    <p className="font-medium text-lg"><strong>Aiwã</strong> pituna.</p>
                    <p className="text-gray-500 italic">Logo vem a noite.</p>
                </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-500 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-2xl text-purple-800">3. XUKÚI</h4>
                    <span className="text-xs bg-purple-200 text-purple-900 px-2 py-1 rounded-full font-bold">EIS / AQUI ESTÁ</span>
                </div>
                <p className="text-gray-700 mb-4">Usado para mostrar a existência concreta de algo (apontando).</p>
                <div className="bg-white p-3 rounded-lg border border-purple-100">
                    <p className="font-medium text-lg"><strong>Xukúi</strong> sekuyara.</p>
                    <p className="text-gray-500 italic">Eis o dinheiro (aqui está o dinheiro).</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-purple-100 mt-2">
                    <p className="font-medium text-lg"><strong>Xukúi</strong> kamixá.</p>
                    <p className="text-gray-500 italic">Eis a camisa.</p>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('prepositions')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Demonstrativos →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarExistential;
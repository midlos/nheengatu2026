import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarFuture: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('vocabulary');
  };

  return (
    <SectionContainer id="future">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🚀 O Futuro (KURÍ)</h2>

      <div className="mb-10">
        <h3 className="text-2xl font-bold text-red-700 mb-4">Formando o Futuro</h3>
        <p className="text-gray-700 mb-6 text-lg">
            Diferente do português, onde conjugamos o verbo (eu <em>farei</em>, nós <em>iremos</em>), em nheengatu usamos a partícula <strong>KURÍ</strong> para indicar o futuro.
        </p>
        
        <div className="bg-red-50 p-8 rounded-2xl border border-red-100 flex flex-col gap-6 shadow-sm">
            
            <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-3xl bg-red-100 w-12 h-12 flex items-center justify-center rounded-full">1</span>
                <div>
                    <h4 className="font-bold text-gray-800 text-lg">Regra Geral</h4>
                    <p className="text-gray-600 mb-2"><strong>KURÍ</strong> vem depois do verbo ou de outro advérbio.</p>
                        <p className="text-xl font-bold text-red-800">
                            Asú <span className="bg-yellow-200 text-red-900 px-2 rounded">kurí</span> São Gabriel kití.
                        </p>
                        <p className="text-gray-500 italic">Irei a São Gabriel.</p>
                </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <span className="text-3xl bg-red-100 w-12 h-12 flex items-center justify-center rounded-full">2</span>
                <div>
                    <h4 className="font-bold text-gray-800 text-lg">Com Advérbios de Tempo</h4>
                    <p className="text-gray-600 mb-2">Pode vir após o advérbio, antes da ação.</p>
                    <p className="text-xl font-bold text-red-800">
                        Wirandé <span className="bg-yellow-200 text-red-900 px-2 rounded">kurí</span> yamunhã yané ruka.
                    </p>
                    <p className="text-gray-500 italic">Amanhã faremos nossa casa.</p>
                </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm border-l-4 border-red-400">
                <span className="text-3xl bg-red-100 w-12 h-12 flex items-center justify-center rounded-full">❓</span>
                <div>
                    <h4 className="font-bold text-gray-800 text-lg">Em Perguntas</h4>
                    <p className="text-gray-600 mb-2">Nas perguntas com interrogativos, <strong>KURÍ</strong> precede o verbo.</p>
                    <p className="text-xl font-bold text-red-800">
                        Mairamé taá <span className="bg-yellow-200 text-red-900 px-2 rounded">kurí</span> indé repurungitá nheengatú?
                    </p>
                    <p className="text-gray-500 italic">Quando você falará nheengatu?</p>
                </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-400">
                <span className="text-3xl bg-blue-100 w-12 h-12 flex items-center justify-center rounded-full">💬</span>
                <div>
                    <h4 className="font-bold text-gray-800 text-lg">Em Respostas</h4>
                    <p className="text-gray-600 mb-3">Na resposta, pode ser usado sem se repetir o verbo:</p>
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <p className="font-bold text-gray-800 mb-1">— Repitá kurí wirandé iké?</p>
                        <p className="text-gray-500 italic text-sm mb-2">Você vai ficar amanhã aqui?</p>
                        <p className="font-bold text-gray-800 mb-1">— Wirandé kurí tenhẽ.</p>
                        <p className="text-gray-500 italic text-sm">Amanhã mesmo.</p>
                    </div>
                </div>
            </div>

        </div>

        <div className="mt-8 p-6 bg-yellow-50 rounded-xl text-yellow-900 border border-yellow-200">
            <h4 className="font-bold text-yellow-800 mb-2">💡 Dica de uso</h4>
            <p className="mb-4">
                <em>KURÍ</em> pode indicar um fato imediato (vai acontecer logo) ou um futuro distante mas certo.
            </p>
            <div className="bg-white p-3 rounded-lg border-l-4 border-yellow-400">
                <p className="font-bold text-lg">Se mena usika kurí paranã suí.</p>
                <p className="text-gray-500 italic">Meu marido vai chegar do rio.</p>
            </div>
        </div>

        <div className="mt-6 p-6 bg-green-50 rounded-xl border border-green-200 shadow-sm">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>🔄</span> Repetição no Mesmo Período
            </h4>
            <p className="text-gray-700 mb-3">
                <strong>KURÍ</strong> pode ser repetido no mesmo período:
            </p>
            <div className="bg-white p-4 rounded-lg border border-green-100">
                <p className="font-bold text-lg text-green-900 leading-relaxed">
                    Mairamé <span className="bg-green-100 px-1 rounded">kurí</span> bũa, ixé asú <span className="bg-green-100 px-1 rounded">kurí</span> ayuká indé arama kwá tukunaré.
                </p>
                <hr className="my-2 border-green-50"/>
                <p className="text-gray-600 italic">
                    Quando eu for grande, eu vou matar para você este tucunaré.
                </p>
            </div>
        </div>

      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('demonstratives')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Vocabulário →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarFuture;
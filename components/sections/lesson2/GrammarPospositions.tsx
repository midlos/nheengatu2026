import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarPospositions: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('neg_int');
  };

  const pospositions = [
    {
      word: 'UPÉ',
      meaning: 'em (lugar)',
      nheengatu: <><span className="text-gray-900">Maria</span> <span className="text-red-600">upitá</span> <span className="text-teal-700">São Gabriel</span> <span className="text-pink-600 font-bold">upé</span>.</>,
      portuguese: <><span className="text-gray-900">Maria</span> <span className="text-red-600">fica</span> <span className="text-pink-600 font-bold">em</span> <span className="text-teal-700">São Gabriel</span>.</>
    },
    {
      word: 'SUPÉ',
      meaning: 'para, a (pessoa)',
      nheengatu: <><span className="text-gray-900">Maria</span> <span className="text-red-600">unheẽ</span> <span className="text-teal-700">Pedro</span> <span className="text-pink-600 font-bold">supé</span>.</>,
      portuguese: <><span className="text-gray-900">Maria</span> <span className="text-red-600">fala</span> <span className="text-pink-600 font-bold">para</span> <span className="text-teal-700">Pedro</span>.</>
    },
    {
      word: 'IRŨMU',
      meaning: 'com (companhia)',
      nheengatu: <><span className="text-teal-700">Pedro</span> <span className="text-red-600">uikú</span> <span className="text-gray-900">Maria</span> <span className="text-pink-600 font-bold">irũmu</span>.</>,
      portuguese: <><span className="text-teal-700">Pedro</span> <span className="text-red-600">está</span> <span className="text-pink-600 font-bold">com</span> <span className="text-gray-900">Maria</span>.</>
    },
    {
      word: 'KITÍ',
      meaning: 'para, a (direção)',
      nheengatu: <><span className="text-teal-700">Pedro</span> <span className="text-red-600">usú</span> <span className="text-teal-700">igarapé</span> <span className="text-pink-600 font-bold">kití</span>.</>,
      portuguese: <><span className="text-teal-700">Pedro</span> <span className="text-red-600">vai</span> <span className="text-pink-600 font-bold">para o</span> <span className="text-teal-700">igarapé</span>.</>
    }
  ];

  const combinations = [
    {
        origin: "maã suí",
        result: "masuí",
        meaning: "de onde? / donde",
        examples: [
            { 
              n: <><span className="text-orange-600 font-bold">Masuí</span> <span className="text-pink-600">taá</span> <span className="text-blue-600 font-bold">indé</span>?</>,
              p: <><span className="text-orange-600 font-bold">De onde</span> <span className="text-blue-600 font-bold">você é</span>?</> 
            },
            { 
              n: <><span className="text-red-600">Nti</span> <span className="text-red-600 font-bold">akwáu</span> <span className="text-orange-600 font-bold">masuí</span> <span className="text-teal-700 font-bold">Pedro</span> <span className="text-red-600 font-bold">usika</span>.</>,
              p: <><span className="text-red-600">Não</span> <span className="text-red-600 font-bold">sei</span> <span className="text-orange-600 font-bold">de onde</span> <span className="text-teal-700 font-bold">Pedro</span> <span className="text-red-600 font-bold">chegou</span>.</> 
            }
        ]
    },
    {
        origin: "maã kití",
        result: "makití",
        meaning: "aonde? / para onde?",
        examples: [
            { 
              n: <><span className="text-orange-600 font-bold">Makití</span> <span className="text-red-600 font-bold">resú</span>?</>,
              p: <><span className="text-orange-600 font-bold">Aonde</span> <span className="text-red-600 font-bold">vais</span>?</> 
            },
            { 
              n: <><span className="text-red-600 font-bold">Asú</span> <span className="text-orange-600 font-bold">makití</span> <span className="text-red-600 font-bold">aputari</span>.</>,
              p: <><span className="text-red-600 font-bold">Vou</span> <span className="text-orange-600 font-bold">aonde</span> <span className="text-red-600 font-bold">quero</span>.</> 
            }
        ]
    },
    {
        origin: "maã rupí",
        result: "marupí",
        meaning: "por onde?",
        examples: [
            { 
              n: <><span className="text-orange-600 font-bold">Marupí</span> <span className="text-teal-700 font-bold">pirá</span> <span className="text-red-600 font-bold">usemu</span>?</>,
              p: <><span className="text-orange-600 font-bold">Por onde</span> <span className="text-teal-700 font-bold">o peixe</span> <span className="text-red-600 font-bold">sai</span>?</> 
            },
            { 
              n: <><span className="text-red-600">Nti</span> <span className="text-red-600 font-bold">akwáu</span> <span className="text-orange-600 font-bold">marupí</span> <span className="text-teal-700 font-bold">pirá-itá</span> <span className="text-red-600 font-bold">usemu</span>.</>,
              p: <><span className="text-red-600">Não</span> <span className="text-red-600 font-bold">sei</span> <span className="text-orange-600 font-bold">por onde</span> <span className="text-teal-700 font-bold">os peixes</span> <span className="text-red-600 font-bold">saem</span>.</> 
            }
        ]
    }
  ];

  return (
    <SectionContainer id="pospositions">
      <h2 className="text-3xl font-bold text-green-800 mb-6">📍 As Posposições</h2>
      
      <div className="bg-blue-50 p-6 rounded-xl mb-8 border-l-4 border-blue-500">
        <p className="text-lg text-gray-700">
          Em português, usamos <strong>preposições</strong> (antes do nome).<br/>
          Em nheengatu, usamos <strong>posposições</strong> (depois do nome).
        </p>
        <div className="mt-6 flex flex-col md:flex-row items-center justify-center gap-4 text-lg">
            <div className="bg-white px-4 py-2 rounded shadow border border-gray-100">
               <span className="text-pink-600 font-bold">EM</span> <span className="text-teal-700">São Gabriel</span>
            </div>
            <span className="text-2xl text-gray-400">→</span>
            <div className="bg-white px-4 py-2 rounded shadow border border-gray-100">
               <span className="text-teal-700">São Gabriel</span> <span className="text-pink-600 font-bold">UPÉ</span>
            </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {pospositions.map((pos, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500 hover:-translate-y-1 transition-transform">
            <h3 className="text-2xl font-bold text-green-700 mb-1">{pos.word}</h3>
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-4 font-bold">{pos.meaning}</p>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <p className="text-lg">{pos.nheengatu}</p>
                <p className="text-base text-gray-600 italic border-t border-gray-200 pt-2">{pos.portuguese}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 rounded-xl p-8 mb-10 border border-amber-100">
        <h3 className="text-2xl font-bold text-amber-800 mb-6">❓ Combinações com "Maã"</h3>
        <p className="text-gray-700 mb-6 text-lg">
            As posposições não se combinam com <strong>mamé</strong> (onde). Com esse sentido, usa-se <strong>MAÃ</strong> (que / o que) com elas, formando uma só palavra:
        </p>
        <div className="space-y-6">
            {combinations.map((combo, i) => (
                <div key={i} className="bg-white p-5 rounded-lg shadow-sm border-l-4 border-amber-400">
                    <div className="flex items-center gap-2 mb-3 text-lg">
                        <span className="font-bold text-gray-600">{combo.origin}</span>
                        <span className="text-amber-500 font-bold">→</span>
                        <span className="font-bold text-amber-700 text-xl">{combo.result}</span>
                        <span className="text-gray-400 text-sm ml-2">({combo.meaning})</span>
                    </div>
                    
                    <div className="space-y-4 pl-4 border-l-2 border-gray-100">
                        {combo.examples.map((ex, j) => (
                             <div key={j} className="pb-2 border-b border-gray-50 last:border-0 last:pb-0">
                                <p className="font-medium text-gray-800 text-lg">{ex.n}</p>
                                <p className="text-gray-500 italic">{ex.p}</p>
                             </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>

      <div className="bg-gray-800 text-white rounded-xl p-8 shadow-lg border-l-8 border-yellow-500">
        <div className="flex items-start gap-4">
            <span className="text-4xl">⚠️</span>
            <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-2">Nota Importante</h4>
                <p className="text-lg leading-relaxed text-gray-200">
                    Preposições emprestadas do português, como <strong>té</strong> (até), continuam sendo usadas <em>antes</em> do nome, assim como no português.
                </p>
                <div className="mt-4 bg-gray-700 p-4 rounded-lg inline-block">
                    <p className="text-lg">
                        <span className="text-blue-300">Ixé</span> <span className="text-red-300">apitá</span> <span className="text-yellow-300 font-bold">té</span> <span className="text-teal-300">wirandé</span>.
                    </p>
                    <p className="text-gray-400 mt-1">
                        <span className="text-blue-300">Eu</span> <span className="text-red-300">fico</span> <span className="text-yellow-300 font-bold">até</span> <span className="text-teal-300">amanhã</span>.
                    </p>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-10">
        <button onClick={() => onNavigate('dialogue')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Negativa/Interrogativa →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarPospositions;
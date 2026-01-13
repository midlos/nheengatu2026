import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const IntroL3: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleStart = () => {
    onComplete();
    onNavigate('dialogue'); 
  };

  return (
    <SectionContainer id="intro">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">🏙️ Lição 3: São Gabriel Upé</h2>
        <p className="text-xl text-gray-600">Mbuesaua Musapirisaua - Em São Gabriel</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-blue-800 mb-3">🎯 Objetivos da Lição</h3>
          <ul className="text-gray-700 space-y-2">
            <li>✓ Pronomes Possessivos (meu, teu, dele...)</li>
            <li>✓ Posposições com pronomes</li>
            <li>✓ O Futuro com "Kurí"</li>
            <li>✓ Demonstrativos (este, aquele)</li>
            <li>✓ Verbos de Existência (haver, ter)</li>
          </ul>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-purple-800 mb-3">✨ Contexto</h3>
          <p className="text-gray-700">
            Maria vai à cidade de <strong>São Gabriel da Cachoeira</strong> para fazer compras. Vamos aprender a comprar coisas, perguntar preços e falar sobre posse.
          </p>
        </div>
      </div>

      <div className="text-center">
        <button 
          onClick={handleStart}
          className="pulse-btn bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition transform hover:scale-105"
        >
          Iniciar Lição 3 🚀
        </button>
      </div>
    </SectionContainer>
  );
};

export default IntroL3;
import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const IntroL2: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleStart = () => {
    onComplete();
    onNavigate('dialogue'); 
  };

  return (
    <SectionContainer id="intro">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">🛶 Lição 2: Paranãwasu Upé</h2>
        <p className="text-xl text-gray-600">Mbuesaua Mukũisaua - No Rio Negro</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-blue-800 mb-3">🎯 Objetivos da Lição</h3>
          <ul className="text-gray-700 space-y-2">
            <li>✓ Uso de Posposições (em, para, com)</li>
            <li>✓ Forma Negativa (nti)</li>
            <li>✓ Forma Interrogativa (será x taá)</li>
            <li>✓ Plural dos Substantivos (-itá)</li>
            <li>✓ Artigo Indefinido (yepé)</li>
          </ul>
        </div>
        <div className="bg-gradient-to-br from-teal-50 to-green-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-teal-800 mb-3">✨ Contexto</h3>
          <p className="text-gray-700">
            Acompanharemos Pedro e Maria em uma pescaria no <strong>Paranãwasu</strong> (Rio Negro). Vamos aprender como indicar lugar, companhia e direção.
          </p>
        </div>
      </div>

      <div className="text-center">
        <button 
          onClick={handleStart}
          className="pulse-btn bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition transform hover:scale-105"
        >
          Iniciar Lição 2 🚀
        </button>
      </div>
    </SectionContainer>
  );
};

export default IntroL2;
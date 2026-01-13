import React from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

const Intro: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleStart = () => {
    onComplete();
    onNavigate('pronunciation');
  };

  return (
    <SectionContainer id="intro">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">🌿 Bem-vindo ao Nheengatu!</h2>
        <p className="text-xl text-gray-600">Mbuesaua Iepesaua - Primeira Lição</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-green-800 mb-3">🌎 O que é Nheengatu?</h3>
          <p className="text-gray-700">
            O Nheengatu, também conhecido como <strong>Língua Geral Amazônica</strong>, é uma língua indígena brasileira da família Tupi-Guarani. 
            Foi a língua mais falada no Brasil até o século XVIII e ainda é usada por comunidades no Alto Rio Negro.
          </p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-yellow-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-amber-800 mb-3">📖 O que você vai aprender</h3>
          <ul className="text-gray-700 space-y-2">
            <li>✓ Regras de pronúncia e acentuação</li>
            <li>✓ Saudações e diálogo básico</li>
            <li>✓ Conjugação de verbos</li>
            <li>✓ Pronomes pessoais</li>
            <li>✓ Adjetivos e suas classes</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl mb-8">
        <h3 className="text-lg font-bold text-blue-800 mb-2">💡 Você sabia?</h3>
        <p className="text-gray-700">
          Em Nheengatu, <strong>não existe o verbo "ser"</strong>! Para dizer "Eu sou bonito", você simplesmente diz <em>"Ixé puranga"</em> (Eu bonito). Fascinante, não é?
        </p>
      </div>

      <div className="text-center">
        <button 
          onClick={handleStart}
          className="pulse-btn bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition transform hover:scale-105"
        >
          Começar a Aprender! 🚀
        </button>
      </div>
    </SectionContainer>
  );
};

export default Intro;
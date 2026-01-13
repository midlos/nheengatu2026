import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarDemonstratives: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('future');
  };

  return (
    <SectionContainer id="demonstratives">
      <h2 className="text-3xl font-bold text-green-800 mb-6">👉 Demonstrativos</h2>

      <div className="mb-10">
        <h3 className="text-2xl font-bold text-orange-700 mb-4">Este e Aquele</h3>
        <p className="text-gray-600 mb-6">Os pronomes demonstrativos em nheengatu são simples e diretos.</p>
        
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white shadow-lg p-6 rounded-2xl border-t-4 border-orange-500">
                <div className="text-center mb-4">
                    <span className="text-4xl">👇</span>
                    <h4 className="text-3xl font-bold text-gray-800 mt-2">KWÁ</h4>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">Perto de quem fala</p>
                </div>
                
                <div className="bg-orange-50 p-4 rounded-lg space-y-2">
                    <p className="text-orange-900"><strong>Significados:</strong> Este, Esta, Isto, Esse, Essa, Isso.</p>
                    <hr className="border-orange-200 my-2"/>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <p className="font-bold text-gray-800 text-lg">Kwá garapá mirĩ.</p>
                            <p className="text-gray-500 italic">Este porto é pequeno.</p>
                        </li>
                        <li>
                            <p className="font-bold text-gray-800 text-lg">Kwá tawa puranga.</p>
                            <p className="text-gray-500 italic">Esta cidade é bonita.</p>
                        </li>
                        <li>
                            <p className="font-bold text-gray-800 text-lg">Kwá-itá mirá santá.</p>
                            <p className="text-gray-500 italic">Estas madeiras são duras.</p>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="bg-white shadow-lg p-6 rounded-2xl border-t-4 border-blue-500">
                <div className="text-center mb-4">
                    <span className="text-4xl">👉</span>
                    <h4 className="text-3xl font-bold text-gray-800 mt-2">NHAÃ</h4>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">Longe de quem fala</p>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    <p className="text-blue-900"><strong>Significados:</strong> Aquele, Aquela, Aquilo.</p>
                    <hr className="border-blue-200 my-2"/>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <p className="font-bold text-gray-800 text-lg">Nhaã umbaá.</p>
                            <p className="text-gray-500 italic">Aquele não.</p>
                        </li>
                        <li>
                            <p className="font-bold text-gray-800 text-lg">Nhaã tawa puxiwera.</p>
                            <p className="text-gray-500 italic">Aquela cidade é feia.</p>
                        </li>
                        <li>
                            <p className="font-bold text-gray-800 text-lg">Nhaã-itá membeka.</p>
                            <p className="text-gray-500 italic">Aquelas (são) moles.</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Location Demonstratives Bubble */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl border border-gray-200 mt-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                📍 Demonstrativos de Lugar (Com Posposições)
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-400">
                    <p className="font-bold text-lg text-blue-800 mb-1">Kwá suí</p>
                    <p className="text-sm text-gray-600 font-bold uppercase mb-2">Daqui</p>
                    <p className="text-gray-800">Asú <span className="font-bold">kwá suí</span>.</p>
                    <p className="text-gray-500 italic text-sm">Vou daqui.</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-400">
                    <p className="font-bold text-lg text-green-800 mb-1">Kwá kití</p>
                    <p className="text-sm text-gray-600 font-bold uppercase mb-2">Para cá</p>
                    <p className="text-gray-800">Reyúri <span className="font-bold">kwá kití</span>.</p>
                    <p className="text-gray-500 italic text-sm">Venha para cá.</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-400">
                    <p className="font-bold text-lg text-purple-800 mb-1">Kwá rupí</p>
                    <p className="text-sm text-gray-600 font-bold uppercase mb-2">Por aqui</p>
                    <p className="text-gray-800">Pedro usú <span className="font-bold">kwá rupí</span>.</p>
                    <p className="text-gray-500 italic text-sm">Pedro vai por aqui.</p>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('existential')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: O Futuro →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarDemonstratives;
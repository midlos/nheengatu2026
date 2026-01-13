import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarPrepositions: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('existential');
  };

  return (
    <SectionContainer id="prepositions">
      <h2 className="text-3xl font-bold text-green-800 mb-6">📍 Mais Posposições</h2>
      <p className="text-gray-600 mb-6">Vamos expandir nosso vocabulário de posposições (palavras que indicam lugar, tempo ou modo e vêm <em>depois</em> do nome).</p>

      <div className="space-y-8">
        
        {/* RUPÍ */}
        <div className="bg-orange-50 rounded-xl overflow-hidden border border-orange-200">
            <div className="bg-orange-100 p-4 border-b border-orange-200">
                <h3 className="text-2xl font-bold text-orange-800">RUPÍ</h3>
                <p className="text-orange-700">por, através de, em, conforme</p>
            </div>
            <div className="p-6 grid gap-4">
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase">1. Locativo (Através de)</p>
                    <p className="font-medium">Maria usú se rapé <span className="text-orange-600 font-bold">rupí</span>.</p>
                    <p className="text-gray-600 italic">Maria vai pelo meu caminho.</p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase">2. Causa (Por causa de)</p>
                    <p className="font-medium">Pemaramunhã yané <span className="text-orange-600 font-bold">rupí</span>.</p>
                    <p className="text-gray-600 italic">Vocês brigam por nós (por causa de nós).</p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase">3. Meio (Em / Por meio de)</p>
                    <p className="font-medium">Renheẽ kariwa nheenga <span className="text-orange-600 font-bold">rupí</span>.</p>
                    <p className="text-gray-600 italic">Fale em português (língua de branco).</p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase">4. Conformidade (Segundo)</p>
                    <p className="font-medium">Remunhã sangawa <span className="text-orange-600 font-bold">rupí</span>.</p>
                    <p className="text-gray-600 italic">Faça segundo (de acordo com) o modelo.</p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase">5. Localização Imprecisa (Pelos lados de)</p>
                    <p className="font-medium">Kwá <span className="text-orange-600 font-bold">rupí</span> aikwé siía mirá.</p>
                    <p className="text-gray-600 italic">Por aqui há muitas árvores.</p>
                </div>
                
                <div className="bg-orange-100 p-4 rounded-lg text-sm text-orange-900 mt-2 border border-orange-200">
                    <strong className="block mb-2 text-lg">Derivados:</strong>
                    <ul className="space-y-4">
                        <li>
                            <p><strong>PITERARUPÍ</strong>: pelo meio de, em meio a, no meio de</p>
                            <p className="italic text-gray-700 ml-2 mt-1">Amú pituna piterarupí, asendú yepé nheenga. (Pelo meio da outra noite, ouvi uma voz.)</p>
                            <p className="italic text-gray-700 ml-2 mt-1">Aintá usu nhaã tatatingawasú piterarupí... (Elas foram pelo meio daquela fumaça...)</p>
                        </li>
                        <li>
                            <p><strong>ARARUPÍ</strong>: por cima de</p>
                            <p className="italic text-gray-700 ml-2 mt-1">...Aintá umuyeréu mirá-itawasú aintá ararupí. (Eles rolaram grandes paus por cima deles.)</p>
                        </li>
                        <li>
                            <p><strong>WIRARUPÍ</strong>: por baixo de</p>
                            <p className="italic text-gray-700 ml-2 mt-1">Iwí wirarupí paá aikwé pé... (Contam que, por baixo da terra, havia caminho...)</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        {/* SUÍ */}
        <div className="bg-blue-50 rounded-xl overflow-hidden border border-blue-200">
            <div className="bg-blue-100 p-4 border-b border-blue-200">
                <h3 className="text-2xl font-bold text-blue-800">SUÍ</h3>
                <p className="text-blue-700">de, desde (origem)</p>
            </div>
            <div className="p-6 grid gap-4">
                <div className="bg-white p-4 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-3">1. de (indicando origem ou causa)</p>
                    <ul className="space-y-3">
                        <li>
                            <p className="font-medium">Apurandú ne <span className="text-blue-600 font-bold">suí</span> maã aputari akwáu.</p>
                            <p className="text-gray-600 italic text-sm">Pergunto de você o que quero saber.</p>
                        </li>
                        <li>
                            <p className="font-medium">Indé resemu se <span className="text-blue-600 font-bold">suí</span>.</p>
                            <p className="text-gray-600 italic text-sm">Você nasceu (ou saiu) de mim.</p>
                        </li>
                        <li>
                            <p className="font-medium">Ixé ayúri paranã <span className="text-blue-600 font-bold">suí</span>.</p>
                            <p className="text-gray-600 italic text-sm">Eu venho do rio.</p>
                        </li>
                    </ul>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-3">2. desde</p>
                    <ul className="space-y-3">
                        <li>
                            <p className="font-medium">Aé uyupirú ana uwatá garapá <span className="text-blue-600 font-bold">suí</span>.</p>
                            <p className="text-gray-600 italic text-sm">Ele começou a andar desde o porto.</p>
                        </li>
                        <li>
                            <p className="font-medium">Ixé asarú indé amukwesé <span className="text-blue-600 font-bold">suí</span>.</p>
                            <p className="text-gray-600 italic text-sm">Eu te espero desde anteontem.</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        {/* RIRÉ */}
        <div className="bg-purple-50 rounded-xl overflow-hidden border border-purple-200">
            <div className="bg-purple-100 p-4 border-b border-purple-200">
                <h3 className="text-2xl font-bold text-purple-800">RIRÉ</h3>
                <p className="text-purple-700">depois de, após</p>
            </div>
            <div className="p-6 grid gap-4">
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="font-medium">Se <span className="text-purple-600 font-bold">riré</span> usika ana amú apigawa.</p>
                    <p className="text-gray-600 italic">Depois de mim chegou outro homem.</p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                    <p className="font-medium">Murasí <span className="text-purple-600 font-bold">riré</span>, aé ukiri ana.</p>
                    <p className="text-gray-600 italic">Após o baile, ele dormiu.</p>
                </div>
            </div>
        </div>

      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('pospositions_pronouns')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Verbos de Existência →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarPrepositions;
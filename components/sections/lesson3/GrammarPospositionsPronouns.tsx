import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarPospositionsPronouns: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('prepositions');
  };

  return (
    <SectionContainer id="pospositions_pronouns">
      <h2 className="text-3xl font-bold text-green-800 mb-6">📍 Posposições com Pronomes</h2>

      <div className="mb-10">
        <p className="text-gray-700 mb-6 text-lg">
            Como vimos na Lição 2, as posposições (como <em>irũmu, ruakí, suí, kití</em>) vêm depois do nome.
            Mas o que acontece quando usamos com pronomes (comigo, com ele, dele)?
        </p>

        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 shadow-sm">
            <h3 className="text-xl font-bold text-purple-800 mb-4">A Regra Geral</h3>
            <p className="text-gray-700 mb-4">
                Com as posposições, deve-se usar os pronomes da <strong>2ª classe</strong> (ou pronomes complementos/possessivos):
                <br/><span className="font-bold text-purple-700">se, ne, i, yané, pe, aintá</span>.
            </p>
            <p className="text-gray-600 mb-6 text-sm">
                Não se usa os pronomes pessoais retos (ixé, indé, aé, yandé, penhẽ) com posposições, exceto em um caso específico.
            </p>

            <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400 mb-6 space-y-3">
                <div className="border-b border-gray-100 pb-2">
                    <p className="font-bold text-gray-800">Aé usú <span className="text-purple-600">se irũmu</span>.</p>
                    <p className="text-xs text-red-500 line-through">e não "ixé irũmu"</p>
                    <p className="text-gray-600 italic mt-1">Ele vai comigo.</p>
                </div>
                <div className="border-b border-gray-100 pb-2">
                    <p className="font-bold text-gray-800">Maria upitá <span className="text-purple-600">ne ruakí</span>.</p>
                    <p className="text-xs text-red-500 line-through">e não "indé ruakí"</p>
                    <p className="text-gray-600 italic mt-1">Maria fica perto de ti.</p>
                </div>
                <div>
                    <p className="font-bold text-gray-800">Pedro usú apekatú <span className="text-purple-600">pe suí</span>.</p>
                    <p className="text-xs text-red-500 line-through">e não "penhẽ suí"</p>
                    <p className="text-gray-600 italic mt-1">Pedro vai longe de vocês.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-lg shadow-sm">
                    <h4 className="font-bold text-green-700 mb-3 border-b border-green-100 pb-2">✅ Forma Correta</h4>
                    <ul className="space-y-3">
                        <li className="flex flex-col">
                            <span className="font-bold text-gray-800">se irũmu</span>
                            <span className="text-sm text-gray-500">comigo (com meu)</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="font-bold text-gray-800">ne ruakí</span>
                            <span className="text-sm text-gray-500">perto de ti (teu perto)</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="font-bold text-gray-800">i suí</span>
                            <span className="text-sm text-gray-500">dele/dela (seu longe/origem)</span>
                        </li>
                         <li className="flex flex-col">
                            <span className="font-bold text-gray-800">yané kití</span>
                            <span className="text-sm text-gray-500">para nós (nossa direção)</span>
                        </li>
                    </ul>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-sm opacity-75">
                    <h4 className="font-bold text-red-700 mb-3 border-b border-red-100 pb-2">❌ Forma Incorreta</h4>
                    <ul className="space-y-3">
                        <li className="flex flex-col">
                            <span className="text-gray-400 line-through">ixé irũmu</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="text-gray-400 line-through">indé ruakí</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="text-gray-400 line-through">aé suí</span>
                        </li>
                         <li className="flex flex-col">
                            <span className="text-gray-400 line-through">yandé kití</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="mt-6 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                <h5 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">⚠️ Exceção: ARAMA</h5>
                <p className="text-sm text-gray-700 mb-3">
                    A posposição <strong>ARAMA</strong> (para, com intuito de) é acompanhada por pronomes pessoais da <strong>1ª classe</strong> (ixé, indé, aé...):
                </p>
                <div className="space-y-2 bg-white p-3 rounded border border-yellow-100">
                    <div>
                        <p className="font-bold text-gray-800">Reruri timbiú <span className="text-yellow-700">ixé arama</span>.</p>
                        <p className="text-xs text-gray-500">Traga comida para mim.</p>
                    </div>
                    <div>
                        <p className="font-bold text-gray-800">Amunhã pindá-itá <span className="text-yellow-700">indé arama</span>.</p>
                        <p className="text-xs text-gray-500">Faço anzóis para você.</p>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Nova Seção: SUPÉ vs ARAMA */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-sm mt-8">
            <h3 className="text-xl font-bold text-blue-800 mb-4">Diferença entre SUPÉ e ARAMA</h3>
            <p className="text-gray-700 mb-4">
                Com os pronomes da <strong>3ª pessoa</strong> ou com <strong>substantivos</strong>, só <strong>SUPÉ</strong> é usada com o sentido de "para". 
                Com a 1ª e a 2ª pessoas, usa-se <strong>ARAMA</strong>:
            </p>
            
            <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex flex-col gap-3">
                        <div className="border-l-4 border-green-400 pl-3">
                            <p className="font-bold text-gray-800">Apurakí <span className="text-green-600">indé arama</span>.</p>
                            <p className="text-sm text-gray-600">Trabalho para ti. (2ª pessoa)</p>
                        </div>
                        
                        <div className="border-l-4 border-green-400 pl-3">
                            <p className="font-bold text-gray-800">Reruri aé <span className="text-green-600">ixé arama</span>.</p>
                            <p className="text-sm text-gray-600">Traga-o para mim. (1ª pessoa)</p>
                            <p className="text-xs text-red-400 italic mt-0.5">não se diz "se supé"</p>
                        </div>

                        <hr className="border-gray-100"/>

                        <div className="border-l-4 border-blue-400 pl-3">
                            <p className="font-bold text-gray-800">Apurakí <span className="text-blue-600">Maria supé</span>.</p>
                            <p className="text-sm text-gray-600">Trabalho para Maria. (Substantivo)</p>
                        </div>
                        
                        <div className="border-l-4 border-blue-400 pl-3">
                            <p className="font-bold text-gray-800">Anheẽ “puranga ara” <span className="text-blue-600">aintá supé</span>.</p>
                            <p className="text-sm text-gray-600">Digo “bom dia” para eles. (Pronome de 3ª p.)</p>
                        </div>
                        
                        <div className="border-l-4 border-blue-400 pl-3">
                            <p className="font-bold text-gray-800 italic">...Unheẽ paá yepé ara i <span className="text-blue-600">apigawa-itá supé</span>...</p>
                            <p className="text-sm text-gray-600">Contam que disse um dia aos seus homens... (Amorim, p. 25, 2)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Nova Seção: XUPÉ */}
        <div className="bg-gray-100 p-6 rounded-xl border border-gray-200 mt-8">
            <h3 className="text-lg font-bold text-gray-800 mb-2">💡 Nota: A forma XUPÉ</h3>
            <p className="text-gray-700 mb-3">
                A posposição <strong>SUPÉ</strong>, quando segue o pronome <strong>I</strong> (dele/dela/seu/sua), assume a forma <strong>XUPÉ</strong>:
            </p>
            <div className="bg-white p-3 rounded border border-gray-200 inline-block">
                <p className="font-bold text-gray-800">Ixé apiripana xirura <span className="text-purple-600">i xupé</span>.</p>
                <p className="text-sm text-gray-500 italic">Eu compro calça para ele.</p>
            </div>
        </div>

      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('possessives')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Mais Posposições →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarPospositionsPronouns;
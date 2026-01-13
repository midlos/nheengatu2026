import React from 'react';
import SectionContainer from '../../SectionContainer';
import { SectionProps } from '../../../types';

const GrammarMisc: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('vocabulary');
  };

  return (
    <SectionContainer id="misc">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔮 Verbos e Futuro</h2>

      {/* Existential Verbs */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-teal-700 mb-4">Verbos de Existência (Haver/Ter)</h3>
        <p className="text-gray-600 mb-4">São formas invariáveis, geralmente usadas no início da frase.</p>
        
        <div className="grid gap-4">
            <div className="bg-teal-50 p-4 rounded-lg border-l-4 border-teal-500">
                <div className="flex items-center justify-between">
                    <h4 className="font-bold text-lg text-teal-800">AIKWÉ</h4>
                    <span className="text-sm bg-teal-200 text-teal-800 px-2 py-1 rounded">Há / Existe</span>
                </div>
                <p className="mt-2 font-medium">Aikwé mukũi igara paranã upé.</p>
                <p className="text-gray-600 italic">Há duas canoas no rio.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                    <h4 className="font-bold text-lg text-blue-800">AIWÃ</h4>
                    <span className="text-sm bg-blue-200 text-blue-800 px-2 py-1 rounded">Haverá (Iminente)</span>
                </div>
                <p className="mt-2 font-medium">Aiwã amana.</p>
                <p className="text-gray-600 italic">Já haverá chuva (vai chover logo).</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                    <h4 className="font-bold text-lg text-purple-800">XUKÚI</h4>
                    <span className="text-sm bg-purple-200 text-purple-800 px-2 py-1 rounded">Eis / Aqui está</span>
                </div>
                <p className="mt-2 font-medium">Xukúi sekuyara.</p>
                <p className="text-gray-600 italic">Eis o dinheiro (aqui está o dinheiro).</p>
            </div>
        </div>
      </div>

      {/* Demonstratives */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-orange-700 mb-4">Demonstrativos</h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white shadow p-5 rounded-xl border border-gray-100">
                <h4 className="text-xl font-bold text-gray-800 mb-2">KWÁ</h4>
                <p className="text-sm text-gray-500 uppercase font-bold mb-4">Este / Esta / Isto / Aqui</p>
                <ul className="space-y-2">
                    <li><strong>Kwá</strong> tawa puranga. <span className="text-gray-500">(Esta cidade é bonita)</span></li>
                    <li><strong>Kwá</strong> suí. <span className="text-gray-500">(Daqui)</span></li>
                    <li><strong>Kwá</strong> kití. <span className="text-gray-500">(Para cá)</span></li>
                </ul>
            </div>
            <div className="bg-white shadow p-5 rounded-xl border border-gray-100">
                <h4 className="text-xl font-bold text-gray-800 mb-2">NHAÃ</h4>
                <p className="text-sm text-gray-500 uppercase font-bold mb-4">Aquele / Aquela / Aquilo</p>
                <ul className="space-y-2">
                    <li><strong>Nhaã</strong> tawa puxiwera. <span className="text-gray-500">(Aquela cidade é feia)</span></li>
                    <li>Plural: <strong>Nhaã-itá</strong>. <span className="text-gray-500">(Aqueles)</span></li>
                </ul>
            </div>
        </div>
      </div>

      {/* Future */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-red-700 mb-4">O Futuro (KURÍ)</h3>
        <p className="text-gray-700 mb-4">
            O futuro em nheengatu se faz adicionando a partícula <strong>KURÍ</strong> após o verbo ou advérbio.
        </p>
        
        <div className="bg-red-50 p-6 rounded-xl border border-red-100 flex flex-col gap-4">
            <div className="flex items-center gap-3">
                <span className="text-3xl">🔜</span>
                <div>
                    <p className="text-lg font-bold text-red-800">Asú <span className="text-black bg-yellow-200 px-1 rounded">kurí</span> São Gabriel kití.</p>
                    <p className="text-gray-600">Irei a São Gabriel.</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-3xl">📅</span>
                <div>
                    <p className="text-lg font-bold text-red-800">Wirandé <span className="text-black bg-yellow-200 px-1 rounded">kurí</span> yamunhã yané ruka.</p>
                    <p className="text-gray-600">Amanhã faremos nossa casa.</p>
                </div>
            </div>
            <div className="text-sm text-red-800 bg-red-100 p-3 rounded mt-2">
                <strong>Nota:</strong> Em perguntas, <em>KURÍ</em> vem antes do verbo: <br/>
                "Mairamé taá <strong>kurí</strong> indé repurungitá?" (Quando você falará?)
            </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('prepositions')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Vocabulário →
        </button>
      </div>
    </SectionContainer>
  );
};

export default GrammarMisc;
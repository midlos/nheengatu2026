import React from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

const adjectives = [
  { w: 'puranga', m: 'bom, bonito', type: 1 },
  { w: 'pisasú', m: 'novo', type: 1 },
  { w: 'piranga', m: 'vermelho', type: 1 },
  { w: 'pixuna', m: 'preto', type: 1 },
  { w: 'puxiwera', m: 'feio, mau', type: 1 },
  { w: 'pirasua', m: 'pobre', type: 1 },
  { w: 'pukú', m: 'comprido', type: 2 },
  { w: 'kweré', m: 'cansado', type: 2 },
  { w: 'pusé', m: 'pesado', type: 2 },
  { w: 'kiá', m: 'sujo', type: 2 },
  { w: 'apara', m: 'torto', type: 2 },
  { w: 'awaeté', m: 'valente', type: 2 },
  { w: 'yumasí', m: 'faminto', type: 2 },
  { w: 'apwã', m: 'redondo', type: 2 },
];

const Adjectives: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const handleNext = () => {
    onComplete();
    onNavigate('genitive');
  };

  return (
    <SectionContainer id="adjectives">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🎨 Adjetivos</h2>

      {/* Intro Definitions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-purple-800 mb-3">Qualificativos</h3>
          <p className="text-gray-700 mb-3">Qualificam o substantivo sem afirmar ou negar nada (função de adjunto adnominal):</p>
          <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
            <p className="text-lg"><strong>kurumĩ puranga</strong></p>
            <p className="text-gray-500">menino bonito</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-teal-800 mb-3">Predicativos</h3>
          <p className="text-gray-700 mb-3">Afirmam uma qualidade sobre o sujeito (função de predicado nominal):</p>
          <div className="bg-white p-4 rounded-lg border-l-4 border-teal-400">
            <p className="text-lg"><strong>Kurumĩ puranga.</strong></p>
            <p className="text-gray-500">O menino é bonito.</p>
            <p className="text-xs text-gray-400 mt-1">(Verbo "ser" é implícito)</p>
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-green-800 mb-4">📖 Lista de Adjetivos</h3>
      <p className="text-gray-600 mb-4">Adjetivos marcados com <span className="bg-orange-200 px-2 py-1 rounded text-orange-900 font-bold text-xs">(se)</span> são da 2ª classe:</p>

      {/* List */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {adjectives.map((adj, i) => (
          <div 
            key={i}
            className={`
              p-4 rounded-lg card-hover cursor-pointer border-2 relative
              ${adj.type === 1 ? 'bg-blue-50 border-transparent' : 'bg-orange-50 border-orange-200'}
            `}
          >
            <div className="flex items-center gap-2">
              <span className={`font-bold ${adj.type === 1 ? 'text-blue-700' : 'text-orange-700'}`}>{adj.w}</span>
              {adj.type === 2 && <span className="bg-orange-200 px-1 rounded text-xs text-orange-800 font-bold">(se)</span>}
            </div>
            <p className="text-gray-600">{adj.m}</p>
          </div>
        ))}
      </div>

      {/* Rules Section */}
      <div className="space-y-6">
        
        {/* 2nd Class Rule */}
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-yellow-800 mb-3">💡 Adjetivos da 2ª Classe (Predicativos)</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
                Quando adjetivos da 2ª classe são usados na função de predicativo (depois do sujeito), utilizamos o <strong>i</strong> (enfático) entre sujeito e predicado:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-yellow-400">
                <p className="font-bold text-lg">Igara <span className="text-orange-600">i</span> pusé.</p>
                <p className="text-sm text-gray-500">A canoa (ela) é pesada.</p>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-yellow-400">
                <p className="font-bold text-lg">Kurumĩ <span className="text-orange-600">i</span> kiá.</p>
                <p className="text-sm text-gray-500">O menino (ele) é sujo.</p>
            </div>
            </div>
        </div>

        {/* Position Rule */}
        <div className="bg-indigo-50 border-2 border-indigo-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-indigo-800 mb-3">↔️ Posição do Adjetivo (Posposto e Anteposto)</h3>
            <p className="text-gray-700 mb-4">
                O adjetivo qualificativo geralmente vem depois do substantivo (<strong>posposto</strong>), mas também pode vir antes (<strong>anteposto</strong>) para ênfase ou estilo. Ambos estão corretos.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <h4 className="font-bold text-indigo-700 text-sm uppercase mb-2">Posposto (Mais Comum)</h4>
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                        <p className="font-bold">ara <span className="text-indigo-600">puranga</span></p>
                        <p className="text-sm text-gray-500">dia bonito</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-indigo-700 text-sm uppercase mb-2">Anteposto (Ênfase)</h4>
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                        <p className="font-bold"><span className="text-indigo-600">puranga</span> ara</p>
                        <p className="text-sm text-gray-500">bom dia (belo dia)</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Ser vs Estar (iku) */}
        <div className="bg-red-50 border-2 border-red-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 mb-3">⏳ Ser vs. Estar (Uso do verbo 'ikú')</h3>
            <p className="text-gray-700 mb-4">
                Como distinguimos entre algo permanente ("ela é bonita") e algo temporário ("ela está bonita")?
            </p>
            
            <div className="space-y-4">
                <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                    <div className="text-2xl bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center">🗿</div>
                    <div>
                        <h4 className="font-bold text-gray-800">Permanente (Ser)</h4>
                        <p className="text-sm text-gray-600 mb-2">Não usamos verbo. A qualidade é inerente.</p>
                        <p className="font-bold text-lg text-red-700">Aé puranga.</p>
                        <p className="text-sm text-gray-500">Ela é bonita. (Sempre foi, é a beleza dela)</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                    <div className="text-2xl bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center">⏰</div>
                    <div>
                        <h4 className="font-bold text-gray-800">Temporário/Casual (Estar)</h4>
                        <p className="text-sm text-gray-600 mb-2">Usamos o verbo <strong>ikú</strong> (estar) após o adjetivo.</p>
                        <p className="font-bold text-lg text-red-700">Aé puranga <span className="underline">uikú</span>.</p>
                        <p className="text-sm text-gray-500">Ela está bonita. (Hoje, neste momento)</p>
                    </div>
                </div>
            </div>
        </div>

      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('pronouns')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Genitivo →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Adjectives;
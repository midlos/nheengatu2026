import React, { useState } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

type VerbType = 'ikú' | 'sasá' | 'pitá' | 'kwáu';

const conjugations: Record<VerbType, { root: string; prefixes: string[] }> = {
  ikú: { root: 'ikú', prefixes: ['a', 're', 'u', 'ya', 'pe', 'u'] },
  sasá: { root: 'sasá', prefixes: ['a', 're', 'u', 'ya', 'pe', 'u'] },
  pitá: { root: 'pitá', prefixes: ['a', 're', 'u', 'ya', 'pe', 'u'] },
  kwáu: { root: 'kwáu', prefixes: ['a', 're', 'u', 'ya', 'pe', 'u'] }
};

const pronouns = ['ixé', 'indé', 'aé', 'yandé', 'penhẽ', 'aintá'];
const pronounMeanings = ['eu', 'você', 'ele/ela', 'nós', 'vocês', 'eles/elas'];

const Verbs: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [selectedVerb, setSelectedVerb] = useState<VerbType>('ikú');
  const [inputs, setInputs] = useState<string[]>(Array(6).fill(''));
  const [status, setStatus] = useState<('correct' | 'incorrect' | 'neutral')[]>(Array(6).fill('neutral'));

  const handleInputChange = (index: number, val: string) => {
    const newInputs = [...inputs];
    newInputs[index] = val;
    setInputs(newInputs);
  };

  const handleBlur = (index: number) => {
    const currentVerbData = conjugations[selectedVerb];
    const expected = currentVerbData.prefixes[index] + currentVerbData.root;
    
    const newStatus = [...status];
    if (inputs[index].toLowerCase().trim() === expected) {
        newStatus[index] = 'correct';
    } else if (inputs[index].trim() !== '') {
        newStatus[index] = 'incorrect';
    } else {
        newStatus[index] = 'neutral';
    }
    setStatus(newStatus);
  };

  const handleVerbChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedVerb(e.target.value as VerbType);
    setInputs(Array(6).fill(''));
    setStatus(Array(6).fill('neutral'));
  };

  const handleNext = () => {
    onComplete();
    onNavigate('pronouns');
  };

  return (
    <SectionContainer id="verbs">
      <h2 className="text-3xl font-bold text-green-800 mb-6">📝 Conjugação Verbal</h2>
      <p className="text-gray-600 mb-6">Aprenda como conjugar verbos no <strong>presente do indicativo</strong>:</p>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Static examples */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-xl p-6 shadow-sm">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">IKÚ - estar</h3>
          <div className="space-y-2">
            {[
              ['ixé', 'aikú', 'eu estou'],
              ['indé', 'reikú', 'você está'],
              ['aé', 'uikú', 'ele/ela está'],
              ['yandé', 'yaikú', 'nós estamos'],
              ['penhẽ', 'peikú', 'vocês estão'],
              ['aintá', 'uikú', 'eles/elas estão']
            ].map(([p, v, m], i) => (
              <div key={i} className="flex justify-between bg-white/80 p-2 rounded-lg text-sm md:text-base">
                <span className="font-bold text-blue-700 w-16">{p}</span>
                <span className="font-medium flex-1">{v}</span>
                <span className="text-gray-500 text-xs md:text-sm">{m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-6 shadow-sm">
          <h3 className="text-2xl font-bold text-green-800 mb-4">SASÁ - passar</h3>
          <div className="space-y-2">
            {[
              ['ixé', 'asasá', 'eu passo'],
              ['indé', 'resasá', 'você passa'],
              ['aé', 'usasá', 'ele/ela passa'],
              ['yandé', 'yasasá', 'nós passamos'],
              ['penhẽ', 'pesasá', 'vocês passam'],
              ['aintá', 'usasá', 'eles/elas passam']
            ].map(([p, v, m], i) => (
                <div key={i} className="flex justify-between bg-white/80 p-2 rounded-lg text-sm md:text-base">
                <span className="font-bold text-green-700 w-16">{p}</span>
                <span className="font-medium flex-1">{v}</span>
                <span className="text-gray-500 text-xs md:text-sm">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-bold text-yellow-800 mb-3">🔑 Padrão de Conjugação</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            {['a-', 're-', 'u-', 'ya-', 'pe-', 'u-'].map((prefix, i) => (
                <div key={i} className="bg-white p-3 rounded-lg shadow-sm">
                    <strong className="text-lg text-yellow-700">{prefix}</strong>
                    <p className="text-xs text-gray-500">{pronouns[i]}</p>
                </div>
            ))}
        </div>
      </div>

      <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
        <h3 className="text-xl font-bold text-purple-800 mb-4">🎮 Pratique a Conjugação</h3>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Escolha um verbo:</label>
          <select 
            className="w-full p-3 border-2 border-purple-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            value={selectedVerb}
            onChange={handleVerbChange}
          >
            <option value="ikú">IKÚ (estar)</option>
            <option value="sasá">SASÁ (passar)</option>
            <option value="pitá">PITÁ (ficar)</option>
            <option value="kwáu">KWÁU (saber)</option>
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pronouns.map((p, i) => (
            <div key={i} className="bg-white p-3 rounded-lg flex items-center gap-2 shadow-sm">
              <span className="font-bold text-purple-700 w-16">{p}</span>
              <input 
                type="text" 
                className={`flex-1 p-2 border-2 rounded-lg outline-none transition-colors
                    ${status[i] === 'correct' ? 'border-green-500 bg-green-50' : ''}
                    ${status[i] === 'incorrect' ? 'border-red-500 bg-red-50' : 'border-purple-200'}
                `}
                placeholder="Digite..."
                value={inputs[i]}
                onChange={(e) => handleInputChange(i, e.target.value)}
                onBlur={() => handleBlur(i)}
              />
              <span className="text-xs text-gray-400 w-20 hidden sm:block">({pronounMeanings[i]})</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('vocabulary')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Pronomes →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Verbs;
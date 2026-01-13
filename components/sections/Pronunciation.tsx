import React, { useState } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

interface Rule {
  id: number;
  title: string;
  color: string;
  borderColor: string;
  textColor: string;
  description: string;
  examples: { word: string; note?: string }[];
}

const rules: Rule[] = [
  {
    id: 1,
    title: "1️⃣ Palavras Oxítonas",
    color: "from-green-50 to-emerald-50",
    borderColor: "hover:border-green-300",
    textColor: "text-green-800",
    description: "Todas as palavras oxítonas (acento na última sílaba) recebem acento gráfico.",
    examples: [
      { word: "yasí", note: "(lua)" },
      { word: "wará", note: "(sol)" },
      { word: "asú", note: "(vou)" },
      { word: "yuká", note: "(matar)" },
      { word: "eré", note: "(sim)" }
    ]
  },
  {
    id: 2,
    title: "2️⃣ Palavras Paroxítonas",
    color: "from-blue-50 to-cyan-50",
    borderColor: "hover:border-blue-300",
    textColor: "text-blue-800",
    description: "As palavras paroxítonas (acento na penúltima sílaba) geralmente não são acentuadas graficamente.",
    examples: [
      { word: "igara", note: "(canoa)" },
      { word: "mimbira", note: "(filho)" }
    ]
  },
  {
    id: 3,
    title: "3️⃣ Palavras Proparoxítonas",
    color: "from-purple-50 to-violet-50",
    borderColor: "hover:border-purple-300",
    textColor: "text-purple-800",
    description: "As palavras proparoxítonas são sempre acentuadas.",
    examples: [
      { word: "pitérupi", note: "(pelo meio)" }
    ]
  },
  {
    id: 4,
    title: "4️⃣ Hiatos I e U",
    color: "from-orange-50 to-amber-50",
    borderColor: "hover:border-orange-300",
    textColor: "text-orange-800",
    description: "Os hiatos I e U são acentuados graficamente, em qualquer posição em que estiverem.",
    examples: [
      { word: "kuíri", note: "(agora)" },
      { word: "suú", note: "(caça/animal)" }
    ]
  },
  {
    id: 5,
    title: "5️⃣ Ditongos Precedidos de Vogal",
    color: "from-pink-50 to-rose-50",
    borderColor: "hover:border-pink-300",
    textColor: "text-pink-800",
    description: "Quando um ditongo for antecedido por uma vogal, acentua-se graficamente a vogal tônica I ou U do ditongo.",
    examples: [
      { word: "tapayúna", note: "(tapajós)" },
      { word: "kumaíwa", note: "(cumaíva)" }
    ]
  },
  {
    id: 6,
    title: "6️⃣ Ditongos Finais",
    color: "from-teal-50 to-cyan-50",
    borderColor: "hover:border-teal-300",
    textColor: "text-teal-800",
    description: "Acentuam-se todos os ditongos em posição final.",
    examples: [
      { word: "yeréu", note: "(virar)" },
      { word: "umundéu", note: "(armou)" },
      { word: "akayú", note: "(caju/ano)" },
      { word: "yukáu", note: "(sal)" }
    ]
  }
];

const Pronunciation: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [openRule, setOpenRule] = useState<number | null>(null);

  const toggleRule = (id: number) => {
    setOpenRule(openRule === id ? null : id);
  };

  const handleNext = () => {
    onComplete();
    onNavigate('phonemes');
  };

  return (
    <SectionContainer id="pronunciation">
      <h2 className="text-3xl font-bold text-green-800 mb-6">🔤 Acentuação</h2>

      <div className="space-y-4 mb-8">
        {rules.map((rule) => (
          <div 
            key={rule.id}
            className={`
              bg-gradient-to-r ${rule.color} p-5 rounded-xl cursor-pointer card-hover border-2 border-transparent ${rule.borderColor} transition-all duration-300
            `}
            onClick={() => toggleRule(rule.id)}
          >
            <div className="flex items-center justify-between">
              <h3 className={`font-bold ${rule.textColor}`}>{rule.title}</h3>
              <span className={`text-2xl transition-transform duration-300 ${openRule === rule.id ? 'rotate-180' : ''}`}>▼</span>
            </div>
            {openRule === rule.id && (
              <div className={`mt-4 pt-4 border-t ${rule.textColor.replace('text-', 'border-').replace('800', '200')} animate-fadeIn`}>
                <p className="text-gray-700 mb-3">{rule.description}</p>
                <div className="flex gap-4 flex-wrap">
                  {rule.examples.map((ex, idx) => (
                    <div key={idx} className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                      <span className={`font-bold ${rule.textColor}`}>{ex.word}</span>
                      {ex.note && <span className="text-gray-500 text-sm ml-2">{ex.note}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 rounded-xl p-6 border-l-4 border-yellow-400 mb-8 shadow-sm">
        <h3 className="text-lg font-bold text-yellow-800 mb-3">📝 Notas Importantes de Ortografia</h3>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="bg-yellow-200 text-yellow-800 font-bold px-2 rounded text-sm">W</span>
            <span>
              Usado em vez de <strong>U</strong> nos ditongos crescentes (semivogal + vogal).<br/>
              Ex: <em>watá</em> (andar), <em>wirá</em> (pássaro).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="bg-yellow-200 text-yellow-800 font-bold px-2 rounded text-sm">Y</span>
            <span>
              Usado em vez de <strong>I</strong> nos ditongos crescentes (semivogal + vogal).<br/>
              Ex: <em>yara</em> (dono), <em>yasí</em> (lua).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="bg-yellow-200 text-yellow-800 font-bold px-2 rounded text-sm">NT</span>
            <span>
              No início da palavra (ocorre apenas em <em>nti</em>), pronuncia-se como <strong>T</strong>.<br/>
              Ex: <em>nti</em> (leia "ti") = não.
            </span>
          </li>
        </ul>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => onNavigate('intro')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition shadow-sm">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition shadow-lg transform hover:scale-105">
          Próximo: Fonemas →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Pronunciation;
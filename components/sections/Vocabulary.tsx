import React, { useState } from 'react';
import SectionContainer from '../SectionContainer';
import { SectionProps } from '../../types';

interface Example {
  n: string; // Nheengatu
  p: string; // Portuguese
}

interface WordItem {
  n: string; // Nheengatu
  p: string; // Portuguese
  examples: Example[];
}

interface WordCategory {
  id: string;
  title: string;
  icon: string;
  color: string; // Tailwind color class base (e.g., 'blue')
  words: WordItem[];
}

const vocabularyData: WordCategory[] = [
  {
    id: 'greetings',
    title: 'Saudações e Expressões',
    icon: '👋',
    color: 'emerald',
    words: [
      { 
        n: 'Puranga ara', p: 'Bom dia',
        examples: [
          { n: "Puranga ara, se anama.", p: "Bom dia, minha família." },
          { n: "Puranga ara, Maria!", p: "Bom dia, Maria!" },
          { n: "Puranga ara! Mayé taá indé?", p: "Bom dia! Como você está?" }
        ]
      },
      { 
        n: 'Puranga karuka', p: 'Boa tarde',
        examples: [
          { n: "Puranga karuka, Pedro.", p: "Boa tarde, Pedro." },
          { n: "Puranga karuka, se camarara.", p: "Boa tarde, meu amigo." },
          { n: "Puranga karuka! Indé puranga?", p: "Boa tarde! Você está bem?" }
        ]
      },
      { 
        n: 'Puranga pituna', p: 'Boa noite',
        examples: [
          { n: "Puranga pituna, nhaã.", p: "Boa noite, senhora." },
          { n: "Puranga pituna! Aikú kweré.", p: "Boa noite! Estou cansado." },
          { n: "Puranga pituna penhẽ arama.", p: "Boa noite para vocês." }
        ]
      },
      { 
        n: 'Kwekatú', p: 'Obrigado(a)',
        examples: [
          { n: "Kwekatú, se mimbira.", p: "Obrigado, meu filho." },
          { n: "Kwekatú ne riré.", p: "Obrigado por você." },
          { n: "Kwekatú! Indé puranga reté.", p: "Obrigado! Você é muito bom." }
        ]
      },
      { 
        n: 'Kwekatú reté', p: 'Muito obrigado(a)',
        examples: [
          { n: "Kwekatú reté, Maria.", p: "Muito obrigado, Maria." },
          { n: "Kwekatú reté timbiú riré.", p: "Muito obrigado pela comida." },
          { n: "Ixé aikú puranga. Kwekatú reté.", p: "Eu estou bem. Muito obrigado." }
        ]
      },
      { 
        n: 'Puranga tẽ', p: 'Bem mesmo / Tudo bem',
        examples: [
          { n: "Ixé puranga tẽ.", p: "Eu estou bem mesmo." },
          { n: "-Mayé taá indé? -Puranga tẽ.", p: "-Como vai você? -Tudo bem." },
          { n: "Aé puranga tẽ uikú.", p: "Ele está muito bem." }
        ]
      },
    ]
  },
  {
    id: 'people',
    title: 'Pessoas e Família',
    icon: '👨‍👩‍👧',
    color: 'blue',
    words: [
      { 
        n: 'anama', p: 'família, parente',
        examples: [
          { n: "Aé se anama.", p: "Ele é meu parente." },
          { n: "Maria anama uikú iké.", p: "A família de Maria está aqui." },
          { n: "Indé se anama?", p: "Você é meu parente?" }
        ]
      },
      { 
        n: 'mena', p: 'marido',
        examples: [
          { n: "Pedro Maria mena.", p: "Pedro é marido de Maria." },
          { n: "Se mena puranga.", p: "Meu marido é bonito." },
          { n: "Awá taá ne mena?", p: "Quem é seu marido?" }
        ]
      },
      { 
        n: 'mimbira', p: 'filho / filha (da mãe)',
        examples: [
          { n: "Antônio Maria mimbira.", p: "Antônio é filho de Maria." },
          { n: "Se mimbira uikú iké.", p: "Meu filho está aqui." },
          { n: "Indé se mimbira.", p: "Você é meu filho." }
        ]
      },
      { 
        n: 'manha', p: 'mãe',
        examples: [
          { n: "Awá taá ne manha?", p: "Quem é sua mãe?" },
          { n: "Se manha Maria.", p: "Minha mãe é Maria." },
          { n: "Manha uikú uka upé.", p: "Mamãe está em casa." }
        ]
      },
      { 
        n: 'apigawa', p: 'homem',
        examples: [
          { n: "Nhaã apigawa Pedro.", p: "Aquele homem é Pedro." },
          { n: "Apigawa kirimbawa.", p: "O homem é forte." },
          { n: "Apigawa uikú igara upé.", p: "O homem está na canoa." }
        ]
      },
      { 
        n: 'kunhã', p: 'mulher',
        examples: [
          { n: "Maria kunhã puranga.", p: "Maria é mulher bonita." },
          { n: "Kunhã usasá iké.", p: "A mulher passa aqui." },
          { n: "Indé kunhã.", p: "Você é mulher." }
        ]
      },
      { 
        n: 'kurumĩ', p: 'menino',
        examples: [
          { n: "Kurumĩ uikú paranã upé.", p: "O menino está no rio." },
          { n: "Antônio kurumĩ puranga.", p: "Antônio é menino bonito." },
          { n: "Kurumĩ usasá.", p: "O menino passa." }
        ]
      },
      { 
        n: 'taína', p: 'criança',
        examples: [
          { n: "Taína uikú iké.", p: "A criança está aqui." },
          { n: "Taína surí.", p: "A criança é alegre." },
          { n: "Se mimbira taína.", p: "Meu filho é criança." }
        ]
      },
      { 
        n: 'mira', p: 'gente, pessoa',
        examples: [
          { n: "Mira puranga.", p: "Gente boa." },
          { n: "Awá taá nhaã mira?", p: "Quem é aquela pessoa?" },
          { n: "Aintá mira katú.", p: "Eles são gente boa." }
        ]
      },
    ]
  },
  {
    id: 'nature_objects',
    title: 'Natureza e Coisas',
    icon: '🛶',
    color: 'teal',
    words: [
      { 
        n: 'ara', p: 'dia, tempo, sol',
        examples: [
          { n: "Ko ara puranga.", p: "Este dia está bonito." },
          { n: "Ara aku.", p: "O sol está quente (dia quente)." },
          { n: "Mayé taá uikú ara?", p: "Como está o tempo?" }
        ]
      },
      { 
        n: 'pituna', p: 'noite',
        examples: [
          { n: "Pituna puranga.", p: "A noite é bonita." },
          { n: "Pituna pixuna.", p: "A noite é escura (preta)." },
          { n: "Aikú iké pituna.", p: "Estou aqui de noite." }
        ]
      },
      { 
        n: 'yasí', p: 'lua',
        examples: [
          { n: "Yasí puranga.", p: "A lua é bonita." },
          { n: "Yasí uikú ara upé.", p: "A lua está no céu." },
          { n: "Yasí apuã.", p: "A lua é redonda." }
        ]
      },
      { 
        n: 'paranã', p: 'rio',
        examples: [
          { n: "Paranã pukú.", p: "O rio é comprido." },
          { n: "Igara uikú paranã upé.", p: "A canoa está no rio." },
          { n: "Paranã yí.", p: "Água do rio." }
        ]
      },
      { 
        n: 'yí', p: 'água',
        examples: [
          { n: "Yí puranga.", p: "Água boa." },
          { n: "Se yumasí yí.", p: "Tenho fome de água (sede)." },
          { n: "Yí paranã.", p: "Água do rio." }
        ]
      },
      { 
        n: 'itá', p: 'pedra',
        examples: [
          { n: "Itá pusé.", p: "A pedra é pesada." },
          { n: "Itá piranga.", p: "Pedra vermelha." },
          { n: "Kurumĩ uikú itá ára.", p: "O menino está sobre a pedra." }
        ]
      },
      { 
        n: 'pirá', p: 'peixe',
        examples: [
          { n: "Pirá uikú paranã upé.", p: "O peixe está no rio." },
          { n: "Pirá puranga.", p: "O peixe é bom (bonito)." },
          { n: "Aintá uyuká pirá.", p: "Eles pescam (matam) peixe." }
        ]
      },
      { 
        n: 'timbiú', p: 'comida',
        examples: [
          { n: "Timbiú puranga.", p: "Comida boa." },
          { n: "Se yumasí timbiú.", p: "Tenho fome de comida." },
          { n: "Maria timbiú.", p: "Comida de Maria." }
        ]
      },
      { 
        n: 'igara', p: 'canoa',
        examples: [
          { n: "Pedro igara.", p: "Canoa de Pedro." },
          { n: "Igara pisasú.", p: "A canoa é nova." },
          { n: "Aikú igara upé.", p: "Estou na canoa." }
        ]
      },
      { 
        n: 'uka', p: 'casa',
        examples: [
          { n: "Maria uka.", p: "Casa de Maria." },
          { n: "Uka puranga.", p: "Casa bonita." },
          { n: "Aikú se uka upé.", p: "Estou na minha casa." }
        ]
      },
    ]
  },
  {
    id: 'verbs',
    title: 'Verbos (Ação e Estado)',
    icon: '⚡',
    color: 'red',
    words: [
      { 
        n: 'ikú', p: 'estar',
        examples: [
          { n: "Ixé aikú iké.", p: "Eu estou aqui." },
          { n: "Indé reikú uka upé.", p: "Você está na casa." },
          { n: "Maria uikú paranã upé.", p: "Maria está no rio." }
        ]
      },
      { 
        n: 'sasá', p: 'passar',
        examples: [
          { n: "Kurumĩ usasá.", p: "O menino passa." },
          { n: "Mayé taá indé resasá?", p: "Como você passa?" },
          { n: "Ixé asasá puranga.", p: "Eu passo bem." }
        ]
      },
      { 
        n: 'pitá', p: 'ficar',
        examples: [
          { n: "Ixé apitá iké.", p: "Eu fico aqui." },
          { n: "Indé repitá uka upé.", p: "Você fica na casa." },
          { n: "Aintá upitá.", p: "Eles ficam." }
        ]
      },
      { 
        n: 'kwáu', p: 'saber / conhecer',
        examples: [
          { n: "Ixé akwáu Pedro.", p: "Eu conheço Pedro." },
          { n: "Indé rekwáu nheengatu.", p: "Você sabe nheengatu." },
          { n: "Aé ukwáu puranga.", p: "Ele sabe bem." }
        ]
      },
      { 
        n: 'yuká', p: 'matar',
        examples: [
          { n: "Pedro uyuká pirá.", p: "Pedro mata peixe (pesca)." },
          { n: "Aé uyuká suú.", p: "Ele mata caça." },
          { n: "Ixé ayuká.", p: "Eu mato." }
        ]
      },
      { 
        n: 'semú', p: 'sair',
        examples: [
          { n: "Ixé asemú uka sui.", p: "Eu saio de casa." },
          { n: "Indé resemú.", p: "Você sai." },
          { n: "Yasí usemú.", p: "A lua sai (nasce)." }
        ]
      },
      { 
        n: 'repuká', p: 'rir',
        examples: [
          { n: "Taína urepuká.", p: "A criança ri." },
          { n: "Indé rerepuká.", p: "Você ri." },
          { n: "Maria urepuká reté.", p: "Maria ri muito." }
        ]
      },
      { 
        n: 'yapukái', p: 'gritar',
        examples: [
          { n: "Kurumĩ uyapukái.", p: "O menino grita." },
          { n: "Indé reyapukái.", p: "Você grita." },
          { n: "Ixé ayapukái.", p: "Eu grito." }
        ]
      },
    ]
  },
  {
    id: 'adjectives_1',
    title: 'Adjetivos (1ª Classe)',
    icon: '🎨',
    color: 'purple',
    words: [
      { 
        n: 'puranga', p: 'bom, bonito',
        examples: [
          { n: "Maria puranga.", p: "Maria é bonita." },
          { n: "Uka puranga.", p: "Casa bonita." },
          { n: "Ixé puranga.", p: "Eu sou bonito." }
        ]
      },
      { 
        n: 'pisasú', p: 'novo',
        examples: [
          { n: "Igara pisasú.", p: "A canoa é nova." },
          { n: "Uka pisasú.", p: "Casa nova." },
          { n: "Aé pisasú.", p: "Ele é novo." }
        ]
      },
      { 
        n: 'piranga', p: 'vermelho',
        examples: [
          { n: "Uka piranga.", p: "A casa é vermelha." },
          { n: "Itá piranga.", p: "Pedra vermelha." },
          { n: "Pirá piranga.", p: "Peixe vermelho." }
        ]
      },
      { 
        n: 'pixuna', p: 'preto',
        examples: [
          { n: "Itá pixuna.", p: "Pedra preta." },
          { n: "Pituna pixuna.", p: "Noite escura (preta)." },
          { n: "Igara pixuna.", p: "Canoa preta." }
        ]
      },
      { 
        n: 'pukú', p: 'comprido / longo',
        examples: [
          { n: "Paranã pukú.", p: "Rio comprido." },
          { n: "Ara pukú.", p: "Dia longo." },
          { n: "Igara pukú.", p: "Canoa comprida." }
        ]
      },
      { 
        n: 'puxiwera', p: 'feio, mau',
        examples: [
          { n: "Aé puxiwera.", p: "Ele é feio." },
          { n: "Mira puxiwera.", p: "Gente má." },
          { n: "Ara puxiwera.", p: "Dia feio." }
        ]
      },
      { 
        n: 'piraswa', p: 'pobre',
        examples: [
          { n: "Ixé piraswa.", p: "Eu sou pobre." },
          { n: "Mira piraswa.", p: "Pessoa pobre." },
          { n: "Pedro piraswa.", p: "Pedro é pobre." }
        ]
      },
      { 
        n: 'katú', p: 'bom',
        examples: [
          { n: "Pedro mira katú.", p: "Pedro é gente boa." },
          { n: "Ixé katú.", p: "Eu sou bom." },
          { n: "Ara katú.", p: "Dia bom." }
        ]
      },
      { 
        n: 'surí', p: 'alegre',
        examples: [
          { n: "Taína surí.", p: "A criança é alegre." },
          { n: "Ixé surí.", p: "Eu sou alegre." },
          { n: "Maria surí uikú.", p: "Maria está alegre." }
        ]
      },
      { 
        n: 'kirimbawa', p: 'forte',
        examples: [
          { n: "Apigawa kirimbawa.", p: "O homem é forte." },
          { n: "Indé kirimbawa.", p: "Você é forte." },
          { n: "Igara kirimbawa.", p: "A canoa é forte (resistente)." }
        ]
      },
    ]
  },
  {
    id: 'adjectives_2',
    title: 'Adjetivos (2ª Classe)',
    icon: '⭐',
    color: 'orange',
    words: [
      { 
        n: 'kweré (se)', p: 'cansado',
        examples: [
          { n: "Se kweré.", p: "Eu estou cansado." },
          { n: "Aé i kweré.", p: "Ele está cansado." },
          { n: "Ne kweré?", p: "Você está cansado?" }
        ]
      },
      { 
        n: 'pusé (se)', p: 'pesado',
        examples: [
          { n: "Igara i pusé.", p: "A canoa é pesada." },
          { n: "Itá i pusé.", p: "A pedra é pesada." },
          { n: "Se pusé.", p: "Eu sou pesado." }
        ]
      },
      { 
        n: 'kiá (se)', p: 'sujo',
        examples: [
          { n: "Kurumĩ i kiá.", p: "O menino está sujo." },
          { n: "Uka i kiá.", p: "A casa está suja." },
          { n: "Ne kiá.", p: "Você está sujo." }
        ]
      },
      { 
        n: 'apara (se)', p: 'torto',
        examples: [
          { n: "Igara i apara.", p: "A canoa é torta." },
          { n: "Itá i apara.", p: "A pedra é torta." },
          { n: "Aé i apara.", p: "Ele é torto." }
        ]
      },
      { 
        n: 'awaeté (se)', p: 'valente / verdadeiro',
        examples: [
          { n: "Apigawa i awaeté.", p: "O homem é valente." },
          { n: "Se awaeté.", p: "Eu sou valente." },
          { n: "Aintá i awaeté.", p: "Eles são valentes." }
        ]
      },
      { 
        n: 'yumasí (se)', p: 'faminto / com fome',
        examples: [
          { n: "Se yumasí.", p: "Estou com fome." },
          { n: "Kurumĩ i yumasí.", p: "O menino está com fome." },
          { n: "Ne yumasí?", p: "Você está com fome?" }
        ]
      },
      { 
        n: 'apuã (se)', p: 'redondo',
        examples: [
          { n: "Yasí i apuã.", p: "A lua é redonda." },
          { n: "Itá i apuã.", p: "A pedra é redonda." },
          { n: "Se akanga i apuã.", p: "Minha cabeça é redonda." }
        ]
      },
      { 
        n: 'mimí (se)', p: 'longe',
        examples: [
          { n: "Uka i mimí.", p: "A casa é longe." },
          { n: "Paranã i mimí.", p: "O rio é longe." },
          { n: "Aintá uikú mimí.", p: "Eles estão longe." }
        ]
      },
    ]
  },
  {
    id: 'pronouns',
    title: 'Pronomes Pessoais',
    icon: '👤',
    color: 'indigo',
    words: [
      { 
        n: 'ixé', p: 'eu',
        examples: [
          { n: "Ixé Maria.", p: "Eu sou Maria." },
          { n: "Ixé aikú iké.", p: "Eu estou aqui." },
          { n: "Ixé puranga.", p: "Eu sou bonito." }
        ]
      },
      { 
        n: 'indé', p: 'você',
        examples: [
          { n: "Indé Pedro.", p: "Você é Pedro." },
          { n: "Indé reikú uka upé.", p: "Você está em casa." },
          { n: "Indé katú.", p: "Você é bom." }
        ]
      },
      { 
        n: 'aé', p: 'ele / ela',
        examples: [
          { n: "Aé Antônio.", p: "Ele é Antônio." },
          { n: "Aé uikú paranã upé.", p: "Ele está no rio." },
          { n: "Aé se anama.", p: "Ela é minha parente." }
        ]
      },
      { 
        n: 'yandé', p: 'nós',
        examples: [
          { n: "Yandé yaikú iké.", p: "Nós estamos aqui." },
          { n: "Yandé puranga.", p: "Nós somos bonitos." },
          { n: "Yandé yasasá.", p: "Nós passamos." }
        ]
      },
      { 
        n: 'penhẽ', p: 'vocês',
        examples: [
          { n: "Penhẽ peikú uka upé.", p: "Vocês estão em casa." },
          { n: "Penhẽ se anama.", p: "Vocês são meus parentes." },
          { n: "Penhẽ pesasá.", p: "Vocês passam." }
        ]
      },
      { 
        n: 'aintá', p: 'eles / elas',
        examples: [
          { n: "Aintá uikú iké.", p: "Eles estão aqui." },
          { n: "Aintá se mimbira.", p: "Eles são meus filhos." },
          { n: "Aintá usasá.", p: "Eles passam." }
        ]
      },
    ]
  },
  {
    id: 'grammar',
    title: 'Interrogativos e Outros',
    icon: '❓',
    color: 'gray',
    words: [
      { 
        n: 'awá', p: 'quem',
        examples: [
          { n: "Awá taá indé?", p: "Quem é você?" },
          { n: "Awá taá uikú iké?", p: "Quem está aqui?" },
          { n: "Awá taá Maria?", p: "Quem é Maria?" }
        ]
      },
      { 
        n: 'mayé', p: 'como',
        examples: [
          { n: "Mayé taá indé resasá?", p: "Como você passa?" },
          { n: "Mayé taá ne rera?", p: "Como é seu nome?" },
          { n: "Mayé taá uikú ara?", p: "Como está o dia?" }
        ]
      },
      { 
        n: 'mamé', p: 'onde',
        examples: [
          { n: "Mamé taá indé reikú?", p: "Onde você está?" },
          { n: "Mamé taá Pedro?", p: "Onde está Pedro?" },
          { n: "Mamé taá uka?", p: "Onde é a casa?" }
        ]
      },
      { 
        n: 'taá', p: 'partícula interrogativa (é que)',
        examples: [
          { n: "Awá taá?", p: "Quem é?" },
          { n: "Mamé taá?", p: "Onde é?" },
          { n: "Mayé taá?", p: "Como é?" }
        ]
      },
      { 
        n: 'reté', p: 'muito',
        examples: [
          { n: "Kwekatú reté.", p: "Muito obrigado." },
          { n: "Aé puranga reté.", p: "Ela é muito bonita." },
          { n: "Se kweré reté.", p: "Estou muito cansado." }
        ]
      },
      { 
        n: 'iké', p: 'aqui',
        examples: [
          { n: "Aikú iké.", p: "Estou aqui." },
          { n: "Pedro uikú iké.", p: "Pedro está aqui." },
          { n: "Iké se uka.", p: "Aqui é minha casa." }
        ]
      },
      { 
        n: 'tẽ', p: 'mesmo',
        examples: [
          { n: "Puranga tẽ.", p: "Bem mesmo." },
          { n: "Aé tẽ.", p: "É ele mesmo." },
          { n: "Iké tẽ.", p: "Aqui mesmo." }
        ]
      },
    ]
  },
];

const Vocabulary: React.FC<SectionProps> = ({ onNavigate, onComplete }) => {
  const [selectedWord, setSelectedWord] = useState<WordItem | null>(null);

  const handleWordClick = (word: WordItem) => {
    setSelectedWord(word);
  };

  const handleNext = () => {
    onComplete();
    onNavigate('verbs');
  };

  return (
    <SectionContainer id="vocabulary">
      {/* Side Drawer for Examples */}
      <div 
        className={`
          fixed inset-y-0 left-0 w-full sm:w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50
          ${selectedWord ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {selectedWord && (
          <div className="h-full flex flex-col p-6 overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-green-800">{selectedWord.n}</h3>
                <p className="text-gray-600 font-medium">{selectedWord.p}</p>
              </div>
              <button 
                onClick={() => setSelectedWord(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition text-gray-500"
              >
                ✕
              </button>
            </div>

            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Exemplos de uso</h4>
              <div className="space-y-4">
                {selectedWord.examples.map((ex, i) => (
                  <div key={i} className="bg-green-50 p-4 rounded-xl border border-green-100 shadow-sm">
                    <p className="font-bold text-green-800 mb-1">{ex.n}</p>
                    <p className="text-sm text-gray-600 italic">{ex.p}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
              Nheengatu - Lição 1
            </div>
          </div>
        )}
      </div>

      {/* Overlay to close drawer on mobile */}
      {selectedWord && (
        <div 
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setSelectedWord(null)}
        />
      )}

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-green-800">📚 Vocabulário Completo</h2>
          <p className="text-gray-600">Clique nas palavras para ver exemplos</p>
        </div>
      </div>

      <div className="space-y-8">
        {vocabularyData.map((category) => (
          <div key={category.id} className={`bg-white rounded-xl shadow-sm border-l-4 border-${category.color}-500 overflow-hidden`}>
            {/* Category Header */}
            <div className={`bg-${category.color}-50 p-4 flex items-center gap-3 border-b border-${category.color}-100`}>
              <span className="text-2xl">{category.icon}</span>
              <h3 className={`font-bold text-lg text-${category.color}-800`}>{category.title}</h3>
            </div>

            {/* Word Grid */}
            <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {category.words.map((word, idx) => {
                const isSelected = selectedWord?.n === word.n;
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleWordClick(word)}
                    className={`
                      relative flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all duration-300 h-28
                      bg-white border-gray-100 hover:border-${category.color}-300 hover:shadow-md hover:bg-${category.color}-50
                      ${isSelected ? 'ring-2 ring-green-500 scale-95' : ''}
                    `}
                  >
                    <span className="text-lg font-bold text-gray-800 mb-1 text-center">
                      {word.n}
                    </span>
                    
                    <div className={`text-sm font-medium text-${category.color}-700 text-center leading-tight`}>
                      {word.p}
                    </div>

                    {/* Hint icon indicating examples available */}
                    <div className="absolute top-2 right-2 text-green-400 opacity-50 text-xs">+</div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-12 pt-6 border-t border-gray-100">
        <button onClick={() => onNavigate('dialogue')} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition">
          ← Voltar
        </button>
        <button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition">
          Próximo: Verbos →
        </button>
      </div>
    </SectionContainer>
  );
};

export default Vocabulary;
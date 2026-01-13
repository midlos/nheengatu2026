import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { SectionId, MenuItem } from './types';
import SectionContainer from './components/SectionContainer';

// --- Lesson 1 Components ---
import Intro from './components/sections/Intro';
import Pronunciation from './components/sections/Pronunciation';
import Phonemes from './components/sections/Phonemes';
import FirstWords from './components/sections/FirstWords';
import Dialogue from './components/sections/Dialogue';
import Vocabulary from './components/sections/Vocabulary';
import Verbs from './components/sections/Verbs';
import Pronouns from './components/sections/Pronouns';
import Adjectives from './components/sections/Adjectives';
import Genitive from './components/sections/Genitive';
import Recap from './components/sections/Recap';
import Exercises from './components/sections/Exercises';
import Quiz from './components/sections/Quiz';

// --- Lesson 2 Components ---
import IntroL2 from './components/sections/lesson2/IntroL2';
import DialogueL2 from './components/sections/lesson2/DialogueL2';
import GrammarPospositions from './components/sections/lesson2/GrammarPospositions';
import GrammarNegInt from './components/sections/lesson2/GrammarNegInt';
import GrammarNouns from './components/sections/lesson2/GrammarNouns';
import VocabularyL2 from './components/sections/lesson2/VocabularyL2';
import ExercisesL2 from './components/sections/lesson2/ExercisesL2';
import QuizL2 from './components/sections/lesson2/QuizL2';

// --- Lesson 3 Components ---
import IntroL3 from './components/sections/lesson3/IntroL3';
import DialogueL3 from './components/sections/lesson3/DialogueL3';
import GrammarPossessives from './components/sections/lesson3/GrammarPossessives';
import GrammarPospositionsPronouns from './components/sections/lesson3/GrammarPospositionsPronouns';
import GrammarPrepositions from './components/sections/lesson3/GrammarPrepositions';
import GrammarExistential from './components/sections/lesson3/GrammarExistential';
import GrammarDemonstratives from './components/sections/lesson3/GrammarDemonstratives';
import GrammarFuture from './components/sections/lesson3/GrammarFuture';
import VocabularyL3 from './components/sections/lesson3/VocabularyL3';
import RecapL3 from './components/sections/lesson3/RecapL3';
import ExercisesL3 from './components/sections/lesson3/ExercisesL3';
import QuizL3 from './components/sections/lesson3/QuizL3';

// Placeholder for generic future sections
const ComingSoon: React.FC<any> = () => (
    <SectionContainer id="coming-soon">
        <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-400">🚧 Em construção</h2>
            <p className="text-gray-500 mt-2">O conteúdo desta seção será adicionado em breve.</p>
        </div>
    </SectionContainer>
);

// --- Menu Configurations ---

const lesson1Items: MenuItem[] = [
  { id: 'intro', label: 'Introdução', icon: '🏠' },
  { id: 'pronunciation', label: 'Acentuação', icon: '🔤' },
  { id: 'phonemes', label: 'Fonemas', icon: '🗣️' },
  { id: 'first_words', label: 'Primeiras Palavras', icon: '🌱' },
  { id: 'dialogue', label: 'Diálogo', icon: '💬' },
  { id: 'vocabulary', label: 'Vocabulário', icon: '📚' },
  { id: 'verbs', label: 'Verbos', icon: '📝' },
  { id: 'pronouns', label: 'Pronomes', icon: '👥' },
  { id: 'adjectives', label: 'Adjetivos', icon: '🎨' },
  { id: 'genitive', label: 'Genitivo', icon: '🔗' },
  { id: 'recap', label: 'Recapitulação', icon: '🔄' },
  { id: 'exercises', label: 'Exercícios', icon: '✏️' },
  { id: 'quiz', label: 'Quiz Final', icon: '🎯' },
];

const lesson2Items: MenuItem[] = [
  { id: 'intro', label: 'Introdução', icon: '🏠' },
  { id: 'dialogue', label: 'Diálogo: No Rio', icon: '💬' },
  { id: 'pospositions', label: 'Posposições', icon: '📍' },
  { id: 'neg_int', label: 'Negativa e Perguntas', icon: '❓' },
  { id: 'nouns', label: 'Plural e Artigos', icon: '🔢' },
  { id: 'vocabulary', label: 'Vocabulário', icon: '📚' },
  { id: 'exercises', label: 'Exercícios', icon: '✏️' },
  { id: 'quiz', label: 'Quiz Final', icon: '🎯' },
];

const lesson3Items: MenuItem[] = [
  { id: 'intro', label: 'Introdução', icon: '🏠' },
  { id: 'dialogue', label: 'Diálogo: Compras', icon: '💬' },
  { id: 'possessives', label: 'Possessivos', icon: '👑' },
  { id: 'pospositions_pronouns', label: 'Pospos. com Pronomes', icon: '📍' },
  { id: 'prepositions', label: 'Mais Posposições', icon: '📍' },
  { id: 'existential', label: 'Verbos de Existência', icon: '🔮' },
  { id: 'demonstratives', label: 'Demonstrativos', icon: '👉' },
  { id: 'future', label: 'O Futuro', icon: '🚀' },
  { id: 'vocabulary', label: 'Vocabulário', icon: '📚' },
  { id: 'recap-l3', label: 'Recapitulação', icon: '🔄' },
  { id: 'exercises', label: 'Exercícios', icon: '✏️' },
  { id: 'quiz', label: 'Quiz Final', icon: '🎯' },
];

const App: React.FC = () => {
  const [currentLesson, setCurrentLesson] = useState<number>(1);
  const [activeSection, setActiveSection] = useState<SectionId>('intro');
  const [completedSections, setCompletedSections] = useState<Set<SectionId>>(new Set());
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  // Component Mapping
  const Lesson1Components: Record<SectionId, React.FC<any>> = {
    intro: Intro,
    pronunciation: Pronunciation,
    phonemes: Phonemes,
    first_words: FirstWords,
    dialogue: Dialogue,
    vocabulary: Vocabulary,
    verbs: Verbs,
    pronouns: Pronouns,
    adjectives: Adjectives,
    genitive: Genitive,
    recap: Recap,
    exercises: Exercises,
    quiz: Quiz,
  };

  const Lesson2Components: Record<SectionId, React.FC<any>> = {
    intro: IntroL2,
    dialogue: DialogueL2,
    pospositions: GrammarPospositions,
    neg_int: GrammarNegInt,
    nouns: GrammarNouns,
    vocabulary: VocabularyL2,
    exercises: ExercisesL2,
    quiz: QuizL2,
  };

  const Lesson3Components: Record<SectionId, React.FC<any>> = {
    intro: IntroL3,
    dialogue: DialogueL3,
    possessives: GrammarPossessives,
    pospositions_pronouns: GrammarPospositionsPronouns,
    prepositions: GrammarPrepositions,
    existential: GrammarExistential,
    demonstratives: GrammarDemonstratives,
    future: GrammarFuture,
    vocabulary: VocabularyL3,
    'recap-l3': RecapL3,
    exercises: ExercisesL3,
    quiz: QuizL3,
  };

  // Determine active data based on Lesson
  let currentMenuItems = lesson1Items;
  let currentComponents = Lesson1Components;

  if (currentLesson === 2) {
    currentMenuItems = lesson2Items;
    currentComponents = Lesson2Components;
  } else if (currentLesson === 3) {
    currentMenuItems = lesson3Items;
    currentComponents = Lesson3Components;
  }
  
  // Fallback to ComingSoon if component doesn't exist for the ID
  const ActiveComponent = currentComponents[activeSection] || ComingSoon;

  const handleLessonChange = (lesson: number) => {
    if (lesson > 3) {
        alert("Lições 4 a 13 estarão disponíveis em breve!");
        return;
    }
    setCurrentLesson(lesson);
    setActiveSection('intro'); // Reset to intro on lesson change
    setCompletedSections(new Set()); // Optional: reset progress for visual clarity or keep a global state
    window.scrollTo(0, 0);
  };

  const markComplete = () => {
    setCompletedSections(prev => new Set(prev).add(activeSection));
  };

  // Scroll to top on section change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header 
        currentLesson={currentLesson}
        onLessonChange={handleLessonChange}
        completedCount={completedSections.size} 
        totalSections={currentMenuItems.length} 
      />

      <div className="flex">
        <Sidebar 
          activeSection={activeSection}
          onNavigate={setActiveSection}
          completedSections={completedSections}
          isOpenMobile={isOpenMobile}
          setIsOpenMobile={setIsOpenMobile}
          menuItems={currentMenuItems}
        />

        <main className="flex-1 w-full lg:ml-64 p-4 md:p-8 pt-6">
            {/* Mobile Menu Button */}
            <button 
                className="lg:hidden mb-4 bg-green-700 text-white p-2 rounded-lg shadow"
                onClick={() => setIsOpenMobile(true)}
            >
                ☰ Menu
            </button>

            <ActiveComponent 
              isActive={true}
              onNavigate={setActiveSection}
              onComplete={markComplete}
            />
        </main>
      </div>
    </div>
  );
};

export default App;
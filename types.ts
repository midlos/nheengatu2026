export type SectionId = string;

export interface SectionProps {
  isActive: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export interface MenuItem {
  id: SectionId;
  label: string;
  icon: string;
}

export interface DialogueLine {
  nheengatu: string;
  portuguese: string;
}

export interface VocabularyItem {
  word: string;
  meaning: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}
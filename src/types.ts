export type Level = "A1" | "A2";

export interface QuizQuestion {
  id: string;
  italianText: string; // The complete correct Italian sentence or term
  promptText: string;  // The sentence with blank (e.g., "Oggi io ___ (parlare) con Maria.") or question
  translationText: string; // German translation of the complete sentence
  options: string[];   // Multiple choice options (usually 4)
  correctAnswer: string;
  explanationInGerman: string; // Helpful Italian-to-German grammar tip/explanation
  category: string; // Topic key
  level: Level;
  type: "fill-blank" | "translation" | "article-match" | "word-order" | "vocabulary";
}

export interface TopicInfo {
  id: string;
  titleGerman: string;
  titleItalian: string;
  descriptionGerman: string;
  iconName: string;
}

export interface UserStats {
  score: number;
  streak: number;
  maxStreak: number;
  completedCount: number;
  correctAnswersCount: number;
}

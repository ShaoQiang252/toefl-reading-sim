// ============================================================
// TOEFL 2026 Reading Simulator — Core Data Types
// ============================================================

// --- Question Types ---

export interface WordBlank {
  /** Index of the word in the passage (0-based) */
  wordIndex: number;
  /** The visible prefix of the word (e.g. "mi" for "might") */
  visiblePrefix: string;
  /** The answer the student must type (e.g. "ght" for "might") */
  answer: string;
  /** Full correct word for display in review */
  fullWord: string;
}

export interface CompleteTheWordsTask {
  type: "complete-the-words";
  id: string;
  /** The full original passage (for reference) */
  originalPassage: string;
  /** Words array: each word is either a plain string or null (indicating a blank) */
  words: string[];
  blanks: WordBlank[];
}

export interface MultipleChoiceOption {
  label: string; // "A" | "B" | "C" | "D"
  text: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  stem: string;
  options: MultipleChoiceOption[];
  correctAnswer: string; // "A" | "B" | "C" | "D"
  explanation?: string;
}

export type DailyLifeFormat =
  | "email"
  | "poster"
  | "menu"
  | "notice"
  | "text-message"
  | "social-media"
  | "receipt"
  | "flyer";

export interface DailyLifeTask {
  type: "daily-life";
  id: string;
  subtype: "short" | "long";
  textFormat: DailyLifeFormat;
  /** Metadata for rendering (e.g. From/To for email) */
  metadata?: Record<string, string>;
  content: string;
  questions: MultipleChoiceQuestion[];
}

export type AcademicQuestionSubtype =
  | "factual"
  | "negative-factual"
  | "vocabulary"
  | "rhetorical-purpose"
  | "inference"
  | "paragraph-relationships"
  | "important-idea";

export interface AcademicQuestion extends MultipleChoiceQuestion {
  subtype: AcademicQuestionSubtype;
  highlightParagraph?: number;
}

export interface AcademicReadingTask {
  type: "academic";
  id: string;
  title: string;
  passage: string; // Full passage text, paragraphs separated by \n\n
  questions: AcademicQuestion[];
}

export type TaskGroup =
  | CompleteTheWordsTask
  | DailyLifeTask
  | AcademicReadingTask;

// --- Module & Exam Structure ---

export interface Module {
  id: string;
  type: "routing" | "hard" | "easy";
  label: string; // Display label (e.g. "Module 1 of 2")
  timeLimit: number; // seconds
  taskGroups: TaskGroup[];
}

export interface Exam {
  id: string;
  title: string;
  routingModule: Module;
  hardModule: Module;
  easyModule: Module;
  routingThreshold: number; // e.g. 0.6
}

// --- Exam State ---

/** One answer entry per question */
export interface UserAnswer {
  questionId: string;
  taskId: string;
  answer: string; // For MC: "A"/"B"/"C"/"D"; For CTW: the typed letters
  flagged: boolean;
}

/** Flattened question reference for navigation */
export interface FlatQuestion {
  globalIndex: number;
  taskId: string;
  taskType: TaskGroup["type"];
  /** For MC: the question id. For CTW blanks: `${taskId}-blank-${blankIndex}` */
  questionId: string;
  /** For CTW: the blank index within the task */
  blankIndex?: number;
}

export type ExamPhase =
  | "landing"
  | "directions"
  | "module"
  | "review"
  | "transition"
  | "result";

export type ModuleStage = 1 | 2;

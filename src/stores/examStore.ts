import { useReducer, useCallback, createContext, useContext, type ReactNode, createElement } from "react";
import type {
  Exam,
  Module,
  ExamPhase,
  ModuleStage,
  UserAnswer,
  FlatQuestion,
  TaskGroup,
} from "@/lib/types";

// ---- Flatten questions for navigation ----
export function flattenModule(mod: Module): FlatQuestion[] {
  const result: FlatQuestion[] = [];
  let globalIndex = 0;

  for (const task of mod.taskGroups) {
    if (task.type === "complete-the-words") {
      // Each CTW task is rendered as a single page, but counts as 10 questions for scoring
      result.push({
        globalIndex,
        taskId: task.id,
        taskType: task.type,
        questionId: task.id, // single page
      });
      globalIndex++;
    } else if (task.type === "daily-life") {
      for (const q of task.questions) {
        result.push({
          globalIndex,
          taskId: task.id,
          taskType: task.type,
          questionId: q.id,
        });
        globalIndex++;
      }
    } else if (task.type === "academic") {
      for (const q of task.questions) {
        result.push({
          globalIndex,
          taskId: task.id,
          taskType: task.type,
          questionId: q.id,
        });
        globalIndex++;
      }
    }
  }
  return result;
}

// ---- Count total scoreable questions ----
export function countQuestions(mod: Module): number {
  let count = 0;
  for (const task of mod.taskGroups) {
    if (task.type === "complete-the-words") count += task.blanks.length;
    else if (task.type === "daily-life") count += task.questions.length;
    else if (task.type === "academic") count += task.questions.length;
  }
  return count;
}

// ---- State ----
export interface ExamState {
  exam: Exam | null;
  phase: ExamPhase;
  currentStage: ModuleStage;
  currentModule: Module | null;
  flatQuestions: FlatQuestion[];
  currentQuestionIndex: number;
  answers: Record<string, UserAnswer>; // keyed by questionId
  ctwAnswers: Record<string, Record<number, string>>; // taskId -> blankIndex -> typed text
  flagged: Set<string>; // questionIds
  timeRemaining: number; // seconds for current module
  routingScore: number | null; // percentage 0-1
  selectedModuleType: "hard" | "easy" | null;
  showExplanations: boolean;
}

const initialState: ExamState = {
  exam: null,
  phase: "landing",
  currentStage: 1,
  currentModule: null,
  flatQuestions: [],
  currentQuestionIndex: 0,
  answers: {},
  ctwAnswers: {},
  flagged: new Set(),
  timeRemaining: 0,
  routingScore: null,
  selectedModuleType: null,
  showExplanations: false,
};

// ---- Actions ----
type Action =
  | { type: "LOAD_EXAM"; exam: Exam }
  | { type: "SET_PHASE"; phase: ExamPhase }
  | { type: "START_MODULE"; module: Module; stage: ModuleStage }
  | { type: "GO_TO_QUESTION"; index: number }
  | { type: "NEXT_QUESTION" }
  | { type: "PREV_QUESTION" }
  | { type: "SET_MC_ANSWER"; questionId: string; taskId: string; answer: string }
  | { type: "SET_CTW_ANSWER"; taskId: string; blankIndex: number; value: string }
  | { type: "TOGGLE_FLAG"; questionId: string }
  | { type: "TICK_TIMER" }
  | { type: "TIME_UP" }
  | { type: "SUBMIT_MODULE" }
  | { type: "SHOW_RESULTS" };

function reducer(state: ExamState, action: Action): ExamState {
  switch (action.type) {
    case "LOAD_EXAM":
      return { ...state, exam: action.exam, phase: "landing" };

    case "SET_PHASE":
      return { ...state, phase: action.phase };

    case "START_MODULE": {
      const flat = flattenModule(action.module);
      return {
        ...state,
        phase: "module",
        currentStage: action.stage,
        currentModule: action.module,
        flatQuestions: flat,
        currentQuestionIndex: 0,
        timeRemaining: action.module.timeLimit,
      };
    }

    case "GO_TO_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.max(
          0,
          Math.min(action.index, state.flatQuestions.length - 1)
        ),
        phase: "module",
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.min(
          state.currentQuestionIndex + 1,
          state.flatQuestions.length - 1
        ),
      };

    case "PREV_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
      };

    case "SET_MC_ANSWER":
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.questionId]: {
            questionId: action.questionId,
            taskId: action.taskId,
            answer: action.answer,
            flagged: state.flagged.has(action.questionId),
          },
        },
      };

    case "SET_CTW_ANSWER": {
      const taskAnswers = state.ctwAnswers[action.taskId] || {};
      return {
        ...state,
        ctwAnswers: {
          ...state.ctwAnswers,
          [action.taskId]: {
            ...taskAnswers,
            [action.blankIndex]: action.value,
          },
        },
      };
    }

    case "TOGGLE_FLAG": {
      const newFlagged = new Set(state.flagged);
      if (newFlagged.has(action.questionId)) {
        newFlagged.delete(action.questionId);
      } else {
        newFlagged.add(action.questionId);
      }
      return { ...state, flagged: newFlagged };
    }

    case "TICK_TIMER":
      return {
        ...state,
        timeRemaining: Math.max(state.timeRemaining - 1, 0),
      };

    case "TIME_UP":
    case "SUBMIT_MODULE": {
      if (!state.exam || !state.currentModule) return state;

      if (state.currentStage === 1) {
        // Calculate routing score
        const score = calculateModuleScore(state);
        const threshold = state.exam.routingThreshold;
        const moduleType = score >= threshold ? "hard" : "easy";
        return {
          ...state,
          phase: "transition",
          routingScore: score,
          selectedModuleType: moduleType,
        };
      } else {
        // Stage 2 done
        return { ...state, phase: "result", showExplanations: true };
      }
    }

    case "SHOW_RESULTS":
      return { ...state, phase: "result", showExplanations: true };

    default:
      return state;
  }
}

// ---- Score calculation ----
function calculateModuleScore(state: ExamState): number {
  if (!state.currentModule) return 0;

  let correct = 0;
  let total = 0;

  for (const task of state.currentModule.taskGroups) {
    if (task.type === "complete-the-words") {
      const taskAns = state.ctwAnswers[task.id] || {};
      for (let i = 0; i < task.blanks.length; i++) {
        total++;
        const typed = (taskAns[i] || "").trim().toLowerCase();
        const expected = task.blanks[i].answer.toLowerCase().replace(/[.,;:!?]/g, "");
        if (typed === expected || typed === expected.replace(/[.,;:!?]/g, "")) correct++;
      }
    } else if (task.type === "daily-life" || task.type === "academic") {
      for (const q of task.questions) {
        total++;
        const userAns = state.answers[q.id];
        if (userAns && userAns.answer === q.correctAnswer) correct++;
      }
    }
  }

  return total > 0 ? correct / total : 0;
}

// ---- Context ----
interface ExamContextType {
  state: ExamState;
  dispatch: React.Dispatch<Action>;
  getTask: (taskId: string) => TaskGroup | undefined;
  isQuestionAnswered: (questionId: string) => boolean;
  getModuleScore: () => number;
}

const ExamContext = createContext<ExamContextType | null>(null);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getTask = useCallback(
    (taskId: string): TaskGroup | undefined => {
      if (!state.currentModule) return undefined;
      return state.currentModule.taskGroups.find((t) => t.id === taskId);
    },
    [state.currentModule]
  );

  const isQuestionAnswered = useCallback(
    (questionId: string): boolean => {
      // Check MC answers
      if (state.answers[questionId]) return true;
      // Check if it's a CTW task (questionId === taskId)
      const ctwAns = state.ctwAnswers[questionId];
      if (ctwAns) {
        return Object.values(ctwAns).some((v) => v.trim().length > 0);
      }
      return false;
    },
    [state.answers, state.ctwAnswers]
  );

  const getModuleScore = useCallback(() => {
    return calculateModuleScore(state);
  }, [state]);

  return createElement(
    ExamContext.Provider,
    { value: { state, dispatch, getTask, isQuestionAnswered, getModuleScore } },
    children
  );
}

export function useExam(): ExamContextType {
  const ctx = useContext(ExamContext);
  if (!ctx) throw new Error("useExam must be used within ExamProvider");
  return ctx;
}

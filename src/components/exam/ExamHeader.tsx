import { useExam } from "@/stores/examStore";
import { useEffect, useRef } from "react";
import { Flag, Clock } from "lucide-react";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

/**
 * Top bar — warm neutral strip with module info, timer, and question progress.
 * Uses subtle bottom border instead of heavy background color.
 */
export default function ExamHeader() {
  const { state, dispatch } = useExam();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isLowTime = state.timeRemaining <= 120;

  useEffect(() => {
    if (state.phase !== "module") return;
    timerRef.current = setInterval(() => {
      dispatch({ type: "TICK_TIMER" });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.phase, dispatch]);

  useEffect(() => {
    if (state.timeRemaining <= 0 && state.phase === "module") {
      dispatch({ type: "TIME_UP" });
    }
  }, [state.timeRemaining, state.phase, dispatch]);

  if (state.phase !== "module" && state.phase !== "review") return null;

  const currentQ = state.flatQuestions[state.currentQuestionIndex];
  const moduleLabel = state.currentModule?.label || "Module";
  const totalPages = state.flatQuestions.length;
  const currentPage = state.currentQuestionIndex + 1;

  return (
    <header
      className="bg-white/80 backdrop-blur-sm border-b border-[#E8E5E0] px-6 py-3 flex items-center justify-between select-none sticky top-0 z-30"
      role="banner"
      aria-label="Exam progress bar"
    >
      {/* Left: Section label */}
      <div className="flex items-center gap-3">
        <span className="text-[13px] font-semibold tracking-wide uppercase text-[#1A1A1A]">
          Reading
        </span>
        <span className="w-px h-4 bg-[#D4CFC9]" aria-hidden="true" />
        <span className="text-[13px] text-[#8A8580]">
          {moduleLabel}
        </span>
      </div>

      {/* Center: Timer */}
      <div className="flex items-center gap-2" role="timer" aria-live="polite">
        <Clock size={15} className="text-[#8A8580]" strokeWidth={1.5} />
        <span
          className={`text-xl font-mono font-semibold tracking-wider transition-colors duration-200 ${
            isLowTime ? "text-[#C96442] animate-gentle-pulse" : "text-[#1A1A1A]"
          }`}
        >
          {formatTime(state.timeRemaining)}
        </span>
      </div>

      {/* Right: Question counter + flag */}
      <div className="flex items-center gap-3">
        <span className="text-[13px] text-[#8A8580]">
          <span className="text-[#1A1A1A] font-semibold">{currentPage}</span>
          {" / "}
          <span>{totalPages}</span>
        </span>
        {currentQ && state.phase === "module" && (
          <button
            onClick={() =>
              dispatch({ type: "TOGGLE_FLAG", questionId: currentQ.questionId })
            }
            className={`p-1.5 rounded-md transition-all duration-200 ${
              state.flagged.has(currentQ.questionId)
                ? "bg-[#C96442]/10 text-[#C96442]"
                : "text-[#B5B0AA] hover:text-[#8A8580]"
            }`}
            title="Flag for review"
            aria-label={
              state.flagged.has(currentQ.questionId)
                ? "Remove flag from this question"
                : "Flag this question for review"
            }
          >
            <Flag size={15} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </header>
  );
}

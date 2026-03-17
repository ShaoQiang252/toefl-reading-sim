import { useExam } from "@/stores/examStore";
import { ChevronLeft, ChevronRight, List, ArrowUpRight } from "lucide-react";

/**
 * Bottom navigation bar — Back / Next / Review / End Module.
 * Sticky footer with a single top border.
 * Touch targets ≥ 44px for mobile.
 */
export default function QuestionNav() {
  const { state, dispatch } = useExam();

  if (state.phase !== "module") return null;

  const isFirst = state.currentQuestionIndex === 0;
  const isLast = state.currentQuestionIndex === state.flatQuestions.length - 1;

  return (
    <footer
      className="bg-white/80 backdrop-blur-sm border-t border-[#E8E5E0] px-6 py-3 flex items-center justify-between sticky bottom-0 z-30"
      role="navigation"
      aria-label="Question navigation"
    >
      {/* Back */}
      <button
        onClick={() => dispatch({ type: "PREV_QUESTION" })}
        disabled={isFirst}
        className="flex items-center gap-1 px-4 py-2.5 text-[13px] font-medium text-[#5A5550] rounded-lg
                   border border-[#E8E5E0] hover:border-[#D4CFC9] hover:bg-[#F5F3F0]
                   disabled:opacity-25 disabled:cursor-not-allowed
                   transition-all duration-200 min-h-[44px]"
      >
        <ChevronLeft size={15} strokeWidth={1.5} />
        Back
      </button>

      {/* Center actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => dispatch({ type: "SET_PHASE", phase: "review" })}
          className="flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#5A5550] rounded-lg
                     border border-[#E8E5E0] hover:border-[#D4CFC9] hover:bg-[#F5F3F0]
                     transition-all duration-200 min-h-[44px]"
        >
          <List size={15} strokeWidth={1.5} />
          Review
        </button>

        <button
          onClick={() => {
            if (
              window.confirm(
                "Are you sure you want to end this module? You will not be able to return to these questions."
              )
            ) {
              dispatch({ type: "SUBMIT_MODULE" });
            }
          }}
          className="flex items-center gap-1.5 px-5 py-2.5 text-[13px] font-medium text-white
                     bg-[#1A1A1A] rounded-lg hover:bg-[#333] transition-all duration-200 min-h-[44px]"
        >
          End Module
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </button>
      </div>

      {/* Next */}
      <button
        onClick={() => dispatch({ type: "NEXT_QUESTION" })}
        disabled={isLast}
        className="flex items-center gap-1 px-4 py-2.5 text-[13px] font-medium text-[#5A5550] rounded-lg
                   border border-[#E8E5E0] hover:border-[#D4CFC9] hover:bg-[#F5F3F0]
                   disabled:opacity-25 disabled:cursor-not-allowed
                   transition-all duration-200 min-h-[44px]"
      >
        Next
        <ChevronRight size={15} strokeWidth={1.5} />
      </button>
    </footer>
  );
}

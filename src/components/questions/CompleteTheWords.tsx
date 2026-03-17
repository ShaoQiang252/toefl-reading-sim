import { useRef, useCallback } from "react";
import { useExam } from "@/stores/examStore";
import type { CompleteTheWordsTask } from "@/lib/types";

interface Props {
  task: CompleteTheWordsTask;
}

/**
 * Complete-the-Words question.
 *
 * Design decisions:
 * - Passage rendered as flowing text with inline input fields
 * - Inputs use a warm bottom-border style; focus → accent color
 * - Bottom grid shows fill status (warm green dot when filled)
 * - Tab-navigation between blanks
 */
export default function CompleteTheWords({ task }: Props) {
  const { state, dispatch } = useExam();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const taskAnswers = state.ctwAnswers[task.id] || {};

  const blankByWordIndex = new Map(
    task.blanks.map((b, i) => [b.wordIndex, { blank: b, index: i }])
  );

  const handleChange = useCallback(
    (blankIndex: number, value: string) => {
      dispatch({ type: "SET_CTW_ANSWER", taskId: task.id, blankIndex, value });
    },
    [dispatch, task.id]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>, blankIndex: number) => {
      if (e.key === "Tab" || e.key === "Enter") {
        e.preventDefault();
        const next = e.shiftKey ? blankIndex - 1 : blankIndex + 1;
        if (next >= 0 && next < task.blanks.length) {
          inputRefs.current[next]?.focus();
        }
      }
    },
    [task.blanks.length]
  );

  return (
    <div className="max-w-[720px] mx-auto py-8 px-5 animate-fadeInUp">
      {/* Section label */}
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.08em] uppercase text-[#C96442]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C96442]" />
          Complete the Words
        </span>
        <p className="text-[13px] text-[#8A8580] mt-1">
          Read the passage and type the missing letters. Press Tab to move between blanks.
        </p>
      </div>

      {/* Passage card */}
      <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] p-6 mb-6">
        <div className="leading-[2] text-[15px] text-[#2A2520]">
          {task.words.map((word, wordIdx) => {
            const blankInfo = blankByWordIndex.get(wordIdx);

            if (!blankInfo) {
              return <span key={wordIdx}>{word} </span>;
            }

            const { blank, index: blankIdx } = blankInfo;
            const typed = taskAnswers[blankIdx] || "";
            const expectedLen = blank.answer.replace(/[.,;:!?]/g, "").length;

            return (
              <span key={wordIdx} className="inline-flex items-baseline mr-1">
                <span className="text-[#1A1A1A] font-medium">{blank.visiblePrefix}</span>
                <span className="relative inline-block">
                  <input
                    ref={(el) => { inputRefs.current[blankIdx] = el; }}
                    type="text"
                    value={typed}
                    onChange={(e) => handleChange(blankIdx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, blankIdx)}
                    className="bg-transparent border-b-[1.5px] border-[#D4CFC9] text-[#C96442] font-medium
                               outline-none px-0.5 text-[15px]
                               focus:border-[#C96442] transition-colors duration-200"
                    style={{ width: `${Math.max(expectedLen, 3) * 0.65}em` }}
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                    aria-label={`Blank ${blankIdx + 1}: starts with "${blank.visiblePrefix}"`}
                  />
                  {/* Tiny index indicator */}
                  <span className="absolute -bottom-[14px] left-0 text-[9px] text-[#C4BFB9] font-mono">
                    {blankIdx + 1}
                  </span>
                </span>
                {word.match(/[.,;:!?]+$/) && (
                  <span className="text-[#8A8580]">{word.match(/[.,;:!?]+$/)?.[0]}</span>
                )}
                {" "}
              </span>
            );
          })}
        </div>
      </div>

      {/* Blank status grid */}
      <div className="grid grid-cols-5 gap-2">
        {task.blanks.map((blank, idx) => {
          const typed = taskAnswers[idx] || "";
          const filled = typed.trim().length > 0;
          return (
            <button
              key={idx}
              onClick={() => inputRefs.current[idx]?.focus()}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] border transition-all duration-200 ${
                filled
                  ? "border-[#7A8B6F]/30 bg-[#7A8B6F]/5 text-[#5A6B4F]"
                  : "border-[#E8E5E0] bg-white text-[#8A8580] hover:border-[#D4CFC9]"
              }`}
              aria-label={`Go to blank ${idx + 1}`}
            >
              <span className="text-[#B5B0AA] font-mono">{idx + 1}.</span>
              <span className="text-[#5A5550]">{blank.visiblePrefix}</span>
              <span className={filled ? "text-[#C96442]" : "text-[#D4CFC9]"}>
                {filled ? typed : "···"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

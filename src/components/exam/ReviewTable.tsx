import { useExam } from "@/stores/examStore";
import { Flag, Check, Minus, ArrowLeft } from "lucide-react";

/**
 * Review screen — table of all questions in the current module
 * with answered/unanswered/flagged status.
 */
export default function ReviewTable() {
  const { state, dispatch, isQuestionAnswered } = useExam();

  return (
    <div className="max-w-[560px] mx-auto py-8 px-5 animate-fadeInUp">
      <h2 className="text-[18px] font-semibold text-[#1A1A1A] mb-1">Review Questions</h2>
      <p className="text-[13px] text-[#8A8580] mb-5">
        Click any row to return to that question.
      </p>

      <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-[#F0EDE9] text-[#B5B0AA]">
              <th className="py-2.5 px-4 text-left font-medium">#</th>
              <th className="py-2.5 px-4 text-left font-medium">Type</th>
              <th className="py-2.5 px-4 text-center font-medium">Status</th>
              <th className="py-2.5 px-4 text-center font-medium w-16">Flag</th>
            </tr>
          </thead>
          <tbody>
            {state.flatQuestions.map((fq, i) => {
              const answered = isQuestionAnswered(fq.questionId);
              const flagged = state.flagged.has(fq.questionId);

              const typeLabel =
                fq.taskType === "complete-the-words"
                  ? "Complete the Words"
                  : fq.taskType === "daily-life"
                  ? "Daily Life"
                  : "Academic";

              const typeColor =
                fq.taskType === "complete-the-words"
                  ? "#C96442"
                  : fq.taskType === "daily-life"
                  ? "#7A8B6F"
                  : "#6B7FA3";

              return (
                <tr
                  key={fq.questionId}
                  onClick={() => dispatch({ type: "GO_TO_QUESTION", index: i })}
                  className="border-b border-[#F5F3F0] last:border-0 hover:bg-[#FAF9F7] cursor-pointer transition-colors duration-150"
                >
                  <td className="py-2.5 px-4 text-[#8A8580] font-mono">{i + 1}</td>
                  <td className="py-2.5 px-4">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: typeColor }} />
                      <span className="text-[#4A4540]">{typeLabel}</span>
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    {answered ? (
                      <span className="inline-flex items-center gap-1 text-[#7A8B6F] text-[12px]">
                        <Check size={13} strokeWidth={1.5} /> Answered
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#C4BFB9] text-[12px]">
                        <Minus size={13} strokeWidth={1.5} /> Unanswered
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    {flagged && <Flag size={13} strokeWidth={1.5} className="text-[#C96442] inline" />}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => dispatch({ type: "SET_PHASE", phase: "module" })}
          className="flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#5A5550]
                     rounded-lg border border-[#E8E5E0] hover:border-[#D4CFC9] hover:bg-[#F5F3F0]
                     transition-all duration-200 min-h-[44px]"
        >
          <ArrowLeft size={15} strokeWidth={1.5} />
          Return to Questions
        </button>

        <button
          onClick={() => {
            if (window.confirm("Are you sure you want to end this module?")) {
              dispatch({ type: "SUBMIT_MODULE" });
            }
          }}
          className="px-5 py-2.5 text-[13px] font-medium text-white bg-[#1A1A1A] rounded-lg hover:bg-[#333]
                     transition-all duration-200 min-h-[44px]"
        >
          End Module
        </button>
      </div>
    </div>
  );
}

import { useExam } from "@/stores/examStore";
import { ArrowRight } from "lucide-react";

/**
 * Section directions — clean card with numbered instructions.
 * Mirrors the real TOEFL directions page layout.
 */
export default function DirectionsPage() {
  const { state, dispatch } = useExam();

  const handleContinue = () => {
    if (!state.exam) return;
    dispatch({ type: "START_MODULE", module: state.exam.routingModule, stage: 1 });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-[580px] w-full animate-fadeInUp">
        <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] overflow-hidden">

          {/* Header */}
          <div className="px-6 py-4 border-b border-[#F0EDE9]">
            <h2 className="text-[16px] font-semibold text-[#1A1A1A]">
              Reading Section Directions
            </h2>
          </div>

          {/* Body */}
          <div className="px-6 py-5 space-y-4 text-[14px] text-[#4A4540] leading-relaxed">
            <p>
              This section measures your ability to understand academic passages,
              everyday texts, and complete words based on context.
            </p>

            <p>
              The Reading section has <strong className="text-[#1A1A1A] font-semibold">2 modules</strong>.
              Each module is separately timed. You can move forward and back within
              a module to review and change your answers. Once you move to the next
              module, you <strong className="text-[#1A1A1A] font-semibold">cannot</strong> go back.
            </p>

            {/* Question type list */}
            <div className="bg-[#FAF9F7] rounded-lg p-4">
              <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#B5B0AA] mb-3">
                Three question types
              </p>
              <ol className="space-y-2.5">
                {[
                  { color: "#C96442", title: "Complete the Words", desc: "Fill in the missing letters of incomplete words within a passage." },
                  { color: "#7A8B6F", title: "Read in Daily Life", desc: "Read short everyday texts (emails, notices, posts) and answer multiple-choice questions." },
                  { color: "#6B7FA3", title: "Academic Reading", desc: "Read short academic passages and answer comprehension questions." },
                ].map(({ color, title, desc }, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold text-white mt-0.5"
                      style={{ backgroundColor: color }}
                    >
                      {i + 1}
                    </span>
                    <span>
                      <strong className="text-[#1A1A1A] font-medium">{title}</strong>
                      {" — "}{desc}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p>
              A clock at the top of the screen shows how much time is remaining
              in the current module.
            </p>

            <p className="text-[12px] text-[#B5B0AA]">
              Note: Your performance on Module 1 determines the difficulty of Module 2,
              just like the real TOEFL iBT.
            </p>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#F0EDE9] flex justify-end">
            <button
              onClick={handleContinue}
              className="flex items-center gap-2 px-6 py-2.5 text-[13px] font-medium text-white
                         bg-[#1A1A1A] rounded-lg hover:bg-[#333] transition-all duration-200 min-h-[44px]"
            >
              Continue
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

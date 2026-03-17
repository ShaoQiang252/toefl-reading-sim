import { useExam } from "@/stores/examStore";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Module transition — simple breathing animation while
 * "preparing" Module 2. Auto-reveals the continue button
 * after 2 seconds to simulate processing.
 */
export default function TransitionPage() {
  const { state, dispatch } = useExam();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const handleContinue = () => {
    if (!state.exam) return;
    const nextModule =
      state.selectedModuleType === "hard" ? state.exam.hardModule : state.exam.easyModule;
    dispatch({ type: "START_MODULE", module: nextModule, stage: 2 });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-[400px] w-full text-center animate-fadeInUp">
        <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] p-8">
          {/* Subtle spinner */}
          <div className="mb-6">
            <div className="w-12 h-12 rounded-full border-2 border-[#E8E5E0] border-t-[#C96442] mx-auto animate-spin" style={{ animationDuration: "1.5s" }} />
          </div>

          <h2 className="text-[17px] font-semibold text-[#1A1A1A] mb-1.5">
            Module 1 Complete
          </h2>
          <p className="text-[13px] text-[#8A8580]">
            Your responses have been recorded.
          </p>

          {ready && (
            <div className="mt-6 space-y-3 animate-fadeInUp">
              <p className="text-[12px] text-[#B5B0AA] bg-[#FAF9F7] rounded-lg px-4 py-3">
                Module 2 is timed separately. You will have{" "}
                <strong className="text-[#4A4540] font-medium">10 minutes</strong>.
                You cannot return to Module 1.
              </p>
              <button
                onClick={handleContinue}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium
                           text-white bg-[#1A1A1A] rounded-xl hover:bg-[#333] transition-all duration-200 min-h-[48px]"
              >
                Begin Module 2
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

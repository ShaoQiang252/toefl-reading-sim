import { useExam } from "@/stores/examStore";
import sampleExam from "@/data/sampleExam";
import { ArrowRight } from "lucide-react";

/**
 * Landing / entry page.
 * Centered card on warm background with test metadata
 * and a clear primary CTA.
 */
export default function LandingPage() {
  const { dispatch } = useExam();

  const handleStart = () => {
    dispatch({ type: "LOAD_EXAM", exam: sampleExam });
    dispatch({ type: "SET_PHASE", phase: "directions" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-[460px] w-full animate-fadeInUp">

        {/* Title block */}
        <div className="mb-8">
          <p className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#B5B0AA] mb-2">
            Practice Test
          </p>
          <h1 className="text-[28px] font-semibold text-[#1A1A1A] leading-tight mb-1">
            TOEFL iBT® Reading
          </h1>
          <p className="text-[14px] text-[#8A8580]">
            2026 Format · Adaptive Two-Module System
          </p>
        </div>

        {/* Test info card */}
        <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] p-5 mb-5">
          <dl className="divide-y divide-[#F0EDE9]">
            {[
              ["Total Questions", "35–48"],
              ["Total Time", "≈ 22 minutes"],
              ["Module 1 (Routing)", "12 min"],
              ["Module 2 (Adaptive)", "10 min"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between py-2.5 first:pt-0 last:pb-0">
                <dt className="text-[13px] text-[#8A8580]">{label}</dt>
                <dd className="text-[13px] font-medium text-[#1A1A1A]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Question types card */}
        <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] p-5 mb-8">
          <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#B5B0AA] mb-3">
            Question Types
          </p>
          <div className="space-y-3 stagger-children">
            {[
              { num: "1", color: "#C96442", title: "Complete the Words", desc: "Fill in missing letters in academic passages" },
              { num: "2", color: "#7A8B6F", title: "Read in Daily Life", desc: "Emails, notices, social media posts" },
              { num: "3", color: "#6B7FA3", title: "Academic Reading", desc: "Short academic passages with comprehension questions" },
            ].map(({ num, color, title, desc }) => (
              <div key={num} className="flex items-start gap-3">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold text-white"
                  style={{ backgroundColor: color }}
                >
                  {num}
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#1A1A1A]">{title}</p>
                  <p className="text-[12px] text-[#8A8580] leading-snug">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA button — primary dark fill */}
        <button
          onClick={handleStart}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-medium
                     text-white bg-[#1A1A1A] rounded-xl hover:bg-[#333] transition-all duration-200 min-h-[48px]"
        >
          Begin Practice Test
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

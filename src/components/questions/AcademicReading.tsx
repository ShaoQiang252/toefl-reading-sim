import { useExam } from "@/stores/examStore";
import type { AcademicReadingTask, AcademicQuestion } from "@/lib/types";
import { BookOpen } from "lucide-react";

interface Props {
  task: AcademicReadingTask;
  currentQuestionId: string;
}

const subtypeLabels: Record<string, string> = {
  factual: "Factual",
  "negative-factual": "Negative Factual",
  vocabulary: "Vocabulary",
  "rhetorical-purpose": "Rhetorical Purpose",
  inference: "Inference",
  "paragraph-relationships": "Paragraph Relationships",
  "important-idea": "Important Idea",
};

/* ── MC option — warm accent selection ── */
function MCOption({
  option,
  selected,
  onClick,
}: {
  option: { label: string; text: string };
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left flex items-start gap-3 px-4 py-3.5 rounded-xl border transition-all duration-200 ${
        selected
          ? "border-[#C96442]/40 bg-[#C96442]/5"
          : "border-[#E8E5E0] bg-white hover:border-[#D4CFC9] hover:bg-[#FDFCFB]"
      }`}
      role="radio"
      aria-checked={selected}
    >
      <span
        className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold border transition-all duration-200 ${
          selected
            ? "border-[#C96442] bg-[#C96442] text-white"
            : "border-[#D4CFC9] text-[#8A8580]"
        }`}
      >
        {option.label}
      </span>
      <span className={`pt-0.5 text-[14px] leading-relaxed ${selected ? "text-[#1A1A1A]" : "text-[#4A4540]"}`}>
        {option.text}
      </span>
    </button>
  );
}

/**
 * Academic Reading — left/right split.
 * Left: scrollable passage with paragraph numbers and a soft
 *       highlight on the referenced paragraph.
 * Right: question stem, subtype badge, and MC options.
 */
export default function AcademicReading({ task, currentQuestionId }: Props) {
  const { state, dispatch } = useExam();

  const question = task.questions.find((q) => q.id === currentQuestionId) as AcademicQuestion | undefined;
  if (!question) return null;

  const selectedAnswer = state.answers[question.id]?.answer || "";
  const paragraphs = task.passage.split("\n\n");

  return (
    <div className="flex flex-col lg:flex-row max-w-[1000px] mx-auto h-full animate-fadeInUp">
      {/* Left: Passage */}
      <div className="lg:w-1/2 flex flex-col lg:border-r border-[#F0EDE9]">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-[#F0EDE9]">
          <BookOpen size={15} strokeWidth={1.5} className="text-[#6B7FA3]" />
          <span className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#6B7FA3]">
            {task.title}
          </span>
        </div>
        <div className="flex-1 overflow-auto px-5 py-5">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={`text-[14px] leading-[1.75] mb-5 rounded-lg px-3 py-2 transition-colors duration-200 ${
                question.highlightParagraph === idx
                  ? "bg-[#C96442]/5 border-l-2 border-[#C96442]/30"
                  : "text-[#2A2520]"
              }`}
            >
              <span className="text-[11px] text-[#C4BFB9] font-mono mr-2">¶{idx + 1}</span>
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Right: Question */}
      <div className="lg:w-1/2 flex flex-col px-5 py-5 overflow-auto" role="radiogroup" aria-label={question.stem}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[11px] text-[#B5B0AA]">
            Question {task.questions.indexOf(question) + 1} of {task.questions.length}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#6B7FA3]/10 text-[#6B7FA3] font-medium">
            {subtypeLabels[question.subtype] || question.subtype}
          </span>
        </div>

        <p className="text-[15px] text-[#1A1A1A] font-medium mb-5 mt-2 leading-relaxed">
          {question.stem}
        </p>

        <div className="space-y-2">
          {question.options.map((opt) => (
            <MCOption
              key={opt.label}
              option={opt}
              selected={selectedAnswer === opt.label}
              onClick={() =>
                dispatch({
                  type: "SET_MC_ANSWER",
                  questionId: question.id,
                  taskId: task.id,
                  answer: opt.label,
                })
              }
            />
          ))}
        </div>

        {question.highlightParagraph !== undefined && (
          <p className="mt-4 text-[12px] text-[#B5B0AA]">
            Refer to the highlighted paragraph (¶{question.highlightParagraph + 1}) in the passage.
          </p>
        )}
      </div>
    </div>
  );
}

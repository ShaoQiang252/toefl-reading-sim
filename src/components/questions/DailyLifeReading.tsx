import { useExam } from "@/stores/examStore";
import type { DailyLifeTask } from "@/lib/types";
import { Mail, Megaphone, FileText, MessageCircle, Newspaper } from "lucide-react";

interface Props {
  task: DailyLifeTask;
  currentQuestionId: string;
}

/* ── Format icon (stroke-based, 1.5px) ── */
function FormatIcon({ format }: { format: string }) {
  const props = { size: 15, strokeWidth: 1.5, className: "text-[#7A8B6F]" };
  switch (format) {
    case "email": return <Mail {...props} />;
    case "notice": return <Megaphone {...props} />;
    case "poster": case "flyer": return <Newspaper {...props} />;
    case "text-message": return <MessageCircle {...props} />;
    default: return <FileText {...props} />;
  }
}

/* ── Text renderers — warm, card-based templates ── */

function EmailTemplate({ task }: { task: DailyLifeTask }) {
  const meta = task.metadata || {};
  return (
    <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] overflow-hidden text-[14px] text-[#2A2520]">
      <div className="bg-[#FAF9F7] px-5 py-3 border-b border-[#F0EDE9] space-y-0.5">
        {meta.from && <div><span className="text-[12px] text-[#B5B0AA]">From</span> <span className="ml-2 font-medium">{meta.from}</span></div>}
        {meta.to && <div><span className="text-[12px] text-[#B5B0AA]">To</span> <span className="ml-2">{meta.to}</span></div>}
        {meta.subject && <div><span className="text-[12px] text-[#B5B0AA]">Subject</span> <span className="ml-2 font-semibold text-[#1A1A1A]">{meta.subject}</span></div>}
        {meta.date && <div className="text-[12px] text-[#B5B0AA]">{meta.date}</div>}
      </div>
      <div className="px-5 py-4 whitespace-pre-wrap leading-relaxed">{task.content}</div>
    </div>
  );
}

function SocialMediaTemplate({ task }: { task: DailyLifeTask }) {
  const meta = task.metadata || {};
  return (
    <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] overflow-hidden text-[14px] text-[#2A2520]">
      <div className="px-5 py-3 flex items-center gap-2.5 border-b border-[#F0EDE9]">
        <div className="w-8 h-8 rounded-full bg-[#6B7FA3] flex items-center justify-center text-white text-[11px] font-bold">
          {(meta.username || "@U")[1]?.toUpperCase()}
        </div>
        <div>
          <div className="font-semibold text-[#1A1A1A] text-[13px]">{meta.username}</div>
          <div className="text-[11px] text-[#B5B0AA]">{meta.posted} {meta.platform && `· ${meta.platform}`}</div>
        </div>
      </div>
      <div className="px-5 py-4 whitespace-pre-wrap leading-relaxed">{task.content}</div>
      {(meta.likes || meta.comments) && (
        <div className="px-5 py-2.5 border-t border-[#F0EDE9] flex gap-4 text-[12px] text-[#8A8580]">
          {meta.likes && <span>{meta.likes} likes</span>}
          {meta.comments && <span>{meta.comments} comments</span>}
        </div>
      )}
    </div>
  );
}

function NoticeTemplate({ task }: { task: DailyLifeTask }) {
  const meta = task.metadata || {};
  return (
    <div className="bg-[#FDF8F3] rounded-xl shadow-card border border-[#EDE3D6] overflow-hidden text-[14px] text-[#2A2520]">
      {meta.title && (
        <div className="bg-[#F5EDE3] px-5 py-2.5 text-center font-semibold text-[#7A6B55] uppercase tracking-wide text-[12px]">
          {meta.title}
        </div>
      )}
      {meta.date && <div className="text-center text-[11px] text-[#B5A68F] py-1">{meta.date}</div>}
      <div className="px-5 py-4 whitespace-pre-wrap leading-relaxed">{task.content}</div>
    </div>
  );
}

function FlyerTemplate({ task }: { task: DailyLifeTask }) {
  const meta = task.metadata || {};
  return (
    <div className="bg-[#F5F8F4] rounded-xl shadow-card border border-[#DEE6D9] overflow-hidden text-[14px] text-[#2A2520]">
      {meta.title && (
        <div className="px-5 py-3 text-center border-b border-[#DEE6D9]">
          <div className="font-semibold text-[#4A6040] text-[15px]">{meta.title}</div>
          {meta.location && <div className="text-[12px] text-[#7A8B6F] mt-0.5">{meta.location}</div>}
        </div>
      )}
      <div className="px-5 py-4 whitespace-pre-wrap leading-relaxed">{task.content}</div>
    </div>
  );
}

function GenericTemplate({ task }: { task: DailyLifeTask }) {
  return (
    <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] px-5 py-4 text-[14px] text-[#2A2520] whitespace-pre-wrap leading-relaxed">
      {task.content}
    </div>
  );
}

function TextRenderer({ task }: { task: DailyLifeTask }) {
  switch (task.textFormat) {
    case "email": return <EmailTemplate task={task} />;
    case "social-media": return <SocialMediaTemplate task={task} />;
    case "notice": return <NoticeTemplate task={task} />;
    case "flyer": case "poster": return <FlyerTemplate task={task} />;
    default: return <GenericTemplate task={task} />;
  }
}

/* ── Multiple-choice option — warm style ── */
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

/* ── Main component ── */
export default function DailyLifeReading({ task, currentQuestionId }: Props) {
  const { state, dispatch } = useExam();

  const question = task.questions.find((q) => q.id === currentQuestionId);
  if (!question) return null;

  const selectedAnswer = state.answers[question.id]?.answer || "";

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-[960px] mx-auto py-8 px-5 animate-fadeInUp">
      {/* Left: Text display */}
      <div className="lg:w-1/2 flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <FormatIcon format={task.textFormat} />
          <span className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#7A8B6F]">
            Read in Daily Life
          </span>
          <span className="text-[11px] text-[#B5B0AA] ml-1">
            {task.textFormat.replace("-", " ")}
          </span>
        </div>
        <TextRenderer task={task} />
      </div>

      {/* Right: Question */}
      <div className="lg:w-1/2 flex flex-col" role="radiogroup" aria-label={question.stem}>
        <p className="text-[11px] text-[#B5B0AA] mb-1">
          Question {task.questions.indexOf(question) + 1} of {task.questions.length}
        </p>
        <p className="text-[15px] text-[#1A1A1A] font-medium mb-4 leading-relaxed">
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
      </div>
    </div>
  );
}

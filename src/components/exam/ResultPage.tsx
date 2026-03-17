import { useExam } from "@/stores/examStore";
import type { DailyLifeTask, AcademicReadingTask } from "@/lib/types";
import { Check, X, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

/**
 * Result / review page.
 * Clean summary card at top, expandable task-by-task breakdown below.
 */
export default function ResultPage() {
  const { state } = useExam();
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set());

  if (!state.exam) return null;

  const routingTasks = state.exam.routingModule.taskGroups;
  const stage2Module =
    state.selectedModuleType === "hard" ? state.exam.hardModule : state.exam.easyModule;
  const stage2Tasks = stage2Module?.taskGroups || [];

  let totalCorrect = 0;
  let totalQuestions = 0;

  const allTasks = [
    ...routingTasks.map((t) => ({ task: t, module: "Module 1" })),
    ...stage2Tasks.map((t) => ({
      task: t,
      module: `Module 2 (${state.selectedModuleType === "hard" ? "Hard" : "Easy"})`,
    })),
  ];

  const taskScores = allTasks.map(({ task, module }) => {
    const details: {
      label: string;
      userAnswer: string;
      correctAnswer: string;
      isCorrect: boolean;
      explanation?: string;
    }[] = [];

    if (task.type === "complete-the-words") {
      const taskAns = state.ctwAnswers[task.id] || {};
      task.blanks.forEach((blank, i) => {
        const typed = (taskAns[i] || "").trim().toLowerCase();
        const expected = blank.answer.toLowerCase().replace(/[.,;:!?]/g, "");
        const correct = typed === expected || typed === expected.replace(/[.,;:!?]/g, "");
        if (correct) totalCorrect++;
        totalQuestions++;
        details.push({
          label: `${blank.visiblePrefix}___`,
          userAnswer: typed || "(empty)",
          correctAnswer: blank.fullWord,
          isCorrect: correct,
        });
      });
    } else {
      const questions = task.questions;
      questions.forEach((q) => {
        const userAns = state.answers[q.id];
        const correct = userAns?.answer === q.correctAnswer;
        if (correct) totalCorrect++;
        totalQuestions++;
        details.push({
          label: q.stem.slice(0, 80) + (q.stem.length > 80 ? "..." : ""),
          userAnswer: userAns?.answer || "(no answer)",
          correctAnswer: q.correctAnswer,
          isCorrect: correct,
          explanation: q.explanation,
        });
      });
    }

    return { task, module, details };
  });

  const scorePercent = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const scaledScore = Math.round((scorePercent / 100) * 30);

  const toggleTask = (id: string) => {
    const next = new Set(expandedTasks);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedTasks(next);
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-[620px] mx-auto animate-fadeInUp">

        {/* Score summary card */}
        <div className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] p-6 mb-6">
          <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#B5B0AA] text-center mb-3">
            Reading Section Complete
          </p>
          <div className="text-center mb-4">
            <span className="text-[48px] font-semibold text-[#1A1A1A] leading-none">
              {scaledScore}
            </span>
            <span className="text-[20px] text-[#C4BFB9] font-light">/30</span>
            <p className="text-[13px] text-[#8A8580] mt-1">Estimated Score (Unofficial)</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { value: totalCorrect, label: "Correct", color: "#7A8B6F" },
              { value: totalQuestions - totalCorrect, label: "Incorrect", color: "#C96442" },
              { value: `${scorePercent}%`, label: "Accuracy", color: "#1A1A1A" },
            ].map(({ value, label, color }) => (
              <div key={label} className="text-center bg-[#FAF9F7] rounded-lg py-3">
                <div className="text-[18px] font-semibold" style={{ color }}>{value}</div>
                <div className="text-[11px] text-[#B5B0AA]">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 text-center">
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#FAF9F7] text-[#8A8580] border border-[#F0EDE9]">
              {state.selectedModuleType === "hard" ? "Hard" : "Easy"} path
              {" · "}
              Routing: {state.routingScore !== null ? `${Math.round(state.routingScore * 100)}%` : "—"}
            </span>
          </div>
        </div>

        {/* Detailed breakdown */}
        <h3 className="text-[15px] font-semibold text-[#1A1A1A] mb-3">Detailed Review</h3>

        <div className="space-y-2">
          {taskScores.map(({ task, module, details }) => {
            const correct = details.filter((d) => d.isCorrect).length;
            const expanded = expandedTasks.has(task.id);

            const typeLabel =
              task.type === "complete-the-words"
                ? "Complete the Words"
                : task.type === "daily-life"
                ? `Daily Life (${(task as DailyLifeTask).textFormat})`
                : `Academic: ${(task as AcademicReadingTask).title}`;

            const typeColor =
              task.type === "complete-the-words" ? "#C96442"
                : task.type === "daily-life" ? "#7A8B6F" : "#6B7FA3";

            return (
              <div
                key={task.id}
                className="bg-white rounded-xl shadow-card border border-[rgba(0,0,0,0.06)] overflow-hidden"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-[#FDFCFB] transition-colors duration-150"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: typeColor }} />
                    <span className="text-[11px] text-[#B5B0AA]">{module}</span>
                    <span className="text-[13px] text-[#1A1A1A] font-medium">{typeLabel}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[12px] text-[#8A8580]">
                      {correct}/{details.length}
                    </span>
                    {expanded
                      ? <ChevronUp size={15} strokeWidth={1.5} className="text-[#C4BFB9]" />
                      : <ChevronDown size={15} strokeWidth={1.5} className="text-[#C4BFB9]" />}
                  </div>
                </button>

                {expanded && (
                  <div className="border-t border-[#F0EDE9] px-5 py-2">
                    {details.map((d, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 py-2.5 border-b border-[#F5F3F0] last:border-0"
                      >
                        {d.isCorrect ? (
                          <Check size={14} strokeWidth={1.5} className="text-[#7A8B6F] mt-0.5 flex-shrink-0" />
                        ) : (
                          <X size={14} strokeWidth={1.5} className="text-[#C96442] mt-0.5 flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] text-[#8A8580] truncate">{d.label}</p>
                          <div className="flex gap-3 mt-0.5 text-[12px]">
                            <span className={d.isCorrect ? "text-[#7A8B6F]" : "text-[#C96442]"}>
                              You: {d.userAnswer}
                            </span>
                            {!d.isCorrect && (
                              <span className="text-[#8A8580]">Correct: {d.correctAnswer}</span>
                            )}
                          </div>
                          {d.explanation && !d.isCorrect && (
                            <p className="text-[11px] text-[#B5B0AA] mt-1 leading-snug">
                              {d.explanation}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Restart */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[13px] font-medium text-[#5A5550]
                       rounded-lg border border-[#E8E5E0] hover:border-[#D4CFC9] hover:bg-[#F5F3F0]
                       transition-all duration-200"
          >
            <RotateCcw size={14} strokeWidth={1.5} />
            Take Another Test
          </button>
        </div>
      </div>
    </div>
  );
}

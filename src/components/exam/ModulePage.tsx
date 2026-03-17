import { useExam } from "@/stores/examStore";
import CompleteTheWords from "@/components/questions/CompleteTheWords";
import DailyLifeReading from "@/components/questions/DailyLifeReading";
import AcademicReading from "@/components/questions/AcademicReading";
import type { CompleteTheWordsTask, DailyLifeTask, AcademicReadingTask } from "@/lib/types";

export default function ModulePage() {
  const { state, getTask } = useExam();

  const currentFQ = state.flatQuestions[state.currentQuestionIndex];
  if (!currentFQ) return null;

  const task = getTask(currentFQ.taskId);
  if (!task) return null;

  if (task.type === "complete-the-words") {
    return <CompleteTheWords task={task as CompleteTheWordsTask} />;
  }

  if (task.type === "daily-life") {
    return (
      <DailyLifeReading
        task={task as DailyLifeTask}
        currentQuestionId={currentFQ.questionId}
      />
    );
  }

  if (task.type === "academic") {
    return (
      <AcademicReading
        task={task as AcademicReadingTask}
        currentQuestionId={currentFQ.questionId}
      />
    );
  }

  return null;
}

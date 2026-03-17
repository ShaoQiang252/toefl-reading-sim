import { ExamProvider, useExam } from "@/stores/examStore";
import ExamHeader from "@/components/exam/ExamHeader";
import QuestionNav from "@/components/exam/QuestionNav";
import LandingPage from "@/components/exam/LandingPage";
import DirectionsPage from "@/components/exam/DirectionsPage";
import ModulePage from "@/components/exam/ModulePage";
import ReviewTable from "@/components/exam/ReviewTable";
import TransitionPage from "@/components/exam/TransitionPage";
import ResultPage from "@/components/exam/ResultPage";

function ExamApp() {
  const { state } = useExam();

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1A1A1A] flex flex-col">
      {(state.phase === "module" || state.phase === "review") && <ExamHeader />}

      <main className="flex-1 overflow-auto">
        {state.phase === "landing" && <LandingPage />}
        {state.phase === "directions" && <DirectionsPage />}
        {state.phase === "module" && <ModulePage />}
        {state.phase === "review" && <ReviewTable />}
        {state.phase === "transition" && <TransitionPage />}
        {state.phase === "result" && <ResultPage />}
      </main>

      {state.phase === "module" && <QuestionNav />}
    </div>
  );
}

export default function App() {
  return (
    <ExamProvider>
      <ExamApp />
    </ExamProvider>
  );
}

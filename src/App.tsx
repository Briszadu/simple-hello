import { useCallback, useEffect, useState } from "react";
import Analyzing from "@/components/Analyzing";
import Intro from "@/components/Intro";
import ProgressHeader from "@/components/ProgressHeader";
import QuestionScreen from "@/components/QuestionScreen";
import Result from "@/components/Result";
import { questions } from "@/data/content";
import { load, save } from "@/lib/storage";

type Screen = "intro" | "analyzing" | "result" | `q${number}`;

function initial(): { screen: Screen; answers: Record<string, string> } {
  const saved = load();
  if (!saved) return { screen: "intro", answers: {} };
  // Nunca retoma direto na tela de análise
  const screen = (saved.screen === "analyzing" ? "result" : saved.screen) as Screen;
  return { screen, answers: saved.answers };
}

export default function App() {
  const [{ screen, answers }, setState] = useState(initial);

  useEffect(() => {
    save({ screen, answers });
    window.scrollTo({ top: 0 });
  }, [screen, answers]);

  const go = useCallback((next: Screen) => setState((s) => ({ ...s, screen: next })), []);

  if (screen === "intro") return <Intro onStart={() => go("q0")} />;
  if (screen === "analyzing") return <Analyzing onDone={() => go("result")} />;
  if (screen === "result") return <Result answers={answers} />;

  const index = Number(screen.slice(1));
  const q = questions[index];
  const points = questions.slice(0, index + (answers[q.id] ? 1 : 0)).reduce((s, x) => s + x.points, 0);

  const select = (optionId: string) => {
    setState((s) => ({ ...s, answers: { ...s.answers, [q.id]: optionId } }));
    window.setTimeout(() => go(index + 1 < questions.length ? (`q${index + 1}` as Screen) : "analyzing"), 480);
  };

  return (
    <>
      <ProgressHeader
        step={index + 1}
        total={questions.length}
        points={points}
        level={q.level}
        onBack={() => go(index === 0 ? "intro" : (`q${index - 1}` as Screen))}
      />
      <QuestionScreen key={q.id} question={q} selected={answers[q.id]} onSelect={select} />
    </>
  );
}

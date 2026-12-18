import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Analyzing from "@/components/Analyzing";
import Feedback from "@/components/Feedback";
import Intro from "@/components/Intro";
import ProgressHeader from "@/components/ProgressHeader";
import QuestionScreen from "@/components/QuestionScreen";
import Result from "@/components/Result";
import { feedbackByQuestion, getQuestions, type Answers } from "@/data/content";
import { load, save } from "@/lib/storage";

type Screen = "intro" | "analyzing" | "result" | `q${number}` | `f${number}`;

function initial(): { screen: Screen; answers: Answers } {
  const saved = load();
  if (!saved) return { screen: "q0", answers: {} };
  const questions = getQuestions(saved.answers);
  let screen = saved.screen as Screen;
  if (screen === "analyzing") screen = "result";
  if (/^[qf]\d+$/.test(screen)) {
    const index = Number(screen.slice(1));
    if (!Number.isInteger(index) || index < 0 || index >= questions.length) screen = "intro";
  } else if (!["intro", "result"].includes(screen)) {
    screen = "intro";
  }
  if (screen === "result" && !saved.answers.situation) screen = "intro";
  return { screen, answers: saved.answers };
}

function emitQuizEvent(name: string, detail: Record<string, string | number>) {
  window.dispatchEvent(new CustomEvent("quiz:funnel", { detail: { name, ...detail } }));
}

function preloadStepImages() {
  for (let i = 1; i <= 14; i += 1) {
    const img = new Image();
    img.decoding = "async";
    img.src = `/images/step-${i}.webp`;
  }
}

export default function App() {
  const [blocked, setBlocked] = useState(false);
  const [geoChecked, setGeoChecked] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "marlon") { localStorage.setItem("preview-marlon", "1"); setGeoChecked(true); return; }
    if (localStorage.getItem("preview-marlon") === "1") { setGeoChecked(true); return; }
    const cached = localStorage.getItem("geo-country");
    if (cached) { if (cached === "BR") setBlocked(true); setGeoChecked(true); return; }
    fetch("https://ipapi.co/country/")
      .then((r) => r.text())
      .then((country) => { const c = country.trim(); if (c) localStorage.setItem("geo-country", c); if (c === "BR") setBlocked(true); setGeoChecked(true); })
      .catch(() => { setGeoChecked(true); });
  }, []);
  const [{ screen, answers }, setState] = useState(initial);
  const timer = useRef<number>();
  const questions = useMemo(() => getQuestions(answers), [answers]);

  useEffect(() => { preloadStepImages(); }, []);

  useEffect(() => {
    save({ version: 2, screen, answers });
  }, [screen, answers]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    emitQuizEvent("screen_view", { screen });
  }, [screen]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = useCallback((next: Screen) => setState((state) => ({ ...state, screen: next })), []);

  if (!geoChecked) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow">Phrases Obsession</p>
        <p className="mt-4 text-cream/70">Chargement…</p>
      </main>
    );
  }
  if (blocked) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow">Phrases Obsession</p>
        <h1 className="mt-4 text-3xl">Ce contenu n'est pas disponible dans ton pays.</h1>
        <p className="mt-4 text-cream/70">Merci de ta visite.</p>
      </main>
    );
  }
  if (screen === "intro") {
    return <Intro onStart={() => { emitQuizEvent("quiz_start", {}); go("q0"); }} />;
  }
  if (screen === "analyzing") return <Analyzing answers={answers} onDone={() => go("result")} />;
  if (screen === "result") return <Result answers={answers} onRestart={() => setState({ screen: "q0", answers: {} })} />;

  const index = Number(screen.slice(1));
  const question = questions[index];
  if (!question) return <Intro onStart={() => go("q0")} />;

  const nextAfterQuestion = (questionIndex: number): Screen => {
    const current = questions[questionIndex];
    if (feedbackByQuestion[current.id]) return `f${questionIndex}` as Screen;
    return questionIndex + 1 < questions.length ? (`q${questionIndex + 1}` as Screen) : "analyzing";
  };

  const select = (value: string) => {
    const nextAnswers = { ...answers, [question.id]: value };
    if (question.id === "situation" && answers.situation !== value) delete nextAnswers.branch;
    setState((state) => ({ ...state, answers: nextAnswers }));
    emitQuizEvent("question_answer", { question: question.id, step: index + 1 });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => go(nextAfterQuestion(index)), 420);
  };

  const back = () => {
    window.clearTimeout(timer.current);
    if (screen.startsWith("f")) return go(`q${index}` as Screen);
    if (index === 0) return go("intro");
    const previous = questions[index - 1];
    return go(feedbackByQuestion[previous.id] ? (`f${index - 1}` as Screen) : (`q${index - 1}` as Screen));
  };

  return (
    <>
      <ProgressHeader step={index + 1} total={questions.length} phase={question.phase} onBack={back} />
      {screen.startsWith("f") ? (
        <Feedback
          title={feedbackByQuestion[question.id].title}
          text={feedbackByQuestion[question.id].text}
          onContinue={() => go(index + 1 < questions.length ? (`q${index + 1}` as Screen) : "analyzing")}
        />
      ) : (
        <QuestionScreen key={question.id === "branch" ? `branch-${answers.situation || "none"}` : question.id} question={question} selected={answers[question.id]} answers={answers} onSelect={select} onNames={(name, hisName) => { setState((state) => ({ ...state, answers: { ...state.answers, name, hisName } })); emitQuizEvent("question_answer", { question: "names", step: index + 1 }); go(nextAfterQuestion(index)); }} />
      )}
    </>
  );
}

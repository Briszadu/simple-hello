import { useEffect, useMemo, useState } from "react";
import { blockerLabels, situationLabels, styleLabels, wishLabels, type Answers } from "@/data/content";
import { Check } from "./Icons";

export default function Analyzing({ answers, onDone }: { answers: Answers; onDone: () => void }) {
  const [done, setDone] = useState(0);
  const steps = useMemo(() => [
    `Situation : ${situationLabels[answers.situation] || "votre contexte"}`,
    `Blocage : ${blockerLabels[answers.blocker] || "votre principal frein"}`,
    `Objectif : ${wishLabels[answers.wish] || "votre priorité"}`,
    `Ton recommandé : ${styleLabels[answers.style] || "naturel et juste"}`,
  ], [answers]);

  useEffect(() => {
    const timers = steps.map((_, index) => window.setTimeout(() => setDone(index + 1), 650 * (index + 1)));
    const end = window.setTimeout(onDone, 650 * steps.length + 550);
    return () => { timers.forEach(clearTimeout); clearTimeout(end); };
  }, [onDone, steps]);

  return (
    <main data-quiz-screen="analyzing" className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col items-center justify-center px-6 text-center" aria-live="polite">
      <div className="relative h-20 w-20" aria-hidden>
        <div className="absolute inset-0 animate-[spin_1.4s_linear_infinite] rounded-full border-2 border-white/10 border-t-gold" />
        <div className="absolute inset-3 rounded-full border border-wine/50 bg-wine/10" />
      </div>
      <p className="eyebrow mt-7">Analyse de vos réponses</p>
      <h1 className="mt-3 text-3xl">Votre profil se prépare…</h1>
      <ul className="mt-8 w-full max-w-sm space-y-3 text-left">
        {steps.map((step, index) => (
          <li key={step} className={`glass flex items-center gap-3 p-3.5 text-sm transition-opacity duration-500 ${index < done ? "opacity-100" : "opacity-40"}`}>
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${index < done ? "border-gold bg-gold text-ink" : "border-white/25"}`}>
              {index < done && <Check className="h-4 w-4" />}
            </span>
            <span className="leading-relaxed text-cream/80">{step}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

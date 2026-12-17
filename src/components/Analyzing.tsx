import { useEffect, useMemo, useState } from "react";
import { blockerLabels, situationLabels, styleLabels, wishLabels, type Answers } from "@/data/content";
import { Check, Rose } from "./Icons";

export default function Analyzing({ answers, onDone }: { answers: Answers; onDone: () => void }) {
  const [done, setDone] = useState(0);
  const steps = useMemo(() => [
    "Analyse de tes réponses",
    "Identification du schéma d’éloignement",
    "Repérage des erreurs qui aggravent la situation",
    "Préparation de ton diagnostic personnalisé",
  ], []);

  useEffect(() => {
    const timers = steps.map((_, index) => window.setTimeout(() => setDone(index + 1), 650 * (index + 1)));
    const end = window.setTimeout(onDone, 650 * steps.length + 550);
    return () => { timers.forEach(clearTimeout); clearTimeout(end); };
  }, [onDone, steps]);

  return (
    <main data-quiz-screen="analyzing" className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col items-center justify-center px-6 text-center" aria-live="polite">
      <div className="relative h-24 w-24" aria-hidden>
        <div className="absolute inset-0 animate-[spin_1.6s_linear_infinite] rounded-full border-2 border-white/10 border-t-gold border-r-wine/70" />
        <div className="absolute inset-2 animate-[spin_2.8s_linear_infinite_reverse] rounded-full border border-dashed border-gold/25" />
        <div className="absolute inset-4 flex items-center justify-center rounded-full border border-wine/50 bg-wine/10 shadow-[0_0_34px_rgba(200,16,46,.28)]">
          <Rose className="rose-pulse h-10 w-10 text-gold-light" />
        </div>
      </div>
      <p className="eyebrow mt-7">Diagnostic en cours</p>
      <h1 className="mt-3 text-3xl">{answers.name ? `${answers.name}, ton diagnostic est presque prêt` : "Ton diagnostic est presque prêt"}</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">Nous croisons tes réponses pour identifier le schéma qui l’éloigne — et le chemin le plus sûr pour rouvrir cette connexion.</p>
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
      <div className="glass mt-6 w-full max-w-sm p-4 text-left">
        <p className="text-sm font-bold text-cream">Camille — 27 ans</p>
        <p className="mt-1 text-sm leading-relaxed text-cream/70">« Je jurais qu’il ne reviendrait jamais. Six jours après le message, c’est lui qui m’a cherchée. »</p>
      </div>
    </main>
  );
}

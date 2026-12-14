import { useEffect, useState } from "react";
import { Check } from "./Icons";

const steps = ["Analyse de votre situation", "Sélection des phrases adaptées", "Préparation de votre profil"];

export default function Analyzing({ onDone }: { onDone: () => void }) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    const timers = steps.map((_, i) => window.setTimeout(() => setDone(i + 1), 700 * (i + 1)));
    const end = window.setTimeout(onDone, 700 * steps.length + 500);
    return () => { timers.forEach(clearTimeout); clearTimeout(end); };
  }, [onDone]);

  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col items-center justify-center px-6 text-center" aria-live="polite">
      <div className="h-14 w-14 animate-[spin_1.2s_linear_infinite] rounded-full border-2 border-white/10 border-t-gold" aria-hidden />
      <h1 className="mt-7 text-3xl">Vos phrases se préparent…</h1>
      <ul className="mt-8 w-full max-w-xs space-y-3 text-left">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 text-sm transition-opacity duration-500 ${i < done ? "opacity-100" : "opacity-35"}`}>
            <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${i < done ? "border-gold bg-gold text-ink" : "border-white/25"}`}>
              {i < done && <Check className="h-4 w-4" />}
            </span>
            <span className="text-cream/80">{s}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

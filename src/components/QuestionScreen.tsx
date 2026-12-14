import { useEffect, useRef, useState } from "react";
import type { Question } from "@/data/content";
import { Check } from "./Icons";

type Props = {
  question: Question;
  selected?: string;
  onSelect: (optionId: string) => void;
};

export default function QuestionScreen({ question, selected, onSelect }: Props) {
  const [gain, setGain] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const choose = (id: string) => {
    if (selected) return; // evita duplo toque durante a transição
    setGain(true);
    onSelect(id);
  };

  return (
    <main className="relative mx-auto w-full max-w-md px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-7">
      {gain && (
        <span aria-hidden className="pointer-events-none absolute right-5 top-2 animate-gain text-lg font-extrabold text-gold-light">
          +{question.points} 💎
        </span>
      )}
      <div className="animate-fade-up">
        <h1 className="text-[1.9rem] sm:text-4xl">{question.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-cream/60">{question.subtitle}</p>
      </div>

      <div role="radiogroup" aria-label={question.title} className="mt-7 flex flex-col gap-3">
        {question.options.map((opt, i) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              role="radio"
              aria-checked={isSel}
              onClick={() => choose(opt.id)}
              style={{ animationDelay: `${80 + i * 70}ms` }}
              className={`group flex min-h-[64px] w-full animate-fade-up items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[15px] font-medium leading-snug transition active:scale-[.985] ${
                isSel
                  ? "border-gold/80 bg-gradient-to-br from-wine to-wine-dark text-white shadow-[0_8px_30px_rgba(200,16,46,.4)]"
                  : "border-white/10 bg-white/[0.045] text-cream/85 hover:border-gold/50 hover:bg-gold/[0.07]"
              }`}
            >
              <span className="text-2xl" aria-hidden>{opt.emoji}</span>
              <span className="flex-1">{opt.text}</span>
              <span
                aria-hidden
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${isSel ? "border-gold bg-gold text-ink" : "border-white/25"}`}
              >
                {isSel && <Check className="h-4 w-4" />}
              </span>
            </button>
          );
        })}
      </div>
    </main>
  );
}

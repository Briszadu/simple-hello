import { useState } from "react";
import type { Question } from "@/data/content";
import { ArrowRight, Check } from "./Icons";

type Props = {
  question: Question;
  selected?: string;
  onSelect: (optionId: string) => void;
};

export default function QuestionScreen({ question, selected, onSelect }: Props) {
  const [pendingSelection, setPendingSelection] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(() => Number(selected || 6));
  const locked = pendingSelection !== null;
  const displayedSelection = pendingSelection ?? selected;

  const choose = (id: string) => {
    if (locked) return;
    setPendingSelection(id);
    onSelect(id);
  };

  return (
    <main data-quiz-question={question.id} className="mx-auto w-full max-w-md px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
      <div className="animate-fade-up">
        <p className="eyebrow">{question.phase}</p>
        <h1 className="mt-3 text-[1.9rem] sm:text-4xl">{question.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-cream/65">{question.subtitle}</p>
      </div>

      {question.kind === "scenario" && question.message && (
        <section className="glass mt-7 animate-fade-up p-4" aria-label="Message reçu">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[.18em] text-gold">Message reçu</p>
          <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-cream/90">
            {question.message}
          </div>
        </section>
      )}

      {question.kind === "slider" ? (
        <section className="glass mt-8 animate-fade-up p-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-cream/50">Intensité ressentie</p>
              <p className="mt-1 text-sm text-cream/65">
                {intensity <= 3 ? "Présente, mais gérable" : intensity <= 6 ? "Elle occupe souvent mes pensées" : intensity <= 8 ? "Elle pèse vraiment sur mon moral" : "Elle me fait souffrir presque chaque jour"}
              </p>
            </div>
            <output htmlFor="intensity" className="font-display text-5xl font-bold text-gold-light">{intensity}</output>
          </div>
          <input
            id="intensity"
            type="range"
            min="0"
            max="10"
            step="1"
            value={intensity}
            onChange={(event) => setIntensity(Number(event.target.value))}
            aria-label="Intensité de la situation, de 0 à 10"
            className="quiz-range mt-6 w-full"
          />
          <div className="mt-2 flex justify-between text-[11px] font-semibold text-cream/45">
            <span>0 · légère</span><span>10 · très forte</span>
          </div>
          <button onClick={() => choose(String(intensity))} aria-disabled={locked} tabIndex={locked ? -1 : 0} className={`btn-primary mt-7 ${locked ? "opacity-60" : ""}`}>
            Continuer<ArrowRight className="btn-arrow h-5 w-5" />
          </button>
        </section>
      ) : (
        <div role="radiogroup" aria-label={question.title} className="mt-7 flex flex-col gap-3">
          {question.options?.map((option, index) => {
            const isSelected = displayedSelection === option.id;
            return (
              <button
                key={option.id}
                role="radio"
                aria-checked={isSelected}
                aria-disabled={locked}
                tabIndex={locked ? -1 : 0}
                onClick={() => choose(option.id)}
                style={{ animationDelay: `${70 + index * 60}ms` }}
                className={`btn-option animate-fade-up flex min-h-[64px] w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition active:scale-[.985] ${locked ? "cursor-default" : ""} ${isSelected ? "border-gold/80 bg-gradient-to-br from-wine to-wine-dark text-white shadow-[0_8px_30px_rgba(200,16,46,.4)]" : "border-white/10 bg-white/[0.045] text-cream/90 hover:border-gold/50 hover:bg-gold/[0.07]"}`}
              >
                <span className="flex-1">
                  <span className="block text-[15px] font-semibold leading-snug">{option.label}</span>
                  {option.detail && <span className={`mt-1 block text-[13px] leading-relaxed ${isSelected ? "text-white/75" : "text-cream/55"}`}>{option.detail}</span>}
                </span>
                <span aria-hidden className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${isSelected ? "border-gold bg-gold text-ink" : "border-white/25"}`}>
                  {isSelected && <Check className="h-4 w-4" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
}

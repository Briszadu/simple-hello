import { useState } from "react";
import type { Question } from "@/data/content";
import { ArrowRight, Check, Chevron, Message } from "./Icons";

type Props = {
  question: Question;
  selected?: string;
  answers?: Record<string, string>;
  onSelect: (optionId: string) => void;
  onNames?: (name: string, hisName: string) => void;
};

const stepImages: Record<string, number> = {
  situation: 1, branch: 2, duration: 3, contact: 4, whoended: 5, blocker: 6,
  fear: 7, why: 8, feeling: 9, frequency: 10, anxiety: 11, wish: 12, commitment: 13, style: 14,
};

export default function QuestionScreen({ question, selected, answers, onSelect, onNames }: Props) {
  const [name, setName] = useState(answers?.name || "");
  const [hisName, setHisName] = useState(answers?.hisName || "");
  const [pendingSelection, setPendingSelection] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(() => Number(selected || 6));
  const [messageExpanded, setMessageExpanded] = useState(true);
  const isScenario = question.kind === "scenario" && Boolean(question.message);
  const locked = pendingSelection !== null;
  const displayedSelection = pendingSelection ?? selected;

  const choose = (id: string) => {
    if (locked) return;
    setPendingSelection(id);
    onSelect(id);
  };

  return (
    <main
      data-quiz-question={question.id}
      className={`mx-auto w-full max-w-md px-4 pt-3 ${isScenario ? "pb-[calc(11rem+env(safe-area-inset-bottom))]" : "pb-[max(1.5rem,env(safe-area-inset-bottom))]"}`}
    >
      <div className="animate-fade-up">
        {stepImages[question.id] && <img src={`/images/step-${stepImages[question.id]}.webp`} alt="" className="mb-3 aspect-[21/9] w-full rounded-2xl object-cover shadow-2xl" loading="eager" decoding="async" fetchPriority="high" />}
        <p className="eyebrow">{question.phase}</p>
        <h1 className={`mt-2.5 ${isScenario ? "text-[1.68rem] leading-[1.08] sm:text-[2rem]" : "text-[1.55rem] leading-tight sm:text-3xl"}`}>{question.title}</h1>
        <p className={`${isScenario ? "mt-2" : "mt-1.5"} text-[13px] leading-relaxed text-cream/65`}>{question.subtitle}</p>
      </div>

      {question.kind === "names" ? (
        <section className="glass mt-8 animate-fade-up p-5">
          <label className="block text-sm font-semibold text-cream" htmlFor="her-name">Ton prénom</label>
          <input id="her-name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. : Camille" className="mt-2 min-h-[52px] w-full rounded-xl border border-white/15 bg-black/30 px-4 text-cream placeholder:text-cream/35" />
          <label className="mt-5 block text-sm font-semibold text-cream" htmlFor="his-name">Son prénom</label>
          <input id="his-name" autoComplete="off" value={hisName} onChange={(e) => setHisName(e.target.value)} placeholder="Ex. : Lucas" className="mt-2 min-h-[52px] w-full rounded-xl border border-white/15 bg-black/30 px-4 text-cream placeholder:text-cream/35" />
          <button onClick={() => onNames?.(name.trim(), hisName.trim())} disabled={!name.trim() || !hisName.trim()} className="btn-primary mt-7 disabled:opacity-50">
            Continuer<ArrowRight className="btn-arrow h-5 w-5" />
          </button>
        </section>
      ) : question.kind === "slider" ? (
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
        <div role="radiogroup" aria-label={question.title} className={`${isScenario ? "mt-5 gap-2.5" : "mt-4 gap-2"} flex flex-col`}>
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
                className={`btn-option animate-fade-up flex w-full items-center gap-3 rounded-2xl border px-4 text-left transition active:scale-[.985] ${isScenario ? "min-h-[58px] py-3" : "min-h-[52px] py-2.5"} ${locked ? "cursor-default" : ""} ${isSelected ? "border-gold/80 bg-gradient-to-br from-wine to-wine-dark text-white shadow-[0_8px_30px_rgba(200,16,46,.4)]" : "border-white/10 bg-white/[0.045] text-cream/90 hover:border-gold/50 hover:bg-gold/[0.07]"}`}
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

      {isScenario && question.message && (
        <aside
          aria-label="Message reçu"
          className={`floating-message fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 overflow-hidden rounded-3xl rounded-bl-md border border-gold/25 bg-[#171017]/95 shadow-[0_18px_50px_rgba(0,0,0,.55),0_0_0_1px_rgba(255,255,255,.04)] backdrop-blur-md transition-[width] duration-300 ${messageExpanded ? "w-[min(20rem,calc(100vw-2rem))]" : "w-auto"}`}
        >
          <button
            type="button"
            onClick={() => setMessageExpanded((expanded) => !expanded)}
            aria-expanded={messageExpanded}
            aria-controls="scenario-message"
            aria-label={messageExpanded ? "Réduire le message reçu" : "Afficher le message reçu"}
            className="flex min-h-11 w-full items-center gap-2.5 px-3.5 py-2.5 text-left"
          >
            <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light">
              <Message className="h-4 w-4" />
            </span>
            <span className="flex-1 text-[10px] font-bold uppercase tracking-[.18em] text-gold">Message reçu</span>
            <Chevron className={`h-4 w-4 shrink-0 text-cream/55 transition-transform duration-300 ${messageExpanded ? "rotate-180" : ""}`} />
          </button>
          {messageExpanded && (
            <div id="scenario-message" className="px-4 pb-4 pt-0.5">
              <p className="text-[14px] leading-relaxed text-cream/90">{question.message}</p>
            </div>
          )}
        </aside>
      )}
    </main>
  );
}

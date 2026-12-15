import { useState } from "react";
import { intro, offer } from "@/data/content";
import { ArrowRight, Check, Shield, Rose } from "./Icons";

const replies = [
  {
    id: "chase",
    text: "Tu m’as manqué… tu penses à moi parfois ?",
    feedback: "Cette réponse cherche une preuve immédiate. Elle peut vous placer en position d’attente.",
  },
  {
    id: "balanced",
    text: "Pas de souci. J’ai aussi eu une semaine bien remplie — raconte-moi quand tu auras un vrai moment.",
    feedback: "Cette réponse reste chaleureuse, sans relancer ni vous effacer. C’est ce type d’équilibre que votre diagnostic va affiner.",
  },
];

export default function Intro({ onStart }: { onStart: () => void }) {
  const [choice, setChoice] = useState<string | null>(null);
  const selected = replies.find((reply) => reply.id === choice);

  return (
    <main data-quiz-screen="intro" className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
      <div className="animate-fade-up text-center">
        <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-gold/25 bg-white/[0.04] py-1.5 pl-1.5 pr-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-wine to-wine-dark font-display text-sm font-bold text-white" aria-hidden>CL</span>
          <span className="text-left">
            <span className="block text-xs font-bold text-cream">Camille Laurent</span>
            <span className="block text-[10px] uppercase tracking-[.16em] text-cream/50">Phrases de l’Obsession</span>
          </span>
        </div>
        <p className="eyebrow mt-7">{intro.eyebrow}</p>
        <h1 className="mt-4 text-[2.55rem] sm:text-5xl">
          <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent">{intro.titleLead}</span>
          <br />{intro.titleTail}
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-cream/70">{intro.sub}</p>
      </div>

      <div className="mt-6 animate-fade-up [animation-delay:80ms]">
        <button onClick={onStart} className="btn-primary btn-primary--hero">
          {intro.cta}<ArrowRight className="btn-arrow h-5 w-5" />
        </button>
        <p className="mt-3 text-center text-xs text-cream/55">{intro.meta}</p>
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-cream/55">
          <Shield className="h-4 w-4 text-gold" /> Diagnostic éducatif · garantie {offer.guaranteeDays} jours après achat
        </p>
      </div>

      <section className="glass mt-7 animate-fade-up p-4 [animation-delay:140ms]" aria-label="Exemple de conversation">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold">Essayez le mécanisme</p>
          <Rose className="h-5 w-5 shrink-0 text-gold" />
        </div>
        <div className="max-w-[86%] rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3 text-sm leading-relaxed text-cream/85">
          Désolé, j’ai été très occupé ces derniers jours. On verra cette semaine.
        </div>
        <p className="mt-4 text-xs font-semibold text-cream/55">Quelle réponse vous ressemble le plus ?</p>
        <div className="mt-2 space-y-2" role="radiogroup" aria-label="Choisissez une réponse">
          {replies.map((reply) => {
            const active = choice === reply.id;
            return (
              <button
                key={reply.id}
                role="radio"
                aria-checked={active}
                onClick={() => setChoice(reply.id)}
                className={`btn-option ml-auto block w-[92%] rounded-2xl rounded-br-md border px-4 py-3 text-left text-sm leading-relaxed transition active:scale-[.99] ${active ? "border-gold/70 bg-gradient-to-br from-wine to-wine-dark text-white" : "border-white/10 bg-wine/25 text-cream/85 hover:border-gold/40"}`}
              >
                {reply.text}
              </button>
            );
          })}
        </div>
        <div aria-live="polite">
          {selected && (
            <p className="mt-4 flex gap-2 rounded-xl border border-gold/25 bg-gold/[0.07] p-3 text-[13px] leading-relaxed text-cream/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{selected.feedback}
            </p>
          )}
        </div>
      </section>

      <button onClick={onStart} className="btn-secondary mt-5">
        Commencer mon diagnostic<ArrowRight className="btn-arrow h-5 w-5" />
      </button>
    </main>
  );
}

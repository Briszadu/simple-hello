import { intro, offer } from "@/data/content";
import { ArrowRight, Shield } from "./Icons";

export default function Intro({ onStart }: { onStart: () => void }) {
  return (
    <main data-quiz-screen="intro" className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
      <div className="animate-fade-up text-center">
        <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-gold/25 bg-white/[0.04] py-1.5 pl-1.5 pr-4">
          <img src="/camille-avatar.svg" alt="Camille Laurent" className="h-9 w-9 shrink-0 rounded-full object-cover" width={36} height={36} />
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
          <Shield className="h-4 w-4 text-gold" /> Diagnostic éducatif · garantie {offer.guaranteeDays} jours
        </p>
      </div>

      <button onClick={onStart} className="btn-secondary mt-5">
        Découvrir ma première phrase<ArrowRight className="btn-arrow h-5 w-5" />
      </button>
    </main>
  );
}

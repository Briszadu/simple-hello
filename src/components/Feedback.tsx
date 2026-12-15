import { ArrowRight, Rose } from "./Icons";

type Props = { title: string; text: string; onContinue: () => void };

export default function Feedback({ title, text, onContinue }: Props) {
  return (
    <main data-quiz-screen="feedback" className="mx-auto w-full max-w-md px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:pt-5">
      <section className="glass animate-fade-up p-5 text-center sm:p-6">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-light">
          <Rose className="h-8 w-8" />
        </span>
        <p className="eyebrow mt-4">Votre diagnostic avance</p>
        <h1 className="mt-2.5 text-3xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-cream/70">{text}</p>
        <button onClick={onContinue} className="btn-primary mt-6">
          Continuer<ArrowRight className="btn-arrow h-5 w-5" />
        </button>
      </section>
    </main>
  );
}

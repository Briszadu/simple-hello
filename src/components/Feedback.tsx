import { ArrowRight, Sparkle } from "./Icons";

type Props = { title: string; text: string; onContinue: () => void };

export default function Feedback({ title, text, onContinue }: Props) {
  return (
    <main data-quiz-screen="feedback" className="mx-auto flex min-h-[calc(100svh-92px)] w-full max-w-md flex-col justify-center px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
      <section className="glass animate-fade-up p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-light">
          <Sparkle className="h-7 w-7" />
        </span>
        <p className="eyebrow mt-5">Votre diagnostic avance</p>
        <h1 className="mt-3 text-3xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-cream/70">{text}</p>
        <button onClick={onContinue} className="btn-primary mt-7">
          Continuer<ArrowRight className="h-5 w-5" />
        </button>
      </section>
    </main>
  );
}

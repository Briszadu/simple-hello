import { claims, intro, testimonials, MEDIA_BASE } from "@/data/content";
import { ArrowRight, Star } from "./Icons";

export default function Intro({ onStart }: { onStart: () => void }) {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-10">
      <div className="animate-fade-up text-center">
        <p className="eyebrow">✦ {intro.eyebrow} ✦</p>
        <h1 className="mt-5 text-[2.6rem] sm:text-5xl">
          <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent">{intro.titleLead}</span>
          <br />
          {intro.titleTail}
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-cream/70">{intro.sub}</p>
      </div>

      <div className="mt-8 animate-fade-up [animation-delay:120ms]">
        <button onClick={onStart} className="btn-primary animate-glow">
          {intro.cta}
          <ArrowRight className="h-5 w-5" />
        </button>
        <p className="mt-3 text-center text-xs text-cream/50">{intro.meta}</p>
        {claims.enabled && (
          <p className="mt-3 text-center text-xs font-semibold text-gold-light">⭐⭐⭐⭐⭐ {claims.socialProof}</p>
        )}
      </div>

      <section className="mt-auto space-y-3 pt-10" aria-label="Témoignages">
        {testimonials.map((t, i) => (
          <figure key={t.name} style={{ animationDelay: `${240 + i * 100}ms` }} className="glass animate-fade-up p-4">
            <div className="flex items-center gap-3">
              <img src={MEDIA_BASE + t.image} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/40" />
              <div>
                <figcaption className="text-sm font-bold text-cream">{t.name}</figcaption>
                <div className="flex text-gold-light" aria-label={`${t.rating} étoiles sur 5`}>
                  {Array.from({ length: 5 }).map((_, k) => (<Star key={k} filled={k < t.rating} className="h-3.5 w-3.5" />))}
                </div>
              </div>
            </div>
            <blockquote className="mt-3 text-[13.5px] italic leading-relaxed text-cream/70">« {t.text} »</blockquote>
          </figure>
        ))}
      </section>
    </main>
  );
}

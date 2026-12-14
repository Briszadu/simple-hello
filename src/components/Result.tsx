import { useEffect, useRef, useState } from "react";
import {
  TOTAL_POINTS, blockerResult, claims, faq, howItWorks, MEDIA_BASE,
  offer, proofImages, situationResult, testimonials,
} from "@/data/content";
import { getCheckoutUrl } from "@/lib/checkout";
import { ArrowRight, Check, Chevron, Shield, Star } from "./Icons";

type Props = { answers: Record<string, string> };

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={getCheckoutUrl()} className={`btn-primary ${className}`}>
      {children}
      <ArrowRight className="h-5 w-5" />
    </a>
  );
}

export default function Result({ answers }: Props) {
  const offerRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  // Barra fixa no mobile: aparece depois do topo e some quando a oferta está visível
  useEffect(() => {
    const el = offerRef.current;
    if (!el) return;
    let past = false;
    let inView = false;
    const update = () => setShowSticky(past && !inView);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); }, { threshold: 0.15 });
    io.observe(el);
    const onScroll = () => { past = window.scrollY > 420; update(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const situation = situationResult[answers.situation] ?? situationResult.single;
  const blocker = blockerResult[answers.blocker];
  const faqItems = faq.filter((f) => !f.needsClaims || claims.enabled);

  return (
    <main className="mx-auto w-full max-w-md px-5 pb-32 pt-8">
      {/* Perfil */}
      <section className="animate-fade-up text-center">
        <p className="eyebrow">✦ Votre profil est prêt ✦</p>
        <div className="mx-auto mt-5 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-gold/50 bg-gradient-to-b from-wine/30 to-transparent shadow-[0_0_40px_rgba(201,145,42,.18)]">
          <span className="text-2xl" aria-hidden>👑</span>
          <span className="text-2xl font-extrabold tabular-nums text-cream">{TOTAL_POINTS}</span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-gold">points</span>
        </div>
        <h1 className="mt-5 text-[2rem] leading-tight">Voici vos phrases personnalisées</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-cream/75">{situation}</p>
        {blocker && <p className="glass mt-4 p-4 text-left text-sm leading-relaxed text-cream/75">{blocker}</p>}
      </section>

      {/* Como funciona */}
      <section className="mt-12" aria-labelledby="how">
        <h2 id="how" className="text-center text-3xl">Comment ça marche</h2>
        <ol className="mt-6 space-y-3">
          {howItWorks.map((s, i) => (
            <li key={s.title} className="glass flex gap-4 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-wine to-wine-dark text-sm font-extrabold text-white">{i + 1}</span>
              <div>
                <h3 className="font-sans text-[15px] font-bold tracking-normal text-cream">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/65">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Depoimentos */}
      <section className="mt-12" aria-labelledby="temoignages">
        <h2 id="temoignages" className="text-center text-3xl">Témoignages</h2>
        <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {testimonials.map((t) => (
            <figure key={t.name} className="glass w-[82%] max-w-[330px] shrink-0 snap-center p-4">
              <div className="flex items-center gap-3">
                <img src={MEDIA_BASE + t.image} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/40" />
                <div>
                  <figcaption className="text-sm font-bold text-cream">{t.name}</figcaption>
                  <div className="flex text-gold-light" aria-label={`${t.rating} étoiles sur 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (<Star key={i} filled={i < t.rating} className="h-3.5 w-3.5" />))}
                  </div>
                </div>
              </div>
              <blockquote className="mt-3 text-[13.5px] italic leading-relaxed text-cream/70">« {t.text} »</blockquote>
            </figure>
          ))}
        </div>
        <div className="-mx-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {proofImages.map((img, i) => (
            <img key={img} src={MEDIA_BASE + img} alt={`Message de cliente ${i + 1}`} loading="lazy" className="max-h-72 w-auto shrink-0 snap-center rounded-xl border border-white/10 bg-white/5" />
          ))}
        </div>
      </section>

      {/* Oferta */}
      <section ref={offerRef} className="mt-12" aria-labelledby="offre">
        <div className="glass relative overflow-hidden border-gold/40 p-6 text-center">
          <div aria-hidden className="pointer-events-none absolute -top-16 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-wine/30 blur-3xl" />
          <h2 id="offre" className="relative text-[1.7rem]">Obtenez l'accès au programme {offer.name}</h2>
          <p className="relative mt-5 text-sm text-cream/55">
            De <span className="line-through">{offer.originalPrice}</span> pour seulement
          </p>
          <p className="relative mt-1 font-display text-6xl font-bold text-gold-light">{offer.price}</p>
          <p className="relative mt-1 text-xs font-semibold text-cream/60">Vous économisez {offer.saving}</p>
          <div className="relative mt-6">
            <Cta className="animate-glow">Oui ! Je veux activer mon Loop maintenant</Cta>
          </div>
          <p className="relative mt-4 flex items-center justify-center gap-2 text-xs text-cream/60">
            <Shield className="h-4 w-4 text-gold" />
            Garantie {offer.guaranteeDays} jours — remboursement intégral
          </p>
          <ul className="relative mt-5 space-y-2 text-left text-sm text-cream/75">
            {["Accès immédiat par e-mail", "Phrases organisées par situation", "Bonus exclusifs et guide pas-à-pas"].map((b) => (
              <li key={b} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-gold" />{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12" aria-labelledby="faq">
        <h2 id="faq" className="text-center text-3xl">Questions fréquentes</h2>
        <div className="mt-6 space-y-2.5">
          {faqItems.map((f) => (
            <details key={f.q} className="glass group overflow-hidden">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-cream [&::-webkit-details-marker]:hidden">
                {f.q}
                <Chevron className="h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-cream/65">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <Cta>Je veux mes phrases — accès immédiat</Cta>
      </section>

      <footer className="mt-10 text-center text-xs text-cream/35">
        © {new Date().getFullYear()} {offer.name}. Tous droits réservés.
      </footer>

      {/* CTA fixo (mobile) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 px-4 pt-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${showSticky ? "translate-y-0" : "translate-y-full"}`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        aria-hidden={!showSticky}
      >
        <a href={getCheckoutUrl()} tabIndex={showSticky ? 0 : -1} className="btn-primary !min-h-[52px] !py-3">
          Accéder pour {offer.price}
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </main>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import {
  MEDIA_BASE, blockerLabels, faq, modules, offer, phrasePreview,
  situationLabels, styleLabels, testimonials, wishLabels, type Answers,
} from "@/data/content";
import { getCheckoutUrl } from "@/lib/checkout";
import { buildProfile } from "@/lib/profile";
import { ArrowRight, Check, Chevron, Lock, Message, Shield, Rose, Star } from "./Icons";
import ProofCarousel from "./ProofCarousel";

type Props = { answers: Answers; onRestart: () => void };
type LegalKind = "privacy" | "terms" | "support";

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={getCheckoutUrl()} data-checkout-cta="true" className={`btn-primary checkout-cta ${className}`}>
      {children}<ArrowRight className="btn-arrow h-5 w-5" />
    </a>
  );
}

function AppDemo({ answers, situation, plan }: { answers: Answers; situation: string; plan: { day: string; title: string }[] }) {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const screens = ["Accueil", "Ma situation", "Phrase recommandée", "Ses réponses", "Plan 7 jours"];
  const tapPositions = [
    { left: "72%", top: "47%" },
    { left: "74%", top: "76%" },
    { left: "74%", top: "82%" },
    { left: "70%", top: "61%" },
    { left: "74%", top: "82%" },
  ];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % screens.length), 2300);
    return () => window.clearInterval(timer);
  }, [inView, reducedMotion, screens.length]);

  return (
    <div
      ref={rootRef}
      className="mx-auto w-[150px] rounded-[1.7rem] border border-white/20 bg-black p-2 shadow-[0_18px_45px_rgba(0,0,0,.55)]"
      role="img"
      aria-label="Démonstration animée de l’espace Phrases de l’Obsession : situation, phrase recommandée, réponses possibles et plan de 7 jours"
    >
      <div className="relative flex h-[330px] flex-col overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-[#1a0710] to-night px-3 py-4" aria-hidden>
        <div className="mx-auto mb-3 h-1 w-10 shrink-0 rounded-full bg-white/20" />
        <div key={step} className="app-demo-screen flex min-h-0 flex-1 flex-col">
          {step === 0 && (
            <>
              <div className="flex items-center justify-between">
                <p className="text-[8px] font-bold uppercase tracking-[.18em] text-gold">Votre espace</p>
                <Rose className="rose-pulse h-5 w-5 text-gold-light" />
              </div>
              <p className="mt-2 font-display text-[1.15rem] font-bold leading-tight text-cream">Phrases de l’Obsession</p>
              <p className="mt-1 text-[9px] leading-relaxed text-cream/55">Votre diagnostic est prêt.</p>
              <div className="mt-4 space-y-2">
                {["Ma situation", "Ses réponses", "Plan 7 jours"].map((item, index) => (
                  <div key={item} className={`rounded-lg border px-2 py-2 text-[10px] font-semibold ${index === 0 ? "border-gold/60 bg-gold/10 text-gold-light" : "border-white/10 bg-white/[0.06] text-cream/80"}`}>{item}</div>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <p className="text-[8px] font-bold uppercase tracking-[.18em] text-gold">Ma situation</p>
              <p className="mt-2 font-display text-lg font-bold leading-tight text-cream">{situationLabels[situation]}</p>
              <div className="app-demo-message mt-4 rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gold">Blocage</p>
                <p className="mt-1 text-[10px] leading-relaxed text-cream/80">{blockerLabels[answers.blocker] || "Trouver les bons mots"}</p>
              </div>
              <div className="app-demo-message mt-2 rounded-xl border border-white/10 bg-white/[0.06] p-2.5 [animation-delay:160ms]">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gold">Objectif</p>
                <p className="mt-1 text-[10px] leading-relaxed text-cream/80">{wishLabels[answers.wish] || "Retrouver une dynamique plus juste"}</p>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <p className="text-[8px] font-bold uppercase tracking-[.18em] text-gold">Phrase recommandée</p>
              <div className="app-demo-message mt-4 rounded-2xl rounded-br-md bg-gradient-to-br from-wine to-wine-dark p-3 text-[10.5px] italic leading-relaxed text-white shadow-[0_10px_28px_rgba(200,16,46,.35)]">
                {phrasePreview[situation]}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[9px] font-semibold text-cream/60">
                <Rose className="h-4 w-4 text-gold" /> Ton : {styleLabels[answers.style] || "naturel et juste"}
              </p>
              <div className="mt-3 rounded-xl border border-gold/25 bg-gold/[0.07] p-2.5 text-[9.5px] leading-relaxed text-cream/70">
                Timing et réponse de suivi inclus dans le programme.
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <p className="text-[8px] font-bold uppercase tracking-[.18em] text-gold">Ses réponses</p>
              <div className="app-demo-message mt-4 max-w-[92%] rounded-2xl rounded-bl-md bg-white/[0.09] p-3 text-[10.5px] leading-relaxed text-cream/90">
                On verra cette semaine.
              </div>
              <div className="mt-4 space-y-2">
                {["Il se rapproche", "Il reste vague", "Il met du temps"].map((item, index) => (
                  <div key={item} className={`app-demo-message rounded-full border px-2.5 py-2 text-center text-[9.5px] font-bold ${index === 1 ? "border-gold/70 bg-gold/10 text-gold-light" : "border-white/10 bg-white/[0.05] text-cream/65"}`} style={{ animationDelay: `${index * 140}ms` }}>{item}</div>
                ))}
              </div>
              <p className="mt-3 text-[9px] leading-relaxed text-cream/55">Choisissez sa réaction, puis la réponse adaptée.</p>
            </>
          )}
          {step === 4 && (
            <>
              <p className="text-[8px] font-bold uppercase tracking-[.18em] text-gold">Plan 7 jours</p>
              <p className="mt-2 font-display text-lg font-bold leading-tight text-cream">Avancer sans pression</p>
              <div className="mt-4 space-y-2">
                {plan.slice(0, 3).map((item, index) => (
                  <div key={item.day} className="app-demo-message flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-2.5" style={{ animationDelay: `${index * 150}ms` }}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-wine to-wine-dark text-[8px] font-extrabold text-white">{item.day.replace("Jour ", "J")}</span>
                    <span className="text-[9.5px] font-semibold leading-tight text-cream/85">{item.title}</span>
                    {index === 0 && <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-gold" />}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-3 shrink-0">
          <div className="btn-primary !min-h-[38px] !px-3 !py-2 !text-[10px]">
            {step === 0 ? "Commencer" : step === 1 ? "Voir ma phrase" : step === 2 ? "Voir les réponses" : step === 3 ? "Voir mon plan" : "Commencer"}
            <ArrowRight className="btn-arrow h-3.5 w-3.5" />
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="app-demo-progress h-full rounded-full bg-gradient-to-r from-wine to-gold" style={{ width: `${((step + 1) / screens.length) * 100}%` }} />
          </div>
          <div className="mt-2 flex justify-center gap-1.5">
            {screens.map((screen, index) => (
              <span key={screen} className={`h-1.5 rounded-full transition-all duration-300 ${index === step ? "w-4 bg-gold" : "w-1.5 bg-white/25"}`} />
            ))}
          </div>
        </div>

        {!reducedMotion && (
          <span
            key={`tap-${step}`}
            className="app-demo-tap pointer-events-none absolute z-10 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold-light/80 bg-gold/15"
            style={tapPositions[step]}
          />
        )}
      </div>
    </div>
  );
}

function LeadCapture({ answers }: { answers: Answers }) {
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined;
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (!endpoint) return null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!consent || status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent: true, answers, source: "phrases-quiz-v2" }),
      });
      if (!response.ok) throw new Error("lead endpoint error");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="glass mt-10 p-5" aria-labelledby="lead-title">
      <h2 id="lead-title" className="text-2xl">Recevoir mon profil par e-mail</h2>
      <p className="mt-2 text-sm leading-relaxed text-cream/65">Optionnel. Nous vous enverrons un résumé de votre diagnostic et des conseils pour commencer.</p>
      {status === "sent" ? (
        <p className="mt-4 flex gap-2 text-sm font-semibold text-gold-light"><Check className="h-5 w-5" /> Votre demande a bien été enregistrée.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <label className="block text-sm font-semibold text-cream" htmlFor="lead-email">Adresse e-mail</label>
          <input id="lead-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.fr" className="min-h-[52px] w-full rounded-xl border border-white/15 bg-black/30 px-4 text-cream placeholder:text-cream/35" />
          <label className="flex items-start gap-3 text-[13px] leading-relaxed text-cream/65">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-[#C9912A]" />
            J’accepte de recevoir mon profil et des conseils par e-mail. Je peux me désinscrire à tout moment.
          </label>
          <button type="submit" disabled={!consent || status === "sending"} className="btn-primary disabled:opacity-50">
            {status === "sending" ? "Envoi…" : "Recevoir mon profil"}
          </button>
          {status === "error" && <p role="alert" className="text-sm text-red-300">L’envoi a échoué. Vérifiez votre adresse puis réessayez.</p>}
        </form>
      )}
    </section>
  );
}

function LegalModal({ kind, onClose }: { kind: LegalKind; onClose: () => void }) {
  const content = {
    privacy: {
      title: "Confidentialité",
      paragraphs: [
        "Vos réponses au quiz sont conservées dans le stockage de session de votre navigateur afin de vous permettre de reprendre le diagnostic pendant votre visite. Elles ne sont pas vendues.",
        "Ce site utilise des outils de mesure d’audience et de publicité de tiers, notamment via le script de suivi installé sur la page. Ces prestataires peuvent déposer ou lire des identifiants conformément à leurs propres politiques et aux réglages de votre navigateur.",
        "Si un formulaire e-mail est affiché et que vous choisissez de l’utiliser, votre adresse et vos réponses sont transmises uniquement après votre consentement explicite, pour vous envoyer le contenu demandé. Vous pouvez demander l’accès, la rectification ou la suppression de vos données via le canal de support indiqué après achat ou dans l’e-mail reçu.",
      ],
    },
    terms: {
      title: "Conditions",
      paragraphs: [
        "Phrases de l’Obsession est un programme éducatif numérique sur la communication relationnelle. Il ne constitue ni une thérapie, ni un avis médical ou psychologique, et ne garantit aucun résultat dans une relation.",
        "Le prix, les moyens de paiement, les conditions d’accès et la garantie de 7 jours applicables sont ceux affichés sur la page de paiement Hotmart au moment de l’achat. L’accès est personnel et envoyé par e-mail après confirmation du paiement.",
        "Vous restez responsable de vos messages et de vos décisions. Respectez toujours vos limites, celles de l’autre personne et la loi applicable.",
      ],
    },
    support: {
      title: "Support",
      paragraphs: [
        "Pour une question sur votre achat, votre accès ou un remboursement, utilisez le lien d’assistance présent dans l’e-mail de confirmation Hotmart ou dans votre espace acheteur Hotmart. Conservez votre e-mail d’achat et la référence de transaction pour faciliter le traitement.",
        "Pour une question sur le contenu du programme, répondez à l’e-mail de livraison de vos accès. Ne transmettez jamais votre mot de passe ou vos coordonnées bancaires par message.",
      ],
    },
  }[kind];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:justify-center" role="presentation" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="legal-title" className="glass max-h-[86svh] w-full max-w-md overflow-y-auto bg-night p-6" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <h2 id="legal-title" className="text-3xl">{content.title}</h2>
          <button onClick={onClose} aria-label="Fermer" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-2xl leading-none text-cream/75">×</button>
        </div>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-cream/70">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
    </div>
  );
}

export default function Result({ answers, onRestart }: Props) {
  const offerRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const [legal, setLegal] = useState<LegalKind | null>(null);
  const profile = useMemo(() => buildProfile(answers), [answers]);
  const situation = answers.situation || "distant";

  useEffect(() => {
    const element = offerRef.current;
    if (!element) return;
    let past = false;
    let inView = false;
    const update = () => setShowSticky(past && !inView);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: 0.12 });
    observer.observe(element);
    const onScroll = () => { past = window.scrollY > 520; update(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <main data-quiz-screen="result" className="mx-auto w-full max-w-md px-5 pb-32 pt-8">
      <section className="animate-fade-up text-center">
        <p className="eyebrow">Votre diagnostic personnalisé</p>
        <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gradient-to-b from-wine/35 to-transparent text-gold-light shadow-[0_0_40px_rgba(201,145,42,.18)]">
          <Rose className="h-9 w-9" />
        </div>
        <h1 className="mt-5 text-[2.15rem] leading-tight">Profil : {profile.archetype}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-cream/75">{profile.summary}</p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-left text-[13px]">
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Situation</span>{situationLabels[situation]}</div>
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Objectif</span>{wishLabels[answers.wish] || "Retrouver une dynamique plus juste"}</div>
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Blocage</span>{blockerLabels[answers.blocker] || "Trouver les bons mots"}</div>
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Ton recommandé</span>{styleLabels[answers.style] || "naturel et juste"}</div>
        </div>
      </section>

      <section className="glass mt-8 p-5" aria-labelledby="metrics">
        <h2 id="metrics" className="text-2xl">Votre tableau de bord</h2>
        <div className="mt-5 space-y-5">
          {profile.metrics.map((metric, index) => (
            <div key={metric.label}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-sans text-sm font-bold tracking-normal text-cream">{metric.label}</h3>
                <span className="font-display text-2xl font-bold text-gold-light">{metric.value}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={metric.value} aria-label={metric.label}>
                <div className="metric-bar h-full rounded-full bg-gradient-to-r from-wine to-gold" style={{ width: `${metric.value}%`, animationDelay: `${index * 120}ms` }} />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-cream/50">{metric.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="phrase-preview">
        <h2 id="phrase-preview" className="text-center text-3xl">Votre première phrase</h2>
        <div className="glass mt-5 p-5">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-gold"><Message className="h-4 w-4" /> Aperçu adapté à votre situation</p>
          <blockquote className="mt-4 font-display text-[1.45rem] italic leading-snug text-cream">{phrasePreview[situation]}</blockquote>
          <div className="mt-5 space-y-2" aria-label="Contenu débloqué dans le programme">
            {["La phrase de relance si sa réponse reste vague", "La réponse à envoyer s’il se rapproche", "Le message à éviter dans votre situation"].map((item) => (
              <p key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-cream/60">
                <Lock className="h-4 w-4 shrink-0 text-gold" /><span className="select-none blur-[1.5px]">{item}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="plan">
        <h2 id="plan" className="text-center text-3xl">Votre plan de 7 jours</h2>
        <ol className="mt-6 space-y-3">
          {profile.plan.map((step) => (
            <li key={step.day} className="glass flex gap-4 p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-wine to-wine-dark text-[11px] font-extrabold uppercase text-white">{step.day.replace("Jour ", "J")}</span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-gold">{step.day}</p>
                <h3 className="mt-1 font-sans text-[15px] font-bold tracking-normal text-cream">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/65">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="programme">
        <h2 id="programme" className="text-center text-3xl">Dans le programme</h2>
        <div className="mt-6 grid grid-cols-[150px_1fr] items-center gap-3">
          <AppDemo answers={answers} situation={situation} plan={profile.plan} />
          <ul className="space-y-3">
            {modules.slice(0, 3).map((module) => (
              <li key={module.title} className="text-sm leading-relaxed text-cream/70">
                <strong className="block text-cream">{module.title}</strong>{module.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {modules.slice(3).map((module) => (
            <article key={module.title} className="glass p-4">
              <h3 className="font-sans text-[15px] font-bold tracking-normal text-cream">{module.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-cream/65">{module.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="temoignages">
        <h2 id="temoignages" className="text-center text-3xl">Retours de clientes</h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-xs leading-relaxed text-cream/50">Expériences individuelles présentées à titre d’exemple. Elles ne garantissent pas un résultat identique.</p>
        <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="glass w-[82%] max-w-[330px] shrink-0 snap-center p-4">
              <div className="flex items-center gap-3">
                <img src={MEDIA_BASE + testimonial.image} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/40" />
                <div>
                  <figcaption className="text-sm font-bold text-cream">{testimonial.name}</figcaption>
                  <div className="flex text-gold-light" aria-label={`${testimonial.rating} étoiles sur 5`}>
                    {Array.from({ length: 5 }).map((_, index) => <Star key={index} filled={index < testimonial.rating} className="h-3.5 w-3.5" />)}
                  </div>
                </div>
              </div>
              <blockquote className="mt-3 text-[13.5px] italic leading-relaxed text-cream/70">« {testimonial.text} »</blockquote>
            </figure>
          ))}
        </div>
        <ProofCarousel />
      </section>

      <LeadCapture answers={answers} />

      <section ref={offerRef} className="mt-12" aria-labelledby="offre">
        <div className="glass relative overflow-hidden border-gold/40 p-6 text-center">
          <div aria-hidden className="pointer-events-none absolute -top-16 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-wine/30 blur-3xl" />
          <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-gradient-to-b from-wine/35 to-transparent text-gold-light shadow-[0_0_38px_rgba(201,145,42,.2)]" aria-hidden>
            <Rose className="rose-pulse h-9 w-9" />
          </div>
          <p className="eyebrow relative mt-4">Accès immédiat</p>
          <h2 id="offre" className="relative mt-3 text-[1.8rem]">Obtenez le programme {offer.name}</h2>
          <p className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cream/65">Phrases par situation, réponses selon sa réaction, timing, erreurs à éviter et plan d’application sur 7 jours.</p>
          <p className="relative mt-6 font-display text-6xl font-bold text-gold-light">{offer.price}</p>
          <p className="relative mt-1 text-xs font-semibold uppercase tracking-[.14em] text-cream/55">Paiement unique · accès par e-mail</p>
          <div className="relative mt-6"><Cta className="btn-primary--hero">Je veux mes phrases — accès immédiat</Cta></div>
          <p className="relative mt-4 flex items-center justify-center gap-2 text-xs leading-relaxed text-cream/65">
            <Shield className="h-4 w-4 shrink-0 text-gold" /> Garantie {offer.guaranteeDays} jours selon les conditions Hotmart
          </p>
          <ul className="relative mt-5 space-y-2 text-left text-sm text-cream/75">
            {["Checkout sécurisé hébergé par Hotmart", "Moyens de paiement affichés selon votre pays", "Programme éducatif, sans promesse de résultat garanti"].map((item) => (
              <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="faq">
        <h2 id="faq" className="text-center text-3xl">Questions fréquentes</h2>
        <div className="mt-6 space-y-2.5">
          {faq.map((item) => (
            <details key={item.q} className="glass group overflow-hidden">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-cream [&::-webkit-details-marker]:hidden">
                {item.q}<Chevron className="h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-cream/65">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10"><Cta>Accéder pour {offer.price}</Cta></section>

      <footer className="mt-12 border-t border-white/10 pt-6 text-center text-xs leading-relaxed text-cream/45">
        <p className="font-semibold text-cream/65">{offer.name}</p>
        <p className="mx-auto mt-2 max-w-sm">Contenu éducatif sur la communication relationnelle. Il ne remplace pas un accompagnement thérapeutique et ne garantit aucun résultat.</p>
        <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Informations légales">
          <button onClick={() => setLegal("privacy")} className="min-h-[44px] font-semibold text-cream/65 underline-offset-4 hover:underline">Confidentialité</button>
          <button onClick={() => setLegal("terms")} className="min-h-[44px] font-semibold text-cream/65 underline-offset-4 hover:underline">Conditions</button>
          <button onClick={() => setLegal("support")} className="min-h-[44px] font-semibold text-cream/65 underline-offset-4 hover:underline">Support</button>
          <button onClick={onRestart} className="min-h-[44px] font-semibold text-cream/65 underline-offset-4 hover:underline">Refaire le quiz</button>
        </nav>
        <p className="mt-3">© {new Date().getFullYear()} {offer.name}. Tous droits réservés.</p>
      </footer>

      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 px-4 pt-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${showSticky ? "translate-y-0" : "translate-y-full"}`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        aria-hidden={!showSticky}
      >
        <a href={getCheckoutUrl()} tabIndex={showSticky ? 0 : -1} data-checkout-cta="true" className="btn-primary checkout-cta !min-h-[52px] !py-3">
          Accéder pour {offer.price}<ArrowRight className="btn-arrow h-5 w-5" />
        </a>
      </div>

      {legal && <LegalModal kind={legal} onClose={() => setLegal(null)} />}
    </main>
  );
}

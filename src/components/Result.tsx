import { useEffect, useMemo, useRef, useState } from "react";
import {
  MEDIA_BASE, blockerLabels, faq, modules, offer, phrasePreview,
  situationLabels, styleLabels, testimonials, wishLabels, type Answers,
} from "@/data/content";
import { getCheckoutUrl } from "@/lib/checkout";
import { buildProfile } from "@/lib/profile";
import { ArrowRight, Check, Chevron, Lock, Message, Shield, Rose, Star, Unlock } from "./Icons";
import ProofCarousel from "./ProofCarousel";

type Props = { answers: Answers; onRestart: () => void };
type LegalKind = "privacy" | "terms" | "support";

function emitCheckoutClick() {
  window.dispatchEvent(new CustomEvent("quiz:funnel", { detail: { name: "checkout_click" } }));
}

function Cta({ children, className = "", ariaLabel }: { children: React.ReactNode; className?: string; ariaLabel?: string }) {
  return (
    <a href={getCheckoutUrl()} onClick={emitCheckoutClick} data-checkout-cta="true" aria-label={ariaLabel} className={`btn-primary checkout-cta ${className}`}>
      {children}<ArrowRight className="btn-arrow h-5 w-5 shrink-0" />
    </a>
  );
}

function PriceCtaLabel() {
  return (
    <span aria-hidden="true" className="inline-flex items-baseline justify-center gap-2 whitespace-nowrap">
      <span>Accéder pour</span>
      <s className="text-[13px] font-semibold text-white/55 decoration-white/45 decoration-2">{offer.anchorPrice}</s>
      <span>{offer.price}</span>
    </span>
  );
}

function AppDemo({ answers, situation, plan }: { answers: Answers; situation: string; plan: { day: string; title: string }[] }) {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const screens = [
    {
      eyebrow: "Pour toi · Le Code",
      title: "Ta phrase du moment",
      body: phrasePreview[situation],
      note: "✕ passer · ★ garder · ♥ copier",
      button: "Voir le mode SOS",
    },
    {
      eyebrow: "Mode SOS",
      title: "Tu es sur le point de lui écrire ?",
      body: "Respire 30 secondes. L'application choisit les bons mots selon ton humeur et sa phase.",
      note: "Ne relance jamais sous l'impulsion.",
      button: "Voir le plan",
    },
    {
      eyebrow: "Plan 7 jours · 3 phases",
      title: "Récupération → Réattraction",
      body: plan[0]?.title || "Poser les bases",
      note: "4 techniques nommées, un pas simple chaque jour.",
      button: "Recommencer",
    },
  ];
  const screen = screens[step];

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
    const timer = window.setInterval(() => setStep((current) => (current + 1) % screens.length), 3000);
    return () => window.clearInterval(timer);
  }, [inView, reducedMotion, screens.length]);

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[280px]">
      <div
        className="relative mx-auto w-full rounded-[3rem] bg-gradient-to-b from-[#4a4a52] via-[#1c1c22] to-[#3a3a42] p-[10px] shadow-[0_30px_70px_rgba(0,0,0,.65),inset_0_1px_1px_rgba(255,255,255,.35)]"
        role="img"
        aria-label="Aperçu de l’application : deck de phrases, mode SOS et plan de 7 jours"
      >
        <div aria-hidden className="absolute -left-[2px] top-28 h-10 w-[3px] rounded-l bg-[#55555f]" />
        <div aria-hidden className="absolute -left-[2px] top-44 h-14 w-[3px] rounded-l bg-[#55555f]" />
        <div aria-hidden className="absolute -right-[2px] top-36 h-16 w-[3px] rounded-r bg-[#55555f]" />
        <div className="relative flex h-[520px] flex-col overflow-hidden rounded-[2.55rem] bg-[#0b0b10]">
          <div aria-hidden className="absolute left-1/2 top-2 z-20 h-[26px] w-24 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/5">
            <span className="absolute right-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#1d2a4a]" />
          </div>
          <div aria-hidden className="flex items-center justify-between px-7 pt-3 text-[11px] font-semibold text-white">
            <span>21:47</span>
            <span className="flex items-center gap-1.5">
              <span className="flex items-end gap-[2px]"><i className="block h-1.5 w-[3px] rounded bg-white" /><i className="block h-2 w-[3px] rounded bg-white" /><i className="block h-2.5 w-[3px] rounded bg-white" /><i className="block h-3 w-[3px] rounded bg-white/40" /></span>
              <span className="ml-1 flex h-[11px] w-6 items-center rounded-[3px] border border-white/50 p-[2px]"><span className="h-full w-3/4 rounded-[1px] bg-white" /></span>
            </span>
          </div>

          <div key={step} className="app-demo-screen flex min-h-0 flex-1 flex-col bg-[#170a0e] px-3 pb-3 pt-2" aria-hidden>
            <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-cream/55">
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-white">Pour toi</span><span>Urgence</span><span>Plan 7j</span><span className="text-gold">⚡</span>
            </div>
            <div className="relative mt-3 flex-1 overflow-hidden rounded-[24px] border border-white/10">
              <img src={`/images/step-${step === 0 ? 1 : step === 1 ? 8 : 14}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#3d0d1d]/35 via-[#170a0e]/35 to-black/90" />
              <div className="relative flex h-full flex-col p-4">
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-black/55 px-2 py-1 text-[8px] font-extrabold uppercase tracking-wider text-white">{screen.eyebrow}</span>
                  <span className="rounded-full bg-black/55 px-2 py-1 text-[8px] font-extrabold uppercase tracking-wider text-gold-light">Le Code</span>
                </div>
                <div className="mt-auto">
                  <p className="font-display text-[1.25rem] font-bold leading-tight text-white">{screen.title}</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/90">{screen.body}</p>
                  <p className="mt-2 text-[10px] leading-relaxed text-cream/65">{screen.note}</p>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-rose-300">✕</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sky-400">★</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-emerald-400">♥</span>
            </div>
            <p className="mt-1.5 text-center text-[9px] text-cream/50">✕ passer · ★ garder · ♥ copier la phrase</p>
            <div className="mt-2 flex items-center justify-between rounded-full border border-white/10 bg-black/35 px-2 py-1.5 text-[8px] font-bold text-cream/60">
              <span className="rounded-full bg-wine px-2 py-1 text-white">Accueil</span><span>⚡ SOS</span><span>★ Phrases</span><span>Simuler</span><span>Plan</span><span>Journal</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2" aria-hidden>
        {screens.map((item, index) => (
          <span
            key={item.eyebrow}
            className={`h-1.5 rounded-full transition-all duration-300 ${index === step ? "w-5 bg-gold" : "w-1.5 bg-white/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

function MiniVsl() {
  const [showCta, setShowCta] = useState(false);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    void v.play();
    setStarted(true);
  };
  return (
    <section className="mt-8" aria-labelledby="mini-vsl">
      <p className="eyebrow text-center">Avant de lui écrire</p>
      <h2 id="mini-vsl" className="mt-3 text-center text-3xl">Écoute ceci, 60 secondes</h2>
      <div className="relative mx-auto mt-6 w-full max-w-[320px] overflow-hidden rounded-[28px] border border-gold/30 shadow-[0_25px_60px_rgba(0,0,0,.55)]">
        <video
          ref={videoRef}
          className="aspect-[9/16] w-full bg-black object-cover"
          src="/video/mini-vsl-especialista-9x16.mp4"
          poster="/video/mini-vsl-poster-v3.jpg"
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
            if (v.currentTime >= 52) setShowCta(true);
          }}
          onEnded={() => setShowCta(true)}
        />
        {!started && (
          <button type="button" onClick={start} className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/35 text-cream" aria-label="Lire la vidéo avec le son">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-3xl text-black shadow-[0_0_40px_rgba(212,175,55,.55)]">▶</span>
            <span className="rounded-full bg-black/70 px-4 py-2 text-sm font-semibold">🔊 Touche pour activer le son</span>
          </button>
        )}
        <div className="absolute bottom-0 left-0 h-1.5 bg-gold transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>
      <div className={`mx-auto mt-5 max-w-[320px] transition-all duration-700 ${showCta ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
        <Cta>Accéder au code maintenant</Cta>
        <p className="mt-2 text-center text-xs text-cream/60">{offer.anchorPrice} → {offer.price} · garantie {offer.guaranteeDays} jours</p>
      </div>
    </section>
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
      <p className="mt-2 text-sm leading-relaxed text-cream/65">Optionnel. Nous t’enverrons un résumé de ton diagnostic et des conseils pour commencer.</p>
      {status === "sent" ? (
        <p className="mt-4 flex gap-2 text-sm font-semibold text-gold-light"><Check className="h-5 w-5" /> Ta demande a bien été enregistrée.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <label className="block text-sm font-semibold text-cream" htmlFor="lead-email">Adresse e-mail</label>
          <input id="lead-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="toi@exemple.fr" className="min-h-[52px] w-full rounded-xl border border-white/15 bg-black/30 px-4 text-cream placeholder:text-cream/35" />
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
        "Le prix, les moyens de paiement, les conditions d’accès et la garantie de 180 jours applicable sont ceux affichés sur la page de paiement sécurisée au moment de l’achat. L’accès est personnel et envoyé par e-mail après confirmation du paiement.",
        "Vous restez responsable de vos messages et de vos décisions. Respectez toujours vos limites, celles de l’autre personne et la loi applicable.",
      ],
    },
    support: {
      title: "Support",
      paragraphs: [
        "Pour une question sur votre achat, votre accès ou un remboursement, utilisez le lien d’assistance présent dans l’e-mail de confirmation ou dans ton espace acheteuse. Conservez votre e-mail d’achat et la référence de transaction pour faciliter le traitement.",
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
    const update = () => setShowSticky((current) => { const next = past && !inView; return current === next ? current : next; });
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: 0.12 });
    observer.observe(element);
    const onScroll = () => { past = window.scrollY > 520; update(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <main data-quiz-screen="result" className={`mx-auto w-full max-w-md px-5 pb-[calc(7rem+env(safe-area-inset-bottom))] transition-[padding] duration-300 ${showSticky ? "pt-[7.5rem]" : "pt-8"}`}>
      <section className="animate-fade-up text-center">
        <p className="eyebrow">{answers.name ? `Diagnostic personnalisé de ${answers.name}` : "Ton diagnostic personnalisé"}</p>
        <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gradient-to-b from-wine/35 to-transparent text-gold-light shadow-[0_0_40px_rgba(201,145,42,.18)]">
          <Rose className="h-9 w-9" />
        </div>
        <h1 className="mt-5 text-[2.15rem] leading-tight">Il peut regretter, penser à toi sans arrêt et revenir de lui-même</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-cream/75">Son silence ne veut pas dire que tout est fini. Il existe un code de phrases et de techniques psychologiques pour inverser la dynamique : il regrette, il pense à toi, il revient — sans que tu supplies, sans te changer, en quelques jours.</p>
        <p className="mt-5 text-center text-[15px] font-bold leading-relaxed text-cream"><span className="text-wine underline">LE CODE</span> : 3 phases, 4 techniques nommées et une application qui te dit exactement quoi envoyer, quand l'envoyer et quoi répondre ensuite.</p>
        <p className="mt-4 font-display text-xl font-bold text-gold-light">Profil : {profile.archetype}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-cream/75">{profile.summary}</p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-left text-[13px]">
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Situation</span>{situationLabels[situation]}</div>
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Objectif</span>{wishLabels[answers.wish] || "Retrouver une dynamique plus juste"}</div>
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Blocage</span>{blockerLabels[answers.blocker] || "Trouver les bons mots"}</div>
          <div className="glass p-3"><span className="block text-[10px] font-bold uppercase tracking-wider text-gold">Ton recommandé</span>{styleLabels[answers.style] || "naturel et juste"}</div>
        </div>
      </section>

      <section className="glass mt-8 p-5" aria-labelledby="metrics">
        <h2 id="metrics" className="text-2xl">Ton tableau de bord</h2>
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

      <MiniVsl />

      <section className="mt-8" aria-labelledby="phrase-preview">
        <h2 id="phrase-preview" className="text-center text-3xl">Ta première phrase</h2>
        <div className="glass mt-5 p-5">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-gold"><Message className="h-4 w-4" /> Aperçu adapté à ta situation</p>
          <blockquote className="mt-4 font-display text-[1.45rem] italic leading-snug text-cream">{phrasePreview[situation]}</blockquote>
          <div className="relative mt-5">
            <div className="space-y-2" aria-label="Contenu débloqué dans le programme">
              {["La phrase de relance si sa réponse reste vague", "La réponse à envoyer s’il se rapproche", "Les 6 phrases interdites dans ta situation"].map((item) => (
                <p key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-cream/60">
                  <Lock className="h-4 w-4 shrink-0 text-gold" /><span className="select-none blur-[1.5px]">{item}</span>
                </p>
              ))}
            </div>
            <a
              href={getCheckoutUrl()}
              onClick={emitCheckoutClick}
              data-checkout-cta="true"
              className="locked-phrases-cta checkout-cta !px-3.5 !py-2.5"
              aria-label={`Débloquer le Code + l'application pour ${offer.price}, ancien prix ${offer.anchorPrice}`}
            >
              <span aria-hidden="true" className="flex flex-col items-center gap-1 leading-none">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Unlock className="h-4 w-4 shrink-0 text-gold-light" />
                  <span>Débloquer le Code + l'application</span>
                </span>
                <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                  <s className="text-[11px] font-semibold text-cream/50 decoration-cream/40 decoration-2">{offer.anchorPrice}</s>
                  <span className="text-[14px] text-gold-light">{offer.price}</span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="app-apercu">
        <p className="eyebrow text-center">Voici ton application</p>
        <h2 id="app-apercu" className="mt-3 text-center text-3xl">Le Code, dans ta poche</h2>
        <div className="mt-7">
          <AppDemo answers={answers} situation={situation} plan={profile.plan} />
        </div>
      </section>

      <section className="glass mt-10 border-gold/35 p-5" aria-labelledby="offre-resume">
        <p className="eyebrow text-center">Ce que tu reçois immédiatement</p>
        <h2 id="offre-resume" className="mt-3 text-center text-2xl">Le Code de la Reconquête + application complète</h2>
        <ul className="mt-4 space-y-2 text-sm text-cream/75">
          {["3 phases : Récupération, Réallumage, Réattraction", "4 techniques : Message restaurateur, Technique Alpha, les 6 phrases interdites, Mystère irrésistible", "Application avec mode SOS, simulateur, plan de 7 jours et journal — accès immédiat par e-mail"].map((item) => (
            <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{item}</li>
          ))}
        </ul>
        <div className="mt-5 flex items-baseline justify-center gap-3">
          <s className="font-display text-lg font-semibold text-cream/40 decoration-cream/35 decoration-2">{offer.anchorPrice}</s>
          <p className="font-display text-4xl font-bold text-gold-light">{offer.price}</p>
        </div>
        <p className="mt-1 text-center text-xs font-semibold uppercase tracking-[.14em] text-cream/55">Paiement unique · accès par e-mail</p>
        <div className="mt-5"><Cta>Je veux le Code et l'application — accès immédiat</Cta></div>
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs leading-relaxed text-cream/70">
          <Shield className="h-4 w-4 shrink-0 text-gold" /> Garantie {offer.guaranteeDays} jours sans risque
        </p>
      </section>

      <section className="mt-12" aria-labelledby="plan">
        <h2 id="plan" className="text-center text-3xl">Ton plan de 7 jours</h2>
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
        <h2 id="programme" className="text-center text-3xl">Dans l'application</h2>
        <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-relaxed text-cream/60">
          Un espace simple pour savoir quoi écrire, quand l’envoyer et comment répondre.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {modules.map((module) => (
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

      <section ref={offerRef} className="mt-12" aria-labelledby="offre">
        <div className="glass relative overflow-hidden border-gold/40 p-6 text-center">
          <div aria-hidden className="pointer-events-none absolute -top-16 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-wine/30 blur-3xl" />
          <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-gradient-to-b from-wine/35 to-transparent text-gold-light shadow-[0_0_38px_rgba(201,145,42,.2)]" aria-hidden>
            <Rose className="rose-pulse h-9 w-9" />
          </div>
          <p className="eyebrow relative mt-4">Accès immédiat</p>
          <h2 id="offre" className="relative mt-3 text-[1.8rem]">Obtiens le Code et l'application {offer.name}</h2>
          <p className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cream/65">Phrases par situation, réponses selon sa réaction, timing, erreurs à éviter et plan d’application sur 7 jours.</p>
          <div className="relative mt-6 flex items-baseline justify-center gap-3">
            <s className="font-display text-xl font-semibold text-cream/40 decoration-cream/35 decoration-2" aria-label={`Ancien prix ${offer.anchorPrice}`}>{offer.anchorPrice}</s>
            <p className="font-display text-6xl font-bold text-gold-light">{offer.price}</p>
          </div>
          <p className="relative mt-1 text-xs font-semibold uppercase tracking-[.14em] text-cream/55">Paiement unique · accès par e-mail</p>
          <div className="relative mt-6"><Cta className="btn-primary--hero">Je veux le Code et l'application — accès immédiat</Cta></div>
          <p className="relative mt-4 flex items-center justify-center gap-2 text-xs leading-relaxed text-cream/65">
            <Shield className="h-4 w-4 shrink-0 text-gold" /> Garantie {offer.guaranteeDays} jours sans risque
          </p>
          <ul className="relative mt-5 space-y-2 text-left text-sm text-cream/75">
            {["Paiement 100% sécurisé", "Moyens de paiement affichés selon ton pays", "Programme éducatif, sans promesse de résultat garanti"].map((item) => (
              <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <LeadCapture answers={answers} />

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

      <section className="mt-10">
        <Cta className="!px-4" ariaLabel={`Accéder pour ${offer.price}, ancien prix ${offer.anchorPrice}`}>
          <PriceCtaLabel />
        </Cta>
      </section>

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
        className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/92 px-4 pb-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${showSticky ? "translate-y-0" : "-translate-y-full"}`}
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
        aria-hidden={!showSticky}
      >
        <a href={getCheckoutUrl()} onClick={emitCheckoutClick} tabIndex={showSticky ? 0 : -1} data-checkout-cta="true" aria-label={`Accéder pour ${offer.price}, ancien prix ${offer.anchorPrice}`} className="btn-primary checkout-cta mx-auto !min-h-[50px] max-w-md !px-4 !py-3">
          <PriceCtaLabel /><ArrowRight className="btn-arrow h-5 w-5 shrink-0" />
        </a>
      </div>

      {legal && <LegalModal kind={legal} onClose={() => setLegal(null)} />}
    </main>
  );
}

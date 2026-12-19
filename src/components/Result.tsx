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
            if (v.currentTime >= 52) { setShowCta(true); window.dispatchEvent(new Event("mini-vsl-cta")); }
          }}
          onEnded={() => { setShowCta(true); window.dispatchEvent(new Event("mini-vsl-cta")); }}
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
  const vslCtaRef = useRef(false);
  const [showSticky, setShowSticky] = useState(false);
  const [vslCta, setVslCta] = useState(false);
  const [legal, setLegal] = useState<LegalKind | null>(null);
  const profile = useMemo(() => buildProfile(answers), [answers]);
  const situation = answers.situation || "distant";

  useEffect(() => {
    const element = offerRef.current;
    if (!element) return;
    let past = false;
    let inView = false;
    const update = () => setShowSticky((current) => { const next = vslCtaRef.current && past && !inView; return current === next ? current : next; });
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: 0.12 });
    observer.observe(element);
    const onScroll = () => { past = window.scrollY > 520; update(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    const onVslCta = () => { vslCtaRef.current = true; setVslCta(true); update(); };
    window.addEventListener("mini-vsl-cta", onVslCta);
    onScroll();
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("mini-vsl-cta", onVslCta); };
  }, []);

  return (
    <main data-quiz-screen="result" className="mx-auto w-full max-w-md px-5 pb-16 pt-8">
      <section className="animate-fade-up rounded-[28px] border border-red-200 bg-white p-6 text-left shadow-xl">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-red-600">● Diagnostic de ton cas</p>
          {answers.name && <span className="text-xs font-bold text-neutral-500">{answers.name}</span>}
        </div>
        <h1 className="mt-4 text-[2.2rem] font-extrabold leading-[1.05] text-red-600">Il est en train de fermer la porte</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-neutral-800">Son silence ne veut pas dire que tout est fini. Il montre que le moindre geste impulsif peut transformer la distance en blocage définitif. Si tu essaies de régler ça dans le désespoir, tu risques de renforcer exactement l'image qui l'a éloigné.</p>
      </section>
      <p className="mt-8 text-[1.35rem] font-extrabold leading-snug text-cream"><span className="text-red-500 underline">RÉVÉLÉ :</span> 2 déclencheurs psychologiques qui, utilisés dans l'esprit d'un homme, le font regretter et revenir vers la femme qu'il avait juré de ne plus jamais vouloir, en moins de 8 jours !!</p>
      <MiniVsl />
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
      {legal && <LegalModal kind={legal} onClose={() => setLegal(null)} />}
    </main>
  );
}

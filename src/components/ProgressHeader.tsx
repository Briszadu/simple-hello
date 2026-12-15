import { ArrowLeft } from "./Icons";

type Props = { step: number; total: number; phase: string; onBack?: () => void };

const phases = ["Situation", "Blocage", "Objectif", "Profil"];

export default function ProgressHeader({ step, total, phase, onBack }: Props) {
  const pct = Math.round((step / total) * 100);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto w-full max-w-md px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          {onBack ? (
            <button onClick={onBack} aria-label="Question précédente" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-cream/70 transition hover:bg-white/5 hover:text-cream">
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : <span className="w-2" />}
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[.18em]">
              <span className="text-gold/90">Étape {step}/{total}</span>
              <span className="text-cream/55">{pct}%</span>
            </div>
            <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progression du quiz" className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-wine to-gold transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
        <ol className="mt-3 grid grid-cols-4 gap-1 text-center text-[10px] font-bold uppercase tracking-wide" aria-label="Phases du diagnostic">
          {phases.map((item) => (
            <li key={item} aria-current={item === phase ? "step" : undefined} className={item === phase ? "text-gold-light" : "text-cream/35"}>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}

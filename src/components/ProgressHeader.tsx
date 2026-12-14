import { TOTAL_POINTS } from "@/data/content";

type Props = { step: number; total: number; points: number; level: string; onBack?: () => void };

export default function ProgressHeader({ step, total, points, level, onBack }: Props) {
  const pct = Math.round((step / total) * 100);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-md items-center gap-3 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        {onBack ? (
          <button onClick={onBack} aria-label="Question précédente" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-cream/70 hover:text-cream">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
        ) : (
          <span className="w-2" />
        )}
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[.18em]">
            <span className="text-gold/80">Étape {step}/{total}</span>
            <span className="text-gold/80">{level}</span>
          </div>
          <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progression du quiz" className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-wine to-gold transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-sm font-bold text-gold-light" aria-label={`${points} points sur ${TOTAL_POINTS}`}>
          <span aria-hidden>💎</span>
          <span className="tabular-nums">{points}</span>
        </div>
      </div>
    </header>
  );
}

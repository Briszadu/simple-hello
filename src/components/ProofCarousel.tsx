import { useCallback, useEffect, useRef, useState } from "react";
import { MEDIA_BASE, proofImages } from "@/data/content";

const INTERVAL = 3200;
const W = 200; // largura de cada cartão (px)
const H = 300;

/** Carrossel 3D giratório: cartões em anel que giram sozinhos, com swipe e pausa ao tocar. */
export default function ProofCarousel() {
  const n = proofImages.length;
  const step = 360 / n;
  const radius = Math.round(W / 2 / Math.tan(Math.PI / n)) + 12;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (!reduced.current && !document.hidden) setIndex((i) => i + 1);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = useCallback((d: number) => setIndex((i) => i + d), []);
  const active = ((index % n) + n) % n;

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label="Messages de clientes"
      className="mt-4 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => { startX.current = e.clientX; setPaused(true); }}
      onPointerUp={(e) => {
        if (startX.current !== null) {
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }
        startX.current = null;
        setPaused(false);
      }}
      onPointerCancel={() => { startX.current = null; setPaused(false); }}
      style={{ touchAction: "pan-y" }}
    >
      <div className="relative mx-auto" style={{ height: H + 24, perspective: 1100, width: "100%" }}>
        <div
          className="absolute left-1/2 top-3"
          style={{
            width: W, height: H, marginLeft: -W / 2,
            transformStyle: "preserve-3d",
            transform: `translateZ(-${radius}px) rotateY(${-index * step}deg)`,
            transition: "transform 1s cubic-bezier(.22,.8,.3,1)",
          }}
        >
          {proofImages.map((img, i) => (
            <div
              key={img}
              aria-hidden={i !== active}
              className="absolute inset-0 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_12px_40px_rgba(0,0,0,.6)]"
              style={{
                transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
                opacity: i === active ? 1 : 0.55,
                transition: "opacity .8s",
              }}
            >
              <img src={MEDIA_BASE + img} alt={`Message de cliente ${i + 1}`} loading="lazy" draggable={false} className="h-full w-full object-contain" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex justify-center gap-2">
        {proofImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(index + shortest(i, active, n))}
            aria-label={`Message ${i + 1}`}
            aria-current={i === active}
            className="flex h-6 w-6 items-center justify-center"
          >
            <span className={`block h-2 rounded-full transition-all ${i === active ? "w-5 bg-gold" : "w-2 bg-white/25"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

function shortest(to: number, from: number, n: number) {
  let d = to - from;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

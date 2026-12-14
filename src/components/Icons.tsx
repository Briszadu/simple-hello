type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };

export const ArrowRight = ({ className }: P) => (<svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowLeft = ({ className }: P) => (<svg {...base} className={className}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const Check = ({ className }: P) => (<svg {...base} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const Shield = ({ className }: P) => (<svg {...base} className={className}><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>);
export const Chevron = ({ className }: P) => (<svg {...base} className={className}><path d="M6 9l6 6 6-6" /></svg>);
export const Star = ({ className, filled }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5}>
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8L12 3.5z" strokeLinejoin="round" />
  </svg>
);

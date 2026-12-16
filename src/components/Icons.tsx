type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };

export const ArrowRight = ({ className }: P) => (<svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowLeft = ({ className }: P) => (<svg {...base} className={className}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const Check = ({ className }: P) => (<svg {...base} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const Shield = ({ className }: P) => (<svg {...base} className={className}><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>);
export const Chevron = ({ className }: P) => (<svg {...base} className={className}><path d="M6 9l6 6 6-6" /></svg>);
export const Lock = ({ className }: P) => (<svg {...base} className={className}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>);
export const Unlock = ({ className }: P) => (<svg {...base} className={className}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 7.8-1.2" /></svg>);
export const Rose = ({ className }: P) => (
  <svg {...base} className={className} strokeWidth={1.7}>
    <path d="M12 2.8c3.3 0 5.7 2.3 5.7 5.4 0 3.5-2.6 6-5.7 6s-5.7-2.5-5.7-6c0-3.1 2.4-5.4 5.7-5.4Z" />
    <path d="M8.1 6.1c1.2-1.3 3.1-1.6 4.8-.8 1.8.9 2.6 2.7 2 4.6-.6 2-2.4 3.1-4.3 2.8-1.9-.3-3.1-1.9-2.9-3.8.2-1.7 1.6-2.9 3.3-2.8 1.5.1 2.6 1.3 2.4 2.8-.1 1.2-1.1 2-2.3 1.9" />
    <path d="M12 14.2V21" />
    <path d="M12 18.1c-2.9.2-4.7-1.1-5.4-3.7 2.7-.3 4.6 1 5.4 3.7Z" />
    <path d="M12 19.6c2.5.1 4.2-1 4.9-3.3-2.4-.2-4.1.9-4.9 3.3Z" />
  </svg>
);
export const Message = ({ className }: P) => (<svg {...base} className={className}><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /></svg>);
export const Star = ({ className, filled }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5}>
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8L12 3.5z" strokeLinejoin="round" />
  </svg>
);

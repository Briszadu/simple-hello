const KEY = "phrases-quiz-v1";

export type Saved = { answers: Record<string, string>; screen: string };

export function load(): Saved | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

export function save(data: Saved) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* modo privado: ignora */
  }
}

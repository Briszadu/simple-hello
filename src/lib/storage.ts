const KEY = "phrases-quiz-v2";
const LEGACY_KEY = "phrases-quiz-v1";

export type Saved = { version: 2; answers: Record<string, string>; screen: string };

export function load(): Saved | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Saved;
      if (parsed?.version === 2 && parsed.answers && typeof parsed.screen === "string") return parsed;
    }

    const legacyRaw = sessionStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as { answers?: Record<string, string> };
      const answers = legacy.answers || {};
      const migrated: AnswersPick = {};
      for (const key of ["situation", "blocker", "wish", "duration", "ready"]) {
        if (answers[key]) migrated[key] = answers[key];
      }
      // L'ancien flux ne contenait pas les questions de branchement V2.
      return { version: 2, answers: migrated, screen: "intro" };
    }
    return null;
  } catch {
    return null;
  }
}

type AnswersPick = Record<string, string>;

export function save(data: Saved) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* navigation privée : on ignore */
  }
}

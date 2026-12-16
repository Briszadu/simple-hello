/**
 * Ponte de analytics do quiz.
 *
 * O App emite eventos internos via CustomEvent("quiz:funnel"); este módulo é o
 * único ouvinte e repassa cada evento para o Microsoft Clarity (tag carregada
 * no index.html) e, se o pixel da Meta estiver presente, para o fbq como
 * trackCustom. Nenhum outro lugar do código deve chamar clarity/fbq direto.
 *
 * Consentimento: quando o banner de consentimento entrar, basta fazer
 * hasAnalyticsConsent() consultar a escolha do visitante (e só então carregar
 * a tag / liberar o repasse). Por enquanto o comportamento é o mesmo dos
 * pixels já instalados na página.
 */

type FunnelDetail = {
  name?: string;
  screen?: string;
  question?: string;
  step?: number;
};

type ClarityFn = (...args: unknown[]) => void;
type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    clarity?: ClarityFn;
    fbq?: FbqFn;
  }
}

function hasAnalyticsConsent(): boolean {
  // TODO(consentimento): plugar aqui a escolha do banner quando ele existir.
  return true;
}

function sendToClarity(eventName: string, tags: Record<string, string>) {
  try {
    if (typeof window.clarity !== "function") return;
    for (const [key, value] of Object.entries(tags)) {
      window.clarity("set", key, value);
    }
    window.clarity("event", eventName);
  } catch {
    // Analytics nunca pode quebrar o quiz.
  }
}

function sendToMeta(eventName: string, params: Record<string, string | number>) {
  try {
    if (typeof window.fbq !== "function") return;
    window.fbq("trackCustom", eventName, params);
  } catch {
    // Analytics nunca pode quebrar o quiz.
  }
}

function forward(eventName: string, tags: Record<string, string>, params: Record<string, string | number> = {}) {
  if (!hasAnalyticsConsent()) return;
  sendToClarity(eventName, tags);
  sendToMeta(eventName, { ...tags, ...params });
}

function handleFunnelEvent(event: Event) {
  const detail = (event as CustomEvent<FunnelDetail>).detail ?? {};

  switch (detail.name) {
    case "quiz_start":
      forward("QuizStart", { quiz_screen: "intro" });
      break;

    case "question_answer": {
      const step = detail.step != null ? String(detail.step) : "";
      forward(
        "QuizQuestion",
        {
          ...(detail.question ? { quiz_question: detail.question } : {}),
          ...(step ? { quiz_step: step } : {}),
        },
        {
          ...(detail.question ? { question: detail.question } : {}),
          ...(detail.step != null ? { step: detail.step } : {}),
        },
      );
      break;
    }

    case "screen_view":
      if (detail.screen === "result") {
        forward("QuizResult", { quiz_screen: "result" });
      } else if (detail.screen) {
        forward("QuizScreenView", { quiz_screen: detail.screen }, { screen: detail.screen });
      }
      break;

    case "checkout_click":
      forward("QuizCheckoutClick", { quiz_screen: "result" });
      break;

    default:
      break;
  }
}

let initialized = false;

/** Registra o listener de "quiz:funnel" uma única vez. Chamar no entry (main.tsx). */
export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  window.addEventListener("quiz:funnel", handleFunnelEvent);
}

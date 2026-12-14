import { CHECKOUT_URL } from "@/data/content";

/** Repassa utm_* e demais parâmetros da URL atual para o checkout (mantém o rastreio das campanhas). */
export function getCheckoutUrl(): string {
  try {
    const url = new URL(CHECKOUT_URL);
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    return url.toString();
  } catch {
    return CHECKOUT_URL;
  }
}

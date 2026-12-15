import type { Answers } from "@/data/content";

const clamp = (value: number) => Math.max(12, Math.min(96, Math.round(value)));

export type Profile = {
  archetype: string;
  summary: string;
  metrics: { label: string; value: number; hint: string }[];
  plan: { day: string; title: string; text: string }[];
};

export function buildProfile(answers: Answers): Profile {
  const intensity = Number(answers.intensity || 6);
  const durationScore = { weeks: 18, months: 34, year: 52, years: 68 }[answers.duration || "months"] || 34;
  const scenarioScore = { chase: 28, justify: 42, coldreply: 48, balanced: 76 }[answers.scenario || "justify"] || 42;
  const blockerScore = { fear: 34, attraction: 46, cold: 40, invisible: 30 }[answers.blocker || "fear"] || 38;
  const situationBonus = { single: 10, distant: 4, passion: 8, ex: 0 }[answers.situation || "distant"] || 4;

  const archetypes: Record<string, string> = {
    fear: "L’Attirante Discrète",
    attraction: "La Présence Magnétique",
    cold: "La Voix qui Réveille",
    invisible: "La Femme qui Reprend sa Place",
  };

  const summaries: Record<string, string> = {
    single: "Votre enjeu n’est pas d’en faire plus, mais de créer une présence claire, légère et désirable dès les premiers échanges.",
    distant: "Votre enjeu est de sortir de la position d’attente : moins relancer, mieux formuler, et laisser un espace où il peut revenir vers vous.",
    passion: "Votre enjeu est de réintroduire de la complicité et du désir dans le quotidien, sans transformer chaque message en demande.",
    ex: "Votre enjeu est de rouvrir le lien avec douceur et dignité, en créant une curiosité naturelle plutôt qu’une pression.",
  };

  const firstStep: Record<string, string> = {
    single: "Choisissez une phrase d’ouverture légère, adaptée à votre ton.",
    distant: "Préparez une réponse courte qui ne relance pas, mais laisse une porte ouverte.",
    passion: "Envoyez une phrase de complicité hors des sujets du quotidien.",
    ex: "Préparez un message de reprise de contact simple, sans reproche ni attente affichée.",
  };

  return {
    archetype: archetypes[answers.blocker || "fear"] || "L’Attirante Discrète",
    summary: summaries[answers.situation || "distant"] || summaries.distant,
    metrics: [
      {
        label: "Clarté de votre position",
        value: clamp((scenarioScore + blockerScore) / 2 + situationBonus),
        hint: "Votre capacité actuelle à exprimer sans vous effacer",
      },
      {
        label: "Distance ressentie",
        value: clamp(28 + intensity * 6 + durationScore / 4),
        hint: "Le poids émotionnel de la situation aujourd’hui",
      },
      {
        label: "Potentiel de réactivation",
        value: clamp(58 + scenarioScore / 4 + situationBonus - durationScore / 8),
        hint: "La marge de progression avec les bons mots et le bon timing",
      },
      {
        label: "Confiance dans vos messages",
        value: clamp(30 + blockerScore / 2 + (answers.style === "direct" ? 14 : answers.style === "playful" ? 10 : 6)),
        hint: "Votre aisance à choisir un ton qui vous ressemble",
      },
    ],
    plan: [
      { day: "Jour 1", title: "Clarifier votre point de départ", text: firstStep[answers.situation || "distant"] || firstStep.distant },
      { day: "Jour 3", title: "Créer une ouverture", text: "Utilisez une phrase qui invite à répondre, sans demander une preuve d’intérêt." },
      { day: "Jour 5", title: "Répondre selon sa réaction", text: "Adaptez votre réponse à son énergie : rapprochement, humour, silence ou réponse vague." },
      { day: "Jour 7", title: "Consolider votre position", text: "Faites le point : ce qui a ouvert l’échange, ce qui vous a mise en attente, et la prochaine phrase à privilégier." },
    ],
  };
}

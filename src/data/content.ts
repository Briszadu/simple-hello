// Conteúdo e regras do quiz V2. Checkout e tracking ficam fora deste arquivo.

export const CHECKOUT_URL = "https://pay.hotmart.com/Y106047173K?off=600685h7&checkoutMode=10";
export const MEDIA_BASE = "https://media.atomicatmedia.net/u/xj1IHnuUmoMuHpRxPm6lTAdGRuE2/Pictures/";

export const offer = {
  name: "Phrases de l'Obsession",
  price: "€9,90",
  anchorPrice: "€29,90",
  guaranteeDays: 7,
};

export type Situation = "single" | "distant" | "passion" | "ex";
export type Answers = Record<string, string>;
export type Option = { id: string; label: string; detail?: string };
export type Question = {
  id: string;
  phase: "Situation" | "Blocage" | "Objectif" | "Profil";
  kind: "choice" | "slider" | "scenario" | "names";
  title: string;
  subtitle: string;
  options?: Option[];
  message?: string;
};

const situationQuestion: Question = {
  id: "situation",
  phase: "Situation",
  kind: "choice",
  title: "Où en êtes-vous en ce moment ?",
  subtitle: "Votre réponse adapte la suite du diagnostic et les phrases recommandées.",
  options: [
    { id: "single", label: "Je suis célibataire", detail: "Je veux créer une vraie attraction dès le départ" },
    { id: "distant", label: "Il prend ses distances", detail: "Il répond moins, s’éloigne ou souffle le chaud et le froid" },
    { id: "passion", label: "La passion s’est éteinte", detail: "Nous sommes ensemble, mais la complicité a disparu" },
    { id: "ex", label: "Je veux rouvrir le lien avec mon ex", detail: "Je cherche les bons mots, sans supplier ni forcer" },
  ],
};

const branchQuestions: Record<Situation, Question> = {
  single: {
    id: "branch", phase: "Situation", kind: "choice",
    title: "Qu’est-ce qui se passe le plus souvent ?",
    subtitle: "Cela nous aide à choisir le bon point de départ.",
    options: [
      { id: "fade", label: "Les échanges s’essoufflent vite" },
      { id: "friendzone", label: "Je deviens la confidente, pas celle qu’il désire" },
      { id: "choose", label: "Je n’attire pas le type d’homme que je veux" },
      { id: "hesitate", label: "Je n’ose pas montrer mon intérêt" },
    ],
  },
  distant: {
    id: "branch", phase: "Situation", kind: "choice",
    title: "Comment sa distance se manifeste-t-elle ?",
    subtitle: "Le timing et le ton de vos messages dépendent de ce signal.",
    options: [
      { id: "slow", label: "Il répond lentement ou brièvement" },
      { id: "cancel", label: "Il annule ou repousse nos rendez-vous" },
      { id: "hotcold", label: "Il est proche, puis disparaît" },
      { id: "effort", label: "C’est toujours moi qui relance" },
    ],
  },
  passion: {
    id: "branch", phase: "Situation", kind: "choice",
    title: "Qu’est-ce qui a le plus changé entre vous ?",
    subtitle: "Votre plan commencera par le levier le plus utile.",
    options: [
      { id: "routine", label: "La routine a remplacé la complicité" },
      { id: "desire", label: "Le désir et les gestes tendres ont diminué" },
      { id: "talk", label: "Nous parlons surtout du quotidien" },
      { id: "priority", label: "Je ne me sens plus choisie ni prioritaire" },
    ],
  },
  ex: {
    id: "branch", phase: "Situation", kind: "choice",
    title: "Où en est le contact avec lui ?",
    subtitle: "La première phrase ne sera pas la même selon ce contexte.",
    options: [
      { id: "none", label: "Nous ne nous parlons plus" },
      { id: "rare", label: "Quelques messages occasionnels" },
      { id: "friendly", label: "Nous parlons, mais comme des amis" },
      { id: "recent", label: "La rupture est encore récente" },
    ],
  },
};

export function getQuestions(answers: Answers): Question[] {
  const her = answers.name?.trim();
  const q = (id: string, phase: Question["phase"], title: string, subtitle: string, options: [string, string][]): Question => ({
    id, phase, kind: "choice", title, subtitle,
    options: options.map(([oid, label]) => ({ id: oid, label })),
  });
  return [
    q("situation", "Situation", "Qui veux-tu reconquérir ?", "Choisis la situation la plus proche de la tienne.", [
      ["ex", "Mon ex"], ["passion", "Un homme qui s’est éloigné"], ["distant", "Un homme distant"], ["single", "Quelqu’un que je veux attirer"], ["other", "Autre"],
    ]),
    q("branch", "Situation", "Que s’est-il passé entre vous ?", "Réponds avec honnêteté, sans te juger.", [
      ["fights", "Des disputes"], ["cold", "Il est devenu froid"], ["ghost", "Il a disparu sans explication"], ["otherwoman", "Une autre femme est entrée dans l’histoire"], ["unknown", "Je ne sais pas vraiment"],
    ]),
    q("duration", "Situation", "Depuis combien de temps êtes-vous séparés ?", "Le temps change la stratégie.", [
      ["week", "Moins d’une semaine"], ["month", "Entre 1 et 4 semaines"], ["months", "Entre 1 et 3 mois"], ["long", "Plus de 3 mois"], ["never", "Nous n’étions pas vraiment ensemble"],
    ]),
    q("contact", "Situation", "Comment est le contact aujourd’hui ?", "C’est le point de départ de ton plan.", [
      ["silence", "Silence total"], ["blocked", "Il m’a bloquée"], ["cold", "Il répond froidement"], ["friends", "Nous parlons comme des amis"], ["warm", "Il revient puis disparaît"],
    ]),
    q("whoended", "Situation", "Qui a décidé de terminer ?", "Sans jugement : juste pour comprendre la dynamique.", [
      ["him", "Lui"], ["me", "Moi"], ["both", "Nous deux"], ["drift", "Ça s’est éteint tout seul"],
    ]),
    q("blocker", "Blocage", "As-tu déjà essayé de revenir vers lui ?", "La plupart des femmes font l’erreur de relancer trop tôt.", [
      ["begged", "Oui, j’ai envoyé de longs messages"], ["chased", "Oui, j’ai insisté plusieurs fois"], ["once", "Oui, une seule fois"], ["never", "Non, je suis restée silencieuse"],
    ]),
    {
      id: "names", phase: "Situation", kind: "names",
      title: "Pour personnaliser ton diagnostic",
      subtitle: "Cela reste entre nous et sert uniquement à personnaliser ton diagnostic.",
    },
    q("age", "Profil", her ? `${her}, quel âge as-tu ?` : "Quel âge as-tu ?", "Pour adapter le ton de tes phrases.", [
      ["18-24", "18 à 24 ans"], ["25-34", "25 à 34 ans"], ["35-44", "35 à 44 ans"], ["45+", "45 ans et plus"],
    ]),
    q("fear", "Blocage", her ? `${her}, quelle est ta plus grande peur maintenant ?` : "Quelle est ta plus grande peur maintenant ?", "Sois honnête : c’est là que ton diagnostic doit t’aider en premier.", [
      ["moveon", "Qu’il passe à autre chose"], ["another", "Qu’il rencontre quelqu’une d’autre"], ["toomuch", "D’avoir déjà trop insisté"], ["never", "De ne jamais retrouver ce lien"],
    ]),
    q("feeling", "Blocage", "Comment te sens-tu aujourd’hui ?", "Ton état émotionnel influence chaque message.", [
      ["hope", "Triste, mais avec de l’espoir"], ["anxious", "Anxieuse presque tous les jours"], ["angry", "En colère contre lui"], ["numb", "Fatiguée de souffrir"], ["determined", "Déterminée à le reconquérir"],
    ]),
    q("thinkingtime", "Blocage", "Depuis combien de temps penses-tu à lui ?", "Plus l’attente dure, plus le silence pèse.", [
      ["days", "Quelques jours"], ["weeks", "Quelques semaines"], ["months", "Des mois"], ["always", "Je n’ai jamais arrêté"],
    ]),
    q("frequency", "Blocage", "À quelle fréquence penses-tu à lui ?", "Cela nous aide à doser le rythme de tes prochaines phrases.", [
      ["sometimes", "Parfois, quand quelque chose me le rappelle"], ["daily", "Tous les jours"], ["constant", "Presque tout le temps"], ["night", "Surtout le soir, quand je suis seule"],
    ]),
    q("commitment", "Objectif", "Qu’es-tu prête à faire pour le récupérer ?", "Sans t’humilier et sans courir après lui.", [
      ["all", "Tout ce qu’il faut, sans me perdre"], ["guided", "Suivre un plan clair, pas à pas"], ["careful", "Avancer doucement, à mon rythme"],
    ]),
    q("wish", "Objectif", "Que veux-tu le plus avec lui ?", "Ton objectif définit tes premières phrases.", [
      ["back", "Qu’il revienne pour de vrai"], ["talk", "Qu’il me reparle normalement"], ["desire", "Qu’il me désire à nouveau"], ["respect", "Qu’il me respecte et me choisisse"], ["closure", "Comprendre et tourner la page si nécessaire"],
    ]),
    q("anxiety", "Profil", her ? `${her}, l’anxiété à cause de lui affecte-t-elle ton quotidien ?` : "L’anxiété à cause de lui affecte-t-elle ton quotidien ?", "Dernière question avant ton diagnostic.", [
      ["yes", "Oui, presque tous les jours"], ["sometimes", "Parfois"], ["sleep", "Surtout mon sommeil"], ["no", "Non, je gère"],
    ]),
    q("style", "Profil", "Quel ton te ressemble le plus ?", "Tes phrases doivent sonner comme toi, pas comme un copier-coller.", [
      ["soft", "Douce et féminine"], ["confident", "Sûre de moi et mystérieuse"], ["direct", "Directe et honnête"], ["playful", "Légère et taquine"],
    ]),
  ];
}

export const intro = {
  eyebrow: "Diagnostic relationnel personnalisé",
  titleLead: "Il t’ignore ?",
  titleTail: "Découvre la phrase à envoyer.",
  sub: "Réponds à 16 questions et découvre ton profil, ton principal blocage et la première phrase adaptée à ta situation.",
  cta: "Découvrir ma première phrase",
  meta: "16 questions · environ 2 minutes",
};

export const feedbackByQuestion: Record<string, { title: string; text: string }> = {
  situation: {
    title: "Votre point de départ est clair",
    text: "La suite du quiz s’adapte maintenant à votre situation, au lieu de vous donner un résultat générique.",
  },
  blocker: {
    title: "Votre blocage principal se dessine",
    text: "Ce n’est pas seulement une question de phrase : le ton, le timing et ce que vous évitez de dire comptent autant.",
  },
  scenario: {
    title: "Votre style de réponse est identifié",
    text: "Votre profil tiendra compte de votre réflexe actuel pour vous proposer une formulation plus juste, sans vous faire jouer un personnage.",
  },
  duration: {
    title: "Le rythme de votre plan est défini",
    text: "Selon la durée de la situation, la relance doit être progressive ou plus affirmée. Votre plan de 7 jours en tiendra compte.",
  },
};

export const situationLabels: Record<string, string> = {
  single: "Créer une attraction dès le départ",
  distant: "Réveiller l’intérêt malgré la distance",
  passion: "Retrouver complicité et désir",
  ex: "Rouvrir le lien avec justesse",
};

export const blockerLabels: Record<string, string> = {
  fear: "La peur d’être rejetée ou de trop en faire",
  attraction: "Créer l’attraction sans forcer",
  cold: "Savoir quoi dire face à sa froideur",
  invisible: "Reprendre une place claire et respectée",
};

export const wishLabels: Record<string, string> = {
  think: "Occuper davantage ses pensées",
  desire: "Réveiller son désir et son envie de vous voir",
  commit: "Obtenir un engagement plus clair",
  priority: "Être traitée en priorité",
};

export const styleLabels: Record<string, string> = {
  soft: "doux et rassurant",
  playful: "léger et taquin",
  direct: "clair et direct",
  mysterious: "discret et intrigant",
};

export const phrasePreview: Record<string, string> = {
  single: "« J’aime les conversations qui laissent une petite question en suspens… la tienne en fait partie. »",
  distant: "« Je te laisse à ta semaine. Quand tu auras un vrai moment, j’aurai quelque chose à te raconter. »",
  passion: "« Ce soir, je ne veux pas parler de notre journée. Je veux retrouver ce regard que tu avais pour moi. »",
  ex: "« Je suis retombée sur un souvenir qui m’a fait sourire. Je te le raconterai peut-être un jour. »",
};

export const modules = [
  { title: "Phrases par situation", text: "Des formulations classées selon votre contexte : distance, rupture, routine ou nouvelle rencontre." },
  { title: "Réponses selon sa réaction", text: "Quoi répondre s’il se rapproche, reste vague, plaisante ou met du temps à revenir." },
  { title: "Timing et ton", text: "Quand envoyer, quand attendre et comment garder un ton naturel, sans pression." },
  { title: "Erreurs à éviter", text: "Les messages qui ferment la conversation ou vous placent en position d’attente." },
  { title: "Plan d’application 7 jours", text: "Une progression simple pour appliquer les phrases pas à pas, à votre rythme." },
];

export const testimonials = [
  {
    name: "Claire B.", rating: 5,
    text: "Le contenu est simple à comprendre et facile à mettre en pratique. Les exemples m’ont aidée à formuler ce que je n’arrivais pas à dire.",
    image: "vffXlR0644803.jpeg",
  },
  {
    name: "Sophie M.", rating: 5,
    text: "J’ai surtout apprécié le ton : pas de phrases agressives ni de jeux compliqués. Cela m’a aidée à reprendre confiance dans mes messages.",
    image: "PtfYJy0644803.jpeg",
  },
  {
    name: "Lucie G.", rating: 4,
    text: "Le programme m’a donné des repères concrets pour communiquer plus calmement et arrêter de relancer sans réfléchir.",
    image: "zLDJzl0644803.jpeg",
  },
];

export const proofImages = [
  "gDoYyx8077608.png",
  "EomKkF8077608.png",
  "vJIuvr8077608.png",
  "lRzrSK8077608.png",
  "xmfKlh8077607.png",
];

export const faq = [
  {
    q: "Qu’est-ce que je reçois exactement ?",
    a: "Un accès immédiat au programme Phrases de l’Obsession : phrases organisées par situation, réponses selon sa réaction, conseils de timing et de ton, erreurs à éviter et plan d’application sur 7 jours. L’accès est envoyé par e-mail après confirmation du paiement.",
  },
  {
    q: "Est-ce adapté à ma situation ?",
    a: "Le programme couvre plusieurs contextes : nouvelle rencontre, homme distant, couple en perte de complicité et reprise de contact avec un ex. Votre résultat de quiz indique par où commencer.",
  },
  {
    q: "Dois-je jouer un rôle ou manipuler l’autre ?",
    a: "Non. L’objectif est de communiquer avec plus de clarté, de calme et de justesse, tout en respectant vos limites et celles de l’autre personne. Aucun résultat relationnel ne peut être garanti.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Le paiement est traité sur la page sécurisée Hotmart. Les moyens de paiement disponibles sont affichés au checkout selon votre pays. Vous recevez ensuite vos accès par e-mail.",
  },
  {
    q: "Y a-t-il une garantie ?",
    a: "Oui. Vous disposez de 7 jours après l’achat pour demander un remboursement selon les conditions affichées au checkout Hotmart.",
  },
  {
    q: "Est-ce un accompagnement thérapeutique ?",
    a: "Non. Il s’agit d’un contenu éducatif sur la communication relationnelle. Il ne remplace pas un avis médical, psychologique ou thérapeutique.",
  },
];

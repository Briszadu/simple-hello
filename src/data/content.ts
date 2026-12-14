// Todo o texto e configuração do quiz ficam aqui. Edite este arquivo para mudar copy, preço ou link de checkout.

export const CHECKOUT_URL = "https://pay.hotmart.com/Y106047173K?off=600685h7&checkoutMode=10";

export const MEDIA_BASE = "https://media.atomicatmedia.net/u/xj1IHnuUmoMuHpRxPm6lTAdGRuE2/Pictures/";

export const offer = {
  name: "Phrases de l'Obsession",
  originalPrice: "€229,90", // precisa ter sido o preço realmente praticado antes (regra UE do preço de referência)
  price: "€19,90",
  saving: "€210",
  guaranteeDays: 15,
};

// Afirmações do copy original (não verificadas). Ativadas a pedido do dono do projeto para teste.
// Ative somente se você puder comprovar cada uma delas.
export const claims = {
  enabled: true,
  socialProof: "12.847 femmes ont activé le Loop en moins de 72h",
  authorBio:
    "Les Phrases de l'Obsession ont été développées par une équipe de psychologues et d'experts en relations amoureuses, après 3 ans d'études sur le comportement masculin et la neurochimie de l'attachement.",
  resultsTiming:
    "La plupart des femmes remarquent un changement dans son comportement en moins de 72h après avoir appliqué les premières phrases.",
};

export type Option = { id: string; emoji: string; text: string };
export type Question = {
  id: "situation" | "blocker" | "wish" | "duration" | "ready";
  title: string;
  subtitle: string;
  points: number;
  level: string;
  options: Option[];
};

export const questions: Question[] = [
  {
    id: "situation",
    title: "Où en êtes-vous en ce moment ?",
    subtitle: "Votre situation détermine quelles phrases auront le plus d’impact sur lui.",
    points: 60,
    level: "Éveillée",
    options: [
      { id: "single", emoji: "💔", text: "Je suis seule et je veux attirer l’homme idéal" },
      { id: "distant", emoji: "💬", text: "Je fréquente quelqu’un mais il garde ses distances" },
      { id: "passion", emoji: "❤️", text: "Je suis en couple mais la passion a disparu" },
      { id: "ex", emoji: "🔥", text: "Je veux reconquérir mon ex" },
    ],
  },
  {
    id: "blocker",
    title: "Qu'est-ce qui vous bloque le plus ?",
    subtitle: "Soyez honnête — cela rend votre résultat bien plus précis.",
    points: 80,
    level: "Curieuse",
    options: [
      { id: "fear", emoji: "😰", text: "J'ai peur d'être rejetée ou de paraître trop intensément intéressée" },
      { id: "attraction", emoji: "🤷", text: "Je ne sais pas comment créer l'attraction de manière naturelle" },
      { id: "cold", emoji: "😞", text: "Il est distant et froid sans que je comprenne pourquoi" },
      { id: "invisible", emoji: "😔", text: "Je me sens invisible — il ne me traite pas en priorité" },
    ],
  },
  {
    id: "wish",
    title: "Si vous pouviez changer UNE chose dès demain dans votre vie amoureuse…",
    subtitle: "Ce serait quoi ? Votre réponse affine votre profil.",
    points: 100,
    level: "Déterminée",
    options: [
      { id: "think", emoji: "💫", text: "Qu'il pense à moi en permanence et veuille me voir sans arrêt" },
      { id: "desire", emoji: "🔥", text: "Qu'il soit follement attiré et me désire avec une intensité que je n'ai jamais sentie" },
      { id: "commit", emoji: "👑", text: "Qu'il s'engage dans une relation sérieuse et durable" },
      { id: "priority", emoji: "🏆", text: "Qu'il me place au centre de sa vie et me traite en priorité absolue" },
    ],
  },
  {
    id: "duration",
    title: "Depuis combien de temps vivez-vous avec ce problème ?",
    subtitle: "Pas de jugement — votre honnêteté affine votre résultat.",
    points: 120,
    level: "Audacieuse",
    options: [
      { id: "weeks", emoji: "⏰", text: "Quelques semaines — je commence à chercher une solution" },
      { id: "months", emoji: "📅", text: "Quelques mois — j'ai essayé des choses sans résultat durable" },
      { id: "year", emoji: "📆", text: "Plus d'un an — je suis frustrée et déterminée à changer ça" },
      { id: "years", emoji: "😤", text: "Des années — j’ai tout essayé. Je cherche LE vrai déclencheur" },
    ],
  },
  {
    id: "ready",
    title: "Vous avez presque tout — êtes-vous prête à recevoir vos phrases ?",
    subtitle: "Dernière étape : vos phrases personnalisées vous attendent.",
    points: 150,
    level: "Magnétique",
    options: [
      { id: "yes", emoji: "🚀", text: "Oui, absolument ! Je suis prête à tout changer dès maintenant" },
      { id: "questions", emoji: "🤔", text: "Oui, mais j'ai encore quelques questions avant de commencer" },
      { id: "show", emoji: "✅", text: "Oui — montrez-moi d'abord comment ça fonctionne" },
    ],
  },
];

export const TOTAL_POINTS = questions.reduce((sum, q) => sum + q.points, 0);

export const intro = {
  eyebrow: "Le protocole du Loop Dopaminergique",
  titleLead: "Une phrase découverte par hasard.",
  titleTail: "Il ne pensera plus qu'à vous.",
  sub: "Répondez à 5 questions et découvrez vos phrases personnalisées — de manière naturelle et discrète.",
  cta: "Révéler mes phrases secrètes",
  meta: "5 questions · moins de 2 minutes",
};

// Texto do resultado muda conforme as respostas da pessoa.
export const situationResult: Record<string, string> = {
  single: "Vous voulez attirer l'homme qui vous correspond — et poser dès le départ les bonnes bases.",
  distant: "Il garde ses distances : les bons mots peuvent changer la dynamique sans jouer un rôle.",
  passion: "La passion s'est éteinte : retrouver la complicité commence souvent par quelques phrases justes.",
  ex: "Vous voulez reconquérir votre ex : tout se joue dans la manière de rouvrir la conversation.",
};

export const blockerResult: Record<string, string> = {
  fear: "Votre frein principal est la peur d'être rejetée. Les phrases sont pensées pour vous exprimer sans en faire trop.",
  attraction: "Votre frein principal est de ne pas savoir créer l'attraction naturellement. Vous recevez des phrases prêtes à l'emploi.",
  cold: "Sa froideur vous déroute. Vous apprendrez quoi dire (et quand) pour relancer l'échange.",
  invisible: "Vous vous sentez invisible. Les phrases vous aident à poser vos attentes avec clarté et douceur.",
};

export const howItWorks = [
  { title: "Vous répondez au quiz", text: "Votre situation et votre frein principal orientent les phrases à utiliser en priorité." },
  { title: "Vous accédez à la plateforme", text: "Les phrases sont organisées par situation, avec des bonus exclusifs. L'accès arrive par e-mail dans la minute qui suit le paiement." },
  { title: "Vous appliquez pas à pas", text: "Un guide d'application vous accompagne : quoi dire, et dans quel contexte." },
];

export const testimonials = [
  {
    name: "Claire Bernard",
    rating: 5,
    text: "Le contenu est simple à comprendre et facile à mettre en pratique. Je recommande vivement !",
    image: "vffXlR0644803.jpeg",
  },
  {
    name: "Sophie Martin",
    rating: 5,
    text: "Honnêtement, je ne m’attendais pas à un tel résultat. Après avoir appliqué les conseils du programme, j’ai remarqué un changement dans son comportement en seulement quelques jours. Il est devenu beaucoup plus attentif et m’écrivait plus souvent.",
    image: "PtfYJy0644803.jpeg",
  },
  {
    name: "Lucie Girard",
    rating: 4,
    text: "Ce programme a complètement changé ma façon de communiquer avec les hommes. J'ai commencé à voir des résultats très rapidement. Il est devenu beaucoup plus investi dans notre relation.",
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

export const faq: { q: string; a: string; needsClaims?: boolean }[] = [
  {
    q: "D'où vient ce programme ? Qui l'a créé ?",
    a: claims.authorBio,
    needsClaims: true,
  },
  {
    q: "Est-ce que ça va fonctionner pour ma situation ?",
    a: "Le programme est organisé par situation : célibataire, en couple, relation à distance ou envie de reconquérir un ex. Vous avez 15 jours pour l'essayer — remboursement intégral si vous n'êtes pas satisfaite.",
  },
  {
    q: "Qu'est-ce que je vais recevoir exactement ?",
    a: "Un accès immédiat à la plateforme VIP avec le programme complet, les phrases organisées par situation, tous les bonus exclusifs et le guide d'application pas-à-pas. L'accès arrive par e-mail en moins d'une minute après le paiement.",
  },
  {
    q: "Y a-t-il une garantie ?",
    a: "Oui — garantie inconditionnelle de 15 jours. Si vous n'êtes pas satisfaite, quelle qu'en soit la raison, contactez-nous et nous vous remboursons intégralement.",
  },
  {
    q: "Combien de temps avant de voir des résultats ?",
    a: claims.resultsTiming,
    needsClaims: true,
  },
];

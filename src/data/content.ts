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
  const situation = (answers.situation as Situation) || "distant";
  const her = answers.name?.trim();
  const him = answers.hisName?.trim();
  return [
    situationQuestion,
    branchQuestions[situation],
    {
      id: "names", phase: "Situation", kind: "names",
      title: "Pour personnaliser ton diagnostic",
      subtitle: "Ton prénom et le sien. Cela reste entre nous et sert uniquement à adapter tes phrases.",
    },
    {
      id: "blocker", phase: "Blocage", kind: "choice",
      title: "Qu’est-ce qui vous bloque le plus ?",
      subtitle: "Soyez honnête : votre profil sera plus juste.",
      options: [
        { id: "fear", label: "La peur d’être rejetée", detail: "Ou de paraître trop intéressée" },
        { id: "attraction", label: "Créer l’attraction naturellement", detail: "Sans jouer un rôle qui ne me ressemble pas" },
        { id: "cold", label: "Comprendre sa froideur", detail: "Je ne sais pas quoi dire ni quand" },
        { id: "invisible", label: "Me sentir invisible", detail: "Je ne suis pas traitée en priorité" },
      ],
    },
    {
      id: "intensity", phase: "Blocage", kind: "slider",
      title: "À quel point cette situation vous pèse-t-elle ?",
      subtitle: "Déplacez le curseur selon ce que vous ressentez aujourd’hui.",
    },
    {
      id: "scenario", phase: "Blocage", kind: "scenario",
      title: "Il vous écrit ceci. Que répondriez-vous spontanément ?",
      subtitle: "Il n’y a pas de mauvaise réponse : cela révèle votre style actuel.",
      message: "Désolé, j’ai été très occupé ces derniers jours. On verra cette semaine.",
      options: [
        { id: "chase", label: "« Tu m’as manqué… tu penses à moi parfois ? »" },
        { id: "justify", label: "« Ce n’est pas grave, je comprends. Dis-moi quand tu seras libre. »" },
        { id: "coldreply", label: "« D’accord. »" },
        { id: "balanced", label: "« Pas de souci. J’ai aussi eu une semaine bien remplie — raconte-moi quand tu auras un vrai moment. »" },
      ],
    },
    {
      id: "fear", phase: "Blocage", kind: "choice",
      title: her ? `${her}, quelle est ta plus grande peur maintenant ?` : "Quelle est ta plus grande peur maintenant ?",
      subtitle: "Sois honnête : c’est là que ton diagnostic doit t’aider en premier.",
      options: [
        { id: "moveon", label: "Qu’il passe à autre chose" },
        { id: "another", label: "Qu’il rencontre quelqu’une d’autre" },
        { id: "toomuch", label: "D’avoir déjà trop insisté" },
        { id: "never", label: "De ne jamais retrouver ce lien" },
      ],
    },
    {
      id: "frequency", phase: "Blocage", kind: "choice",
      title: him ? `À quelle fréquence penses-tu à ${him} ?` : "À quelle fréquence penses-tu à lui ?",
      subtitle: "Cela nous aide à doser le rythme de tes prochaines phrases.",
      options: [
        { id: "sometimes", label: "Parfois, quand quelque chose me le rappelle" },
        { id: "daily", label: "Tous les jours" },
        { id: "constant", label: "Presque tout le temps" },
        { id: "night", label: "Surtout le soir, quand je suis seule" },
      ],
    },
    {
      id: "wish", phase: "Objectif", kind: "choice",
      title: "Si une chose pouvait changer dès demain…",
      subtitle: "Ce serait quoi ? Votre objectif orientera votre plan de 7 jours.",
      options: [
        { id: "think", label: "Qu’il pense davantage à moi" },
        { id: "desire", label: "Qu’il me désire et cherche ma présence" },
        { id: "commit", label: "Qu’il s’engage plus clairement" },
        { id: "priority", label: "Qu’il me traite en priorité" },
      ],
    },
    {
      id: "duration", phase: "Objectif", kind: "choice",
      title: "Depuis combien de temps vivez-vous cela ?",
      subtitle: "La durée change le rythme recommandé : douceur, relance ou repositionnement.",
      options: [
        { id: "weeks", label: "Quelques semaines" },
        { id: "months", label: "Quelques mois" },
        { id: "year", label: "Plus d’un an" },
        { id: "years", label: "Plusieurs années" },
      ],
    },
    {
      id: "style", phase: "Profil", kind: "choice",
      title: "Quel ton vous ressemble le plus ?",
      subtitle: "Vos phrases doivent sonner comme vous, pas comme un texte récité.",
      options: [
        { id: "soft", label: "Doux et rassurant" },
        { id: "playful", label: "Léger et taquin" },
        { id: "direct", label: "Clair et direct" },
        { id: "mysterious", label: "Discret, avec une part de mystère" },
      ],
    },
    {
      id: "commitment", phase: "Profil", kind: "choice",
      title: him ? `Qu’es-tu prête à faire pour rouvrir le lien avec ${him} ?` : "Qu’es-tu prête à faire pour rouvrir ce lien ?",
      subtitle: "Dernière étape avant ton diagnostic personnalisé.",
      options: [
        { id: "all", label: "Tout ce qu’il faut, sans me perdre" },
        { id: "guided", label: "Suivre un plan clair, pas à pas" },
        { id: "careful", label: "Avancer doucement, à mon rythme" },
      ],
    },
  ];
}

export const intro = {
  eyebrow: "Diagnostic relationnel personnalisé",
  titleLead: "Il t’ignore ?",
  titleTail: "Découvre la phrase à envoyer.",
  sub: "Réponds à 12 questions et découvre ton profil, ton principal blocage et la première phrase adaptée à ta situation.",
  cta: "Découvrir ma première phrase",
  meta: "12 questions · environ 2 minutes",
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

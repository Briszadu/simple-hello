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
    q("situation", "Situation", "Quelle est ta situation aujourd’hui ?", "Choisis l’option la plus proche de ton cas.", [
      ["ex", "Je veux reconquérir mon ex"], ["husband", "Je veux reconquérir mon ex-mari"], ["distant", "Nous sommes encore ensemble, mais il est distant"], ["passion", "Il s’est éloigné avant que la relation devienne sérieuse"],
    ]),
    q("branch", "Situation", "Qu’est-ce qui a le plus contribué à l’éloignement ?", "Choisis l’option la plus proche de ton cas.", [
      ["fights", "Disputes et usure accumulée"], ["cold", "La relation s’est refroidie peu à peu"], ["another", "Il y a, ou il peut y avoir, une autre personne"], ["trust", "J’ai fait des erreurs et il a perdu confiance"],
    ]),
    q("duration", "Situation", "Depuis combien de temps la rupture ou l’éloignement a-t-il eu lieu ?", "Le temps change la stratégie.", [
      ["week", "Moins de 7 jours"], ["month", "Entre 1 et 4 semaines"], ["months", "Entre 1 et 3 mois"], ["long", "Plus de 3 mois"],
    ]),
    q("contact", "Situation", "Comment est le contact entre vous aujourd’hui ?", "C’est le point de départ de ton plan.", [
      ["blocked", "Il m’a bloquée ou a coupé le contact"], ["silence", "Nous ne nous parlons plus"], ["cold", "Nous parlons parfois, mais froidement"], ["warm", "Nous parlons encore souvent"],
    ]),
    q("whoended", "Situation", "Qui a pris la décision de terminer ou de s’éloigner ?", "Sans jugement : juste pour comprendre la dynamique.", [
      ["him", "Il a pris la décision"], ["me", "J’ai pris la décision et je le regrette"], ["both", "C’était une décision à deux"],
    ]),
    q("blocker", "Blocage", "Qu’as-tu le plus fait pour essayer de résoudre la situation ?", "La plupart des femmes font l’erreur de relancer trop tôt.", [
      ["longtexts", "J’ai envoyé de longs messages pour tout expliquer"], ["apologized", "Je me suis excusée plusieurs fois"], ["chased", "J’ai supplié, insisté ou couru après lui"], ["nocontact", "J’ai essayé le silence sans savoir quoi faire ensuite"], ["nothing", "Je n’ai encore rien fait"],
    ]),
    {
      id: "names", phase: "Situation", kind: "names",
      title: "Comment pouvons-nous t’appeler ?",
      subtitle: "Ton prénom servira uniquement à personnaliser le diagnostic sur cette page.",
    },
    q("age", "Profil", "Quelle est ta tranche d’âge ?", "Sélectionne une option. Nous n’avons pas besoin de ta date de naissance.", [
      ["18-24", "18 à 24 ans"], ["25-34", "25 à 34 ans"], ["35-44", "35 à 44 ans"], ["45+", "45 ans ou plus"],
    ]),
    q("fear", "Blocage", "Qu’est-ce qui fait le plus mal quand tu penses à cette situation ?", "Sois honnête : c’est là que ton diagnostic doit t’aider en premier.", [
      ["ignored", "Être ignorée comme si je n’avais jamais compté"], ["another", "Imaginer qu’il peut être avec une autre femme"], ["tried", "Avoir tout essayé et sentir que rien ne fonctionne"], ["lose", "Avoir peur d’agir et de le perdre définitivement"],
    ]),
    q("why", "Blocage", "Pourquoi crois-tu ne pas encore l’avoir reconquis ?", "Ton blocage principal définit tes premières phrases.", [
      ["words", "Je ne sais pas quoi dire ni quand parler"], ["image", "Il garde encore une image négative de moi"], ["people", "D’autres personnes interfèrent"], ["unknown", "Je ne connais vraiment pas la raison"],
    ]),
    q("feeling", "Blocage", "Comment te sens-tu quand tu penses à la fin de la relation ?", "Ton état émotionnel influence chaque message.", [
      ["sad", "Tristesse profonde"], ["anxious", "Anxiété et urgence"], ["angry", "Colère ou frustration"], ["hope", "J’ai encore de l’espoir"],
    ]),
    q("frequency", "Blocage", "À quelle fréquence revis-tu les moments de la relation ou vérifies-tu ses réseaux ?", "Cela nous aide à doser le rythme de tes prochaines phrases.", [
      ["daily", "Tous les jours"], ["weekly", "Quelques fois par semaine"], ["rarely", "Rarement"], ["never", "Je ne fais pas ça"],
    ]),
    q("anxiety", "Profil", "Cette situation affecte-t-elle d’autres domaines de ta vie ?", "Dernière ligne droite avant ton diagnostic.", [
      ["emotional", "Ma santé émotionnelle"], ["work", "Mon travail et ma concentration"], ["sleep", "Mon sommeil et ma routine"], ["all", "Toutes les options précédentes"],
    ]),
    q("wish", "Objectif", "Quel résultat aimerais-tu le plus atteindre maintenant ?", "Ton objectif définit tes premières phrases.", [
      ["rebuild", "Reconstruire la relation définitivement"], ["talk", "Qu’il me reparle"], ["feel", "Qu’il ressente à nouveau quelque chose pour moi"], ["path", "Comprendre s’il existe encore un chemin"],
    ]),
    q("commitment", "Profil", "S’il existait un plan clair, étape par étape, pourrais-tu le suivre sans agir sous l’impulsion ?", "Dernière question avant ton diagnostic.", [
      ["yes", "Oui. Je ne veux plus continuer à me tromper"], ["anxiety", "Oui, mais mon anxiété me fait agir trop tôt"], ["fear", "J’ai peur de faire quelque chose de mal"], ["quick", "Je veux seulement une solution rapide"],
    ]),
    q("style", "Profil", her ? `${her}, quel ton te ressemble le plus ?` : "Quel ton te ressemble le plus ?", "Tes phrases doivent sonner comme toi, pas comme un copier-coller.", [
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
    title: "Ton point de départ est clair",
    text: "La suite du quiz s’adapte maintenant à ta situation, au lieu de te donner un résultat générique.",
  },
  blocker: {
    title: "Ton blocage principal se dessine",
    text: "Ce n’est pas seulement une question de phrase : le ton, le timing et ce que tu évites de dire comptent autant.",
  },
  scenario: {
    title: "Ton style de réponse est identifié",
    text: "Ton profil tiendra compte de ton réflexe actuel pour te proposer une formulation plus juste, sans te faire jouer un personnage.",
  },
  duration: {
    title: "Le rythme de ton plan est défini",
    text: "Selon la durée de la situation, la relance doit être progressive ou plus affirmée. Ton plan de 7 jours en tiendra compte.",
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
    a: "Un accès immédiat au Code de la Reconquête et à l’application Phrases Obsession : les 3 phases (Récupération, Réallumage, Réattraction), les 4 techniques nommées, le mode SOS, le simulateur de conversation, le plan de 7 jours et le journal. L’accès est envoyé par e-mail après confirmation du paiement.",
  },
  {
    q: "Est-ce adapté à ma situation ?",
    a: "Le programme couvre plusieurs contextes : nouvelle rencontre, homme distant, couple en perte de complicité et reprise de contact avec un ex. Ton résultat de quiz indique par où commencer.",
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

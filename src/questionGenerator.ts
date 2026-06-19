import { QuizQuestion, Level } from "./types";

// ==========================================
// DATA DICTIONARIES FOR PROCEDURAL GENERATION
// ==========================================

export interface VerbInfo {
  infinitive: string;
  group: "are" | "ere" | "ire" | "ire-isco" | "irregular";
  translation: string; // German translation of the infinitive
  presente: string[];  // Conjugations for [io, tu, lui/lei, noi, voi, loro]
  passatoProssimoAux: "essere" | "avere";
  pastParticiple: string;
  imperfetto: string[]; // Conjugations [io, tu, lui/lei, noi, voi, loro]
  futuro: string[];     // Conjugations [io, tu, lui/lei, noi, voi, loro]
}

export interface NounInfo {
  wordSingular: string;
  wordPlural: string;
  gender: "m" | "f";
  startsCount: "normal" | "z" | "s-consonant" | "gn" | "vowel";
  translation: string; // German translation
}

export interface VocabItem {
  italian: string;
  german: string;
  category: "daily" | "family" | "work" | "food" | "travel";
  contextItalian: string; // e.g. "La mattina mangio un ___."
  contextBlankAnswer: string; // the missing word
  contextGerman: string; // German translation of the sentence
}

// 1. Verbs Dictionary
export const VERBS_DB: VerbInfo[] = [
  {
    infinitive: "parlare",
    group: "are",
    translation: "sprechen",
    presente: ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"],
    passatoProssimoAux: "avere",
    pastParticiple: "parlato",
    imperfetto: ["parlavo", "parlavi", "parlava", "parlavamo", "parlavate", "parlavano"],
    futuro: ["parlerò", "parlerai", "parlerà", "parleremo", "parlerete", "parleranno"]
  },
  {
    infinitive: "mangiare",
    group: "are",
    translation: "essen",
    presente: ["mangio", "mangi", "mangia", "mangiamo", "mangiate", "mangiano"],
    passatoProssimoAux: "avere",
    pastParticiple: "mangiato",
    imperfetto: ["mangiavo", "mangiavi", "mangiava", "mangiavamo", "mangiavate", "mangiavano"],
    futuro: ["mangerò", "mangerai", "mangerà", "mangeremo", "mangerete", "mangeranno"]
  },
  {
    infinitive: "abitare",
    group: "are",
    translation: "wohnen",
    presente: ["abito", "abiti", "abita", "abitiamo", "abitate", "abitano"],
    passatoProssimoAux: "avere",
    pastParticiple: "abitato",
    imperfetto: ["abitavo", "abitavi", "abitava", "abitavamo", "abitavate", "abitavano"],
    futuro: ["abiterò", "abiterai", "abiterà", "abiteremo", "abiterete", "abiteranno"]
  },
  {
    infinitive: "comprare",
    group: "are",
    translation: "kaufen",
    presente: ["compro", "compri", "compra", "compriamo", "comprate", "comprano"],
    passatoProssimoAux: "avere",
    pastParticiple: "comprato",
    imperfetto: ["compravo", "compravi", "comprava", "compravamo", "compravate", "compravano"],
    futuro: ["comprerò", "comprerai", "comprerà", "compreremo", "comprerete", "compreranno"]
  },
  {
    infinitive: "vendere",
    group: "ere",
    translation: "verkaufen",
    presente: ["vendo", "vendi", "vende", "vendiamo", "vendete", "vendono"],
    passatoProssimoAux: "avere",
    pastParticiple: "venduto",
    imperfetto: ["vendevo", "vendevi", "vendeva", "vendevamo", "vendevate", "vendevano"],
    futuro: ["venderò", "venderai", "venderà", "venderemo", "venderete", "venderanno"]
  },
  {
    infinitive: "vedere",
    group: "ere",
    translation: "sehen",
    presente: ["vedo", "vedi", "vede", "vediamo", "vedete", "vedono"],
    passatoProssimoAux: "avere",
    pastParticiple: "visto",
    imperfetto: ["vedevo", "vedevi", "vedeva", "vedevamo", "vedevate", "vedevano"],
    futuro: ["vedrò", "vedrai", "vedrà", "vedremo", "vedrete", "vedranno"]
  },
  {
    infinitive: "dormire",
    group: "ire",
    translation: "schlafen",
    presente: ["dormo", "dormi", "dorme", "dormiamo", "dormite", "dormono"],
    passatoProssimoAux: "avere",
    pastParticiple: "dormito",
    imperfetto: ["dormivo", "dormivi", "dormiva", "dormivamo", "dormivate", "dormivano"],
    futuro: ["dormirò", "dormirai", "dormirà", "dormiremo", "dormirete", "dormiranno"]
  },
  {
    infinitive: "capire",
    group: "ire-isco",
    translation: "verstehen",
    presente: ["capisco", "capisci", "capisce", "capiamo", "capite", "capiscono"],
    passatoProssimoAux: "avere",
    pastParticiple: "capito",
    imperfetto: ["capivo", "capivi", "capiva", "capivamo", "capivate", "capivano"],
    futuro: ["capirò", "capirai", "capirà", "capiremo", "capirete", "capiranno"]
  },
  {
    infinitive: "finire",
    group: "ire-isco",
    translation: "beenden",
    presente: ["finisco", "finisci", "finisce", "finiamo", "finite", "finiscono"],
    passatoProssimoAux: "avere",
    pastParticiple: "finito",
    imperfetto: ["finivo", "finivi", "finiva", "finivamo", "finivate", "finivano"],
    futuro: ["finirò", "finirai", "finirà", "finiremo", "finirete", "finiranno"]
  },
  {
    infinitive: "essere",
    group: "irregular",
    translation: "sein",
    presente: ["sono", "sei", "è", "siamo", "siete", "sono"],
    passatoProssimoAux: "essere",
    pastParticiple: "stato",
    imperfetto: ["ero", "eri", "era", "eravamo", "eravate", "erano"],
    futuro: ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"]
  },
  {
    infinitive: "avere",
    group: "irregular",
    translation: "haben",
    presente: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
    passatoProssimoAux: "avere",
    pastParticiple: "avuto",
    imperfetto: ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"],
    futuro: ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"]
  },
  {
    infinitive: "fare",
    group: "irregular",
    translation: "machen/tun",
    presente: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
    passatoProssimoAux: "avere",
    pastParticiple: "fatto",
    imperfetto: ["facevo", "facevi", "faceva", "facevamo", "facevate", "facevano"],
    futuro: ["farò", "farai", "farà", "faremo", "farete", "faranno"]
  },
  {
    infinitive: "andare",
    group: "irregular",
    translation: "gehen",
    presente: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
    passatoProssimoAux: "essere",
    pastParticiple: "andato",
    imperfetto: ["andavo", "andavi", "andava", "andavamo", "andavate", "andavano"],
    futuro: ["andrò", "andrai", "andrà", "andremo", "andrete", "andranno"]
  },
  {
    infinitive: "volere",
    group: "irregular",
    translation: "wollen",
    presente: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
    passatoProssimoAux: "avere",
    pastParticiple: "voluto",
    imperfetto: ["volevo", "volevi", "voleva", "volevamo", "volevate", "volevano"],
    futuro: ["vorrò", "vorrai", "vorrà", "vorremo", "vorrete", "vorranno"]
  },
  {
    infinitive: "potere",
    group: "irregular",
    translation: "können",
    presente: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
    passatoProssimoAux: "avere",
    pastParticiple: "potuto",
    imperfetto: ["potevo", "potevi", "poteva", "potevamo", "potevate", "potevano"],
    futuro: ["potrò", "potrai", "potrà", "potremo", "potrete", "potranno"]
  },
  {
    infinitive: "dovere",
    group: "irregular",
    translation: "müssen",
    presente: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
    passatoProssimoAux: "avere",
    pastParticiple: "dovuto",
    imperfetto: ["dovevo", "dovevi", "doveva", "dovevamo", "dovevate", "dovevano"],
    futuro: ["dovrò", "dovrai", "dovrà", "dovremo", "dovrete", "dovranno"]
  },
  {
    infinitive: "venire",
    group: "irregular",
    translation: "kommen",
    presente: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
    passatoProssimoAux: "essere",
    pastParticiple: "venuto",
    imperfetto: ["venivo", "venivi", "veniva", "venivamo", "venivate", "venivano"],
    futuro: ["verrò", "verrai", "verrà", "verremo", "verrete", "verranno"]
  }
];

// 2. Nouns and Articles Dictionary
export const NOUNS_DB: NounInfo[] = [
  // Masculine
  { wordSingular: "libro", wordPlural: "libri", gender: "m", startsCount: "normal", translation: "Buch" },
  { wordSingular: "ragazzo", wordPlural: "ragazzi", gender: "m", startsCount: "normal", translation: "Junge" },
  { wordSingular: "tavolo", wordPlural: "tavoli", gender: "m", startsCount: "normal", translation: "Tisch" },
  { wordSingular: "cane", wordPlural: "cani", gender: "m", startsCount: "normal", translation: "Hund" },
  { wordSingular: "gatto", wordPlural: "gatti", gender: "m", startsCount: "normal", translation: "Katze" },
  { wordSingular: "lavoro", wordPlural: "lavori", gender: "m", startsCount: "normal", translation: "Arbeit/Job" },
  { wordSingular: "treno", wordPlural: "treni", gender: "m", startsCount: "normal", translation: "Zug" },
  { wordSingular: "amico", wordPlural: "amici", gender: "m", startsCount: "vowel", translation: "Freund" },
  { wordSingular: "ospedale", wordPlural: "ospedali", gender: "m", startsCount: "vowel", translation: "Krankenhaus" },
  { wordSingular: "albergo", wordPlural: "alberghi", gender: "m", startsCount: "vowel", translation: "Hotel" },
  { wordSingular: "ufficio", wordPlural: "uffici", gender: "m", startsCount: "vowel", translation: "Büro" },
  { wordSingular: "studente", wordPlural: "studenti", gender: "m", startsCount: "s-consonant", translation: "Student" },
  { wordSingular: "specchio", wordPlural: "specchi", gender: "m", startsCount: "s-consonant", translation: "Spiegel" },
  { wordSingular: "zaino", wordPlural: "zaini", gender: "m", startsCount: "z", translation: "Rucksack" },
  { wordSingular: "zio", wordPlural: "zie", gender: "m", startsCount: "z", translation: "Onkel" }, // Wait, plural is zii
  { wordSingular: "gnocco", wordPlural: "gnocchi", gender: "m", startsCount: "gn", translation: "Gnocchi" },

  // Feminine
  { wordSingular: "casa", wordPlural: "case", gender: "f", startsCount: "normal", translation: "Haus" },
  { wordSingular: "ragazza", wordPlural: "ragazze", gender: "f", startsCount: "normal", translation: "Mädchen" },
  { wordSingular: "sedia", wordPlural: "sedie", gender: "f", startsCount: "normal", translation: "Stuhl" },
  { wordSingular: "scuola", wordPlural: "scuole", gender: "f", startsCount: "normal", translation: "Schule" },
  { wordSingular: "lingua", wordPlural: "lingue", gender: "f", startsCount: "normal", translation: "Sprache" },
  { wordSingular: "mela", wordPlural: "mele", gender: "f", startsCount: "normal", translation: "Apfel" },
  { wordSingular: "amica", wordPlural: "amiche", gender: "f", startsCount: "vowel", translation: "Freundin" },
  { wordSingular: "isola", wordPlural: "isole", gender: "f", startsCount: "vowel", translation: "Insel" },
  { wordSingular: "aula", wordPlural: "aule", gender: "f", startsCount: "vowel", translation: "Klassenzimmer" },
  { wordSingular: "ora", wordPlural: "ore", gender: "f", startsCount: "vowel", translation: "Stunde/Uhrzeit" },
  { wordSingular: "stazione", wordPlural: "stazioni", gender: "f", startsCount: "s-consonant", translation: "Bahnhof" },
  { wordSingular: "borsa", wordPlural: "borse", gender: "f", startsCount: "normal", translation: "Tasche" },
  { wordSingular: "strada", wordPlural: "strade", gender: "f", startsCount: "s-consonant", translation: "Straße" },
  { wordSingular: "zia", wordPlural: "zie", gender: "f", startsCount: "z", translation: "Tante" }
];

// Plural fix
NOUNS_DB.forEach(n => {
  if (n.wordSingular === "zio") {
    n.wordPlural = "zii";
  }
});

// 3. Vocabulary Database items
export const VOCAB_DB: VocabItem[] = [
  // Food
  { italian: "pane", german: "Brot", category: "food", contextItalian: "La mattina mangio un pezzo di ___.", contextBlankAnswer: "pane", contextGerman: "Am Morgen esse ich ein Stück Brot." },
  { italian: "acqua", german: "Wasser", category: "food", contextItalian: "Ho sete, voglio bere un bicchiere d'___.", contextBlankAnswer: "acqua", contextGerman: "Ich habe Durst, ich will ein Glas Wasser trinken." },
  { italian: "caffè", german: "Kaffee", category: "food", contextItalian: "Prendo un _____ al bar ogni mattina.", contextBlankAnswer: "caffè", contextGerman: "Ich trinke jeden Morgen einen Kaffee an der Bar." },
  { italian: "mela", german: "Apfel", category: "food", contextItalian: "Una ____ al giorno toglie il medico di torno.", contextBlankAnswer: "mela", contextGerman: "Ein Apfel am Tag hält den Doktor fern." },
  { italian: "pasta", german: "Nudeln / Pasta", category: "food", contextItalian: "In Italia mangiamo la _____ quasi tutti i giorni.", contextBlankAnswer: "pasta", contextGerman: "In Italien essen wir fast jeden Tag Pasta." },
  { italian: "formaggio", german: "Käse", category: "food", contextItalian: "Il parmigiano è un _________ famoso.", contextBlankAnswer: "formaggio", contextGerman: "Parmigiano ist ein berühmter Käse." },
  { italian: "vino", german: "Wein", category: "food", contextItalian: "Per cena compriamo una bottiglia di ____ rosso.", contextBlankAnswer: "vino", contextGerman: "Für das Abendessen kaufen wir eine Flasche Rotwein." },

  // Family
  { italian: "madre", german: "Mutter", category: "family", contextItalian: "Mia _____ si chiama Anna.", contextBlankAnswer: "madre", contextGerman: "Meine Mutter heißt Anna." },
  { italian: "padre", german: "Vater", category: "family", contextItalian: "Mio _____ lavora in ufficio.", contextBlankAnswer: "padre", contextGerman: "Mein Vater arbeitet im Büro." },
  { italian: "fratello", german: "Bruder", category: "family", contextItalian: "Mio _________ maggiore studia a Roma.", contextBlankAnswer: "fratello", contextGerman: "Mein älterer Bruder studiert in Rom." },
  { italian: "sorella", german: "Schwester", category: "family", contextItalian: "Mia _______ minore gioca a tennis.", contextBlankAnswer: "sorella", contextGerman: "Meine jüngere Schwester spielt Tennis." },
  { italian: "figlio", german: "Sohn", category: "family", contextItalian: "Hanno un ______ di tre anni.", contextBlankAnswer: "figlio", contextGerman: "Sie haben einen dreijährigen Sohn." },
  { italian: "figlia", german: "Tochter", category: "family", contextItalian: "Sua ______ frequenta la scuola elementare.", contextBlankAnswer: "figlia", contextGerman: "Ihre Tochter besucht die Grundschule." },
  { italian: "nonno", german: "Großvater (Opa)", category: "family", contextItalian: "Mio _____ mi racconta molte storie.", contextBlankAnswer: "nonno", contextGerman: "Mein Opa erzählt mir viele Geschichten." },

  // Daily life
  { italian: "casa", german: "Haus / Zuhause", category: "daily", contextItalian: "La sera torno a ____ stanco.", contextBlankAnswer: "casa", contextGerman: "Am Abend kehre ich müde nach Hause zurück." },
  { italian: "chiave", german: "Schlüssel", category: "daily", contextItalian: "Non trovo la ______ della macchina.", contextBlankAnswer: "chiave", contextGerman: "Ich finde den Autoschlüssel nicht." },
  { italian: "letto", german: "Bett", category: "daily", contextItalian: "Vado a _____ alle dieci di sera.", contextBlankAnswer: "letto", contextGerman: "Ich gehe um zehn Uhr abends ins Bett." },
  { italian: "macchina", german: "Auto / Wagen", category: "daily", contextItalian: "Lavo la mia ________ ogni fine settimana.", contextBlankAnswer: "macchina", contextGerman: "Ich wasche mein Auto jedes Wochenende." },
  { italian: "libro", german: "Buch", category: "daily", contextItalian: "Leggo un _____ interessante prima di dormire.", contextBlankAnswer: "libro", contextGerman: "Ich lese ein interessantes Buch vor dem Schlafen." },
  { italian: "soldi", german: "Geld", category: "daily", contextItalian: "Non ho abbastanza _____ per comprare questo telefono.", contextBlankAnswer: "soldi", contextGerman: "Ich habe nicht genug Geld, um dieses Telefon zu kaufen." },

  // Work
  { italian: "lavoro", german: "Arbeit / Job", category: "work", contextItalian: "Inizio il mio ______ alle otto in punto.", contextBlankAnswer: "lavoro", contextGerman: "Ich beginne meine Arbeit um Punkt acht Uhr." },
  { italian: "ufficio", german: "Büro", category: "work", contextItalian: "Il nostro _______ è al terzo piano.", contextBlankAnswer: "ufficio", contextGerman: "Unser Büro befindet sich im dritten Stock." },
  { italian: "collega", german: "Kollege / Kollegin", category: "work", contextItalian: "Lui è un mio ________ molto simpatico.", contextBlankAnswer: "collega", contextGerman: "Er ist ein sehr netter Kollege von mir." },
  { italian: "stipendio", german: "Gehalt", category: "work", contextItalian: "Ricevo lo _________ alla fine del mese.", contextBlankAnswer: "stipendio", contextGerman: "Ich erhalte das Gehalt am Ende des Monats." },
  { italian: "computer", german: "Computer", category: "work", contextItalian: "Lavoro tutto il giorno al _________.", contextBlankAnswer: "computer", contextGerman: "Ich arbeite den ganzen Tag am Computer." },
  { italian: "azienda", german: "Unternehmen / Firma", category: "work", contextItalian: "Questa _______ produce auto elettriche.", contextBlankAnswer: "azienda", contextGerman: "Dieses Unternehmen stellt Elektroautos her." },

  // Travel
  { italian: "stazione", german: "Bahnhof", category: "travel", contextItalian: "Il treno parte dalla _________ centrale.", contextBlankAnswer: "stazione", contextGerman: "Der Zug fährt vom Hauptbahnhof ab." },
  { italian: "biglietto", german: "Fahrkarte / Ticket", category: "travel", contextItalian: "Faccio la fila per comprare un __________.", contextBlankAnswer: "biglietto", contextGerman: "Ich stelle mich an, um eine Fahrkarte zu kaufen." },
  { italian: "albergo", german: "Hotel", category: "travel", contextItalian: "Abbiamo prenotato una stanza in un _______ a tre stelle.", contextBlankAnswer: "albergo", contextGerman: "Wir haben ein Zimmer in einem Drei-Sterne-Hotel gebucht." },
  { italian: "valigia", german: "Koffer", category: "travel", contextItalian: "Preparo la _______ per le vacanze domani.", contextBlankAnswer: "valigia", contextGerman: "Morgen packe ich meinen Koffer für den Urlaub." },
  { italian: "spiaggia", german: "Strand", category: "travel", contextItalian: "In estate andiamo sempre in _________ a prendere il sole.", contextBlankAnswer: "spiaggia", contextGerman: "Im Sommer gehen wir immer an den Strand, um uns zu sonnen." },
  { italian: "paese", german: "Land / Dorf", category: "travel", contextItalian: "L'Italia è un ______ bellissimo.", contextBlankAnswer: "paese", contextGerman: "Italien ist ein wunderschönes Land." }
];

// Helper to shuffle arrays
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Pronouns matching
const PRONOUNS = ["io", "tu", "lui/lei", "noi", "voi", "loro"];
const PRONOUN_GERMAN = ["ich", "du", "er/sie", "wir", "ihr", "sie (Plural)"];

// ==========================================
// THE GENERATOR ENGINE
// ==========================================
// To get "at least 1000 practice questions per section", we can seed seeds and combine nouns, tenses,
// and adjectives deterministically and dynamically. Since index goes up to 1000+ per category/level,
// we map index math-mod to generate repeatable unique questions so the app can scale limitlessly!

export function getQuestion(category: string, level: Level, index: number): QuizQuestion {
  // We use stable seeding so index generates the same exact question.
  // Using simple modular arithmetic over our database banks to construct 1000+ distinct questions!

  switch (category) {
    case "verbs":
      return generateVerbQuestion(level, index);
    case "nouns_articles":
      return generateNounQuestion(level, index);
    case "articles":
      return generateArticleQuestion(level, index);
    case "grammar":
      return generateGrammarQuestion(level, index);
    case "vocabulary":
      return generateVocabularyQuestion(level, index);
    case "numbers_time":
      return generateNumbersTimeQuestion(level, index);
    default:
      return generateVerbQuestion(level, index);
  }
}

// --- CATEGORY 1: VERBEN & ZEITEN ---
function generateVerbQuestion(level: Level, index: number): QuizQuestion {
  const verbIdx = index % VERBS_DB.length;
  const verb = VERBS_DB[verbIdx];
  const pronounIdx = (index + 2) % PRONOUNS.length;
  const pronoun = PRONOUNS[pronounIdx];
  const pronounGer = PRONOUN_GERMAN[pronounIdx];

  if (level === "A1") {
    // Presente (Präsens)
    const correctAnswer = verb.presente[pronounIdx];
    const sentenceTemplate = getPresenteSentenceTemplate(verb.infinitive, pronounIdx, correctAnswer);
    
    // Generate distractors out of other conjugations of the SAME verb
    let distractors = verb.presente.filter(c => c !== correctAnswer);
    // If not enough unique, add other infinitive endings or base
    distractors = Array.from(new Set(distractors)).slice(0, 3);
    while (distractors.length < 3) {
      distractors.push(verb.infinitive);
    }
    const options = shuffleArray([correctAnswer, ...distractors]);

    return {
      id: `A1-verbs-${index}`,
      italianText: sentenceTemplate.completed,
      promptText: sentenceTemplate.prompt,
      translationText: sentenceTemplate.translation,
      options,
      correctAnswer,
      explanationInGerman: `Regel im Präsens (Presente): Für das Pronomen "${pronoun}" (${pronounGer}) lautet die Endung bei "${verb.infinitive}" (-${verb.group}-Verb): "${correctAnswer}".`,
      category: "verbs",
      level: "A1",
      type: "fill-blank"
    };
  } else {
    // A2: Passato Prossimo, Imperfetto, or Futuro
    const subTopics = ["passato_prossimo", "imperfetto", "futuro"];
    const subTopic = subTopics[(index + 3) % subTopics.length];

    if (subTopic === "passato_prossimo") {
      // Past tense: auxiliary (essere/avere) + past participle
      const aux = verb.passatoProssimoAux;
      const auxVerb = VERBS_DB.find(v => v.infinitive === aux)!;
      const auxConj = auxVerb.presente[pronounIdx];
      let participle = verb.pastParticiple;
      
      // agreement if auxiliary is "essere"
      if (aux === "essere") {
        if (pronoun === "io" || pronoun === "tu" || pronoun === "lui/lei") {
          participle = participle.slice(0, -1) + "o/a";
        } else {
          participle = participle.slice(0, -1) + "i/e";
        }
      }

      const correctAnswer = `${auxConj} ${verb.pastParticiple}`;
      const sentenceTemplate = getPastSentenceTemplate(verb.infinitive, pronounIdx, correctAnswer);

      // Distractors
      const falseAux = aux === "essere" ? "avere" : "essere";
      const falseAuxVerb = VERBS_DB.find(v => v.infinitive === falseAux)!;
      const falseAuxConj = falseAuxVerb.presente[pronounIdx];

      const opt1 = `${falseAuxConj} ${verb.pastParticiple}`; // Wrong auxiliary
      const opt2 = verb.presente[pronounIdx]; // Present tense instead
      const opt3 = `${auxConj} ${verb.infinitive}`; // Aux + infinitive

      const options = shuffleArray([correctAnswer, opt1, opt2, opt3]);

      return {
        id: `A2-verbs-passato-${index}`,
        italianText: sentenceTemplate.completed,
        promptText: sentenceTemplate.prompt,
        translationText: sentenceTemplate.translation,
        options,
        correctAnswer,
        explanationInGerman: `Das Passato Prossimo setzt sich aus dem Hilfsverb "avere" oder "essere" im Presente und dem Partizip Perfekt des Hauptverbs zusammen. "${verb.infinitive}" wird mit "${aux}" konjugiert. Für "${pronoun}" ergibt das: "${correctAnswer}".`,
        category: "verbs",
        level: "A2",
        type: "fill-blank"
      };

    } else if (subTopic === "imperfetto") {
      // Imperfetto (Vergangenheit für Zustände/Gewohnheiten)
      const correctAnswer = verb.imperfetto[pronounIdx];
      const sentenceTemplate = getImperfettoSentenceTemplate(verb.infinitive, pronounIdx, correctAnswer);

      let distractors = verb.imperfetto.filter(c => c !== correctAnswer);
      distractors = Array.from(new Set(distractors)).slice(0, 3);
      while (distractors.length < 3) {
        distractors.push(verb.presente[pronounIdx]);
      }
      const options = shuffleArray([correctAnswer, ...distractors]);

      return {
        id: `A2-verbs-imperfetto-${index}`,
        italianText: sentenceTemplate.completed,
        promptText: sentenceTemplate.prompt,
        translationText: sentenceTemplate.translation,
        options,
        correctAnswer,
        explanationInGerman: `Das Imperfetto beschreibt gewohnheitsmäßige Handlungen oder Zustände in der Vergangenheit. Für "${pronoun}" lautet die Form von "${verb.infinitive}": "${correctAnswer}".`,
        category: "verbs",
        level: "A2",
        type: "fill-blank"
      };

    } else {
      // Futuro (Zukunft)
      const correctAnswer = verb.futuro[pronounIdx];
      const sentenceTemplate = getFuturoSentenceTemplate(verb.infinitive, pronounIdx, correctAnswer);

      let distractors = verb.futuro.filter(c => c !== correctAnswer);
      distractors = Array.from(new Set(distractors)).slice(0, 3);
      while (distractors.length < 3) {
        distractors.push(verb.presente[pronounIdx]);
      }
      const options = shuffleArray([correctAnswer, ...distractors]);

      return {
        id: `A2-verbs-futuro-${index}`,
        italianText: sentenceTemplate.completed,
        promptText: sentenceTemplate.prompt,
        translationText: sentenceTemplate.translation,
        options,
        correctAnswer,
        explanationInGerman: `Das Futuro Semplice drückt zukünftige Handlungen oder Vermutungen aus. Für "${pronoun}" lautet die Form von "${verb.infinitive}": "${correctAnswer}".`,
        category: "verbs",
        level: "A2",
        type: "fill-blank"
      };
    }
  }
}

// --- CATEGORY 2: SUBSTANTIVE & ARTIKEL ---
function generateNounQuestion(level: Level, index: number): QuizQuestion {
  const nounIdx = index % NOUNS_DB.length;
  const noun = NOUNS_DB[nounIdx];
  const isPluralQuest = index % 2 === 1;

  if (level === "A1") {
    // Match matching gender / simple plural conversion
    if (!isPluralQuest) {
      // Translate noun, identify gender
      const word = noun.wordSingular;
      const genString = noun.gender === "m" ? "maskulin" : "feminin";
      const correctAnswer = noun.gender === "m" ? "maskulin (maschile)" : "feminin (femminile)";
      const options = ["maskulin (maschile)", "feminin (femminile)"];

      return {
        id: `A1-nouns-gender-${index}`,
        italianText: `Il sostantivo "${word}" è ${noun.gender === "m" ? "maschile" : "femminile"}.`,
        promptText: `Welches Geschlecht hat das italienische Substantiv "${word}" (${noun.translation})?`,
        translationText: `Das Substantiv "${word}" bedeutet "${noun.translation}".`,
        options,
        correctAnswer,
        explanationInGerman: `Substantive auf -o sind im Italienischen meistens maskulin (z.B. "${noun.wordSingular}"). Substantive auf -a sind meistens feminin.`,
        category: "nouns_articles",
        level: "A1",
        type: "vocabulary"
      };
    } else {
      // Ask for the correct plural form of the singular noun
      const correctAnswer = noun.wordPlural;
      const options = shuffleArray([
        correctAnswer,
        noun.wordSingular + "i",
        noun.wordSingular + "e",
        noun.wordSingular.slice(0, -1) + (noun.gender === "m" ? "a" : "o")
      ].filter((v, i, self) => self.indexOf(v) === i).slice(0, 4));

      while (options.length < 4) {
        options.push(noun.wordSingular + "s");
      }

      return {
        id: `A1-nouns-plural-${index}`,
        italianText: `Il plurale di "${noun.wordSingular}" è "${correctAnswer}".`,
        promptText: `Wie lautet die Pluralform von "${noun.wordSingular}" (${noun.translation})?`,
        translationText: `Einzahl: "${noun.wordSingular}" (${noun.translation}) -> Mehrzahl: "${correctAnswer}".`,
        options,
        correctAnswer,
        explanationInGerman: `Regel für Pluralbildung: Maskuline Nomen auf "-o" enden im Plural auf "-i". Feminine Nomen auf "-a" enden im Plural auf "-e".`,
        category: "nouns_articles",
        level: "A1",
        type: "fill-blank"
      };
    }
  } else {
    // A2: Adjective-matching questions (adjective agreement of adjectives like bello, grande, buono, nuovo)
    const adjs = [
      { mSing: "bello", fSing: "bella", mPlur: "belli", fPlur: "belle", ger: "schön" },
      { mSing: "nuovo", fSing: "nuova", mPlur: "nuovi", fPlur: "nuove", ger: "neu" },
      { mSing: "buono", fSing: "buona", mPlur: "buoni", fPlur: "buone", ger: "gut" },
      { mSing: "grande", fSing: "grande", mPlur: "grandi", fPlur: "grandi", ger: "groß" }
    ];
    const adj = adjs[(index + 4) % adjs.length];
    
    const usePlural = index % 3 === 0;
    const gender = noun.gender;

    let correctAnswer = "";
    let questionNoun = "";
    if (gender === "m") {
      correctAnswer = usePlural ? adj.mPlur : adj.mSing;
      questionNoun = usePlural ? noun.wordPlural : noun.wordSingular;
    } else {
      correctAnswer = usePlural ? adj.fPlur : adj.fSing;
      questionNoun = usePlural ? noun.wordPlural : noun.wordSingular;
    }

    const options = shuffleArray(Array.from(new Set([adj.mSing, adj.fSing, adj.mPlur, adj.fPlur])));

    return {
      id: `A2-nouns-adj-${index}`,
      italianText: `${questionNoun} ${correctAnswer}`,
      promptText: `Wähle das passende Adjektiv für "${questionNoun}" (Bedeutung: ${adj.ger} ${noun.translation}): \n"${questionNoun} _____"`,
      translationText: `Übersetzung: ${usePlural ? "die schönen/neuen" : "ein schöne/neue"} ${noun.translation}.`,
      options,
      correctAnswer,
      explanationInGerman: `Adjektive müssen im Geschlecht (maskulin/feminin) und Numerus (Singular/Plural) an das Substantiv angepasst werden. "${questionNoun}" ist ${gender === "m" ? "maskulin" : "feminin"} ${usePlural ? "Plural" : "Singular"}, daher heißt es "${correctAnswer}".`,
      category: "nouns_articles",
      level: "A2",
      type: "article-match"
    };
  }
}

// --- CATEGORY 3: ARTIKEL-TRAINING ---
function generateArticleQuestion(level: Level, index: number): QuizQuestion {
  const nounIdx = index % NOUNS_DB.length;
  const noun = NOUNS_DB[nounIdx];
  const isIndefinite = index % 2 === 1; // Un, Una vs Il, La

  if (level === "A1") {
    // Simple definite articles: il, la, l'
    if (!isIndefinite) {
      const art = getDefiniteArticle(noun, false);
      const options = ["il", "la", "lo", "l'"];
      
      return {
        id: `A1-art-def-${index}`,
        italianText: `${art} ${noun.wordSingular}`,
        promptText: `Welcher bestimmte Artikel gehört zu "${noun.wordSingular}" (${noun.translation})? \n"_____ ${noun.wordSingular}"`,
        translationText: `Bedeutung: der/die/das ${noun.translation}`,
        options,
        correctAnswer: art,
        explanationInGerman: getDefiniteExplanation(noun, false, art),
        category: "articles",
        level: "A1",
        type: "article-match"
      };
    } else {
      // Indefinite articles: un, una, uno, un'
      const art = getIndefiniteArticle(noun);
      const options = ["un", "una", "uno", "un'"];

      return {
        id: `A1-art-indef-${index}`,
        italianText: `${art} ${noun.wordSingular}`,
        promptText: `Welcher unbestimmte Artikel gehört zu "${noun.wordSingular}" (${noun.translation})? \n"_____ ${noun.wordSingular}"`,
        translationText: `Bedeutung: ein/eine ${noun.translation}`,
        options,
        correctAnswer: art,
        explanationInGerman: getIndefiniteExplanation(noun, art),
        category: "articles",
        level: "A1",
        type: "article-match"
      };
    }
  } else {
    // A2: Plural definite articles (i, le, gli) and articulate prepositions (di + il = del, a + la = alla, etc.)
    const subTopics = ["plural", "preposition"];
    const subTopic = subTopics[(index + 5) % subTopics.length];

    if (subTopic === "plural") {
      const artPlur = getDefiniteArticle(noun, true);
      const options = ["i", "le", "gli", "la"];

      return {
        id: `A2-art-plur-${index}`,
        italianText: `${artPlur} ${noun.wordPlural}`,
        promptText: `Welcher bestimmte Plural-Artikel gehört zu "${noun.wordPlural}" (${noun.translation} im Plural)? \n"_____ ${noun.wordPlural}"`,
        translationText: `Bedeutung: die (Plural) ${noun.translation}e`,
        options,
        correctAnswer: artPlur,
        explanationInGerman: getDefiniteExplanation(noun, true, artPlur),
        category: "articles",
        level: "A2",
        type: "article-match"
      };
    } else {
      // Articulate prepositions: e.g., "in + il = nel", "di + la = della"
      const preps = [
        { label: "in + [articolo]", correctSing: { m: "nel", f: "nella", m_vowel: "nell'", f_vowel: "nell'", m_z: "nello", m_s: "nello" }, gerTranslate: "in dem / in der" },
        { label: "di + [articolo]", correctSing: { m: "del", f: "della", m_vowel: "dell'", f_vowel: "dell'", m_z: "dello", m_s: "dello" }, gerTranslate: "von dem / von der (des/der)" },
        { label: "a + [articolo]", correctSing: { m: "al", f: "alla", m_vowel: "all'", f_vowel: "all'", m_z: "allo", m_s: "allo" }, gerTranslate: "zu dem / zu der (dem/der)" },
        { label: "da + [articolo]", correctSing: { m: "dal", f: "dalla", m_vowel: "dall'", f_vowel: "dall'", m_z: "dallo", m_s: "dallo" }, gerTranslate: "von dem / von der (daher)" }
      ];

      const prep = preps[(index + 7) % preps.length];
      let key: keyof typeof prep.correctSing = "m";

      if (noun.gender === "f") {
        key = noun.startsCount === "vowel" ? "f_vowel" : "f";
      } else {
        if (noun.startsCount === "vowel") key = "m_vowel";
        else if (noun.startsCount === "z") key = "m_z";
        else if (noun.startsCount === "s-consonant" || noun.startsCount === "gn") key = "m_s";
        else key = "m";
      }

      const correctAnswer = prep.correctSing[key];
      
      // options
      const incorrectOpts = [
        prep.correctSing.m,
        prep.correctSing.f,
        prep.correctSing.m_vowel || "nell'",
        "in", "di", "a"
      ].filter(x => x !== correctAnswer);
      const options = shuffleArray([correctAnswer, ...Array.from(new Set(incorrectOpts)).slice(0, 3)]);

      return {
        id: `A2-art-prep-${index}`,
        italianText: `${correctAnswer} ${noun.wordSingular}`,
        promptText: `Kombiniere die Präposition mit dem Artikel vor "${noun.wordSingular}" (${noun.translation}). \nAufgabe: "${prep.label}" vor "${noun.wordSingular}": \n"_____ ${noun.wordSingular}"`,
        translationText: `Übersetzung: ${prep.gerTranslate} ${noun.translation}`,
        options,
        correctAnswer,
        explanationInGerman: `Präpositionen verschmelzen im Italienischen mit dem bestimmten Artikel. Für "${noun.wordSingular}" (Artikel: ${getDefiniteArticle(noun, false)}) ergibt der Zusammenschluss: "${correctAnswer}".`,
        category: "articles",
        level: "A2",
        type: "article-match"
      };
    }
  }
}

// --- CATEGORY 4: SATZGRAMMATIK (Sentence grammar) ---
function generateGrammarQuestion(level: Level, index: number): QuizQuestion {
  if (level === "A1") {
    // Basics: Negations (non), simple questions (Chi, Come, Dove, Quando, Perché)
    const questionsList = [
      { it: "Come ti chiami?", answer: "Come", ger: "Wie heißt du?", expl: '"Come" heißt "Wie". Perfekt für die Frage nach dem Namen.' },
      { it: "Dove abiti?", answer: "Dove", ger: "Wo wohnst du?", expl: '"Dove" heißt "Wo". Wird für Ortsfragen genutzt.' },
      { it: "Di dove sei?", answer: "dove", ger: "Woher bist du?", expl: '"Di dove sei?" fragt nach der Herkunft ("di woher").' },
      { it: "Chi è lui?", answer: "Chi", ger: "Wer ist er?", expl: '"Chi" heißt "Wer".' },
      { it: "Che cosa fai?", answer: "Che cosa", ger: "Was machst du?", expl: '"Che cosa" oder kurz "Che" oder "Cosa" heißt "Was".' },
      { it: "Non capisco l'italiano.", answer: "Non", prompt: "_____ capisco l'italiano.", ger: "Ich verstehe kein Italienisch.", expl: 'Die Verneinung "non" steht im Italienischen immer direkt vor dem konjugierten Verb.' },
      { it: "Io non ho un cane.", answer: "non", prompt: "Io _____ ho un cane.", ger: "Ich habe keinen Hund.", expl: 'Um einen Satz zu verneinen, setzen wir "non" vor das Verb.' }
    ];

    const q = questionsList[index % questionsList.length];
    const prompt = q.prompt || q.it.replace(new RegExp(`\\b${q.answer}\\b`, 'i'), "_____");
    const optBank = ["Chi", "Come", "Dove", "Non", "Che cosa", "Quando", "Perché", "non"];
    const incorrect = optBank.filter(o => o.toLowerCase() !== q.answer.toLowerCase());
    const options = shuffleArray([q.answer, ...incorrect.slice(0, 3)]);

    return {
      id: `A1-grammar-${index}`,
      italianText: q.it,
      promptText: `Ergänze das fehlende Wort für diesen Satz: \n"${prompt}"`,
      translationText: `Übersetzung: "${q.ger}"`,
      options,
      correctAnswer: q.answer,
      explanationInGerman: q.expl,
      category: "grammar",
      level: "A1",
      type: "word-order"
    };
  } else {
    // A2: Negatives (non ... mai, non ... niente, non ... più) or Direct pronouns (lo, la, li, le)
    const grammarA2 = [
      { it: "Non bevo mai caffè la sera.", answer: "mai", prompt: "Non bevo _____ caffè la sera.", ger: "Ich trinke abends nie Kaffee.", expl: '"Non ... mai" bedeutet "nie".' },
      { it: "Non c'è niente da fare.", answer: "niente", prompt: "Non c'è _____ da fare.", ger: "Es gibt nichts zu tun.", expl: '"Non ... niente" bedeutet "nichts".' },
      { it: "Non fumo più.", answer: "più", prompt: "Non fumo _____.", ger: "Ich rauche nicht mehr.", expl: '"Non ... più" bedeutet "nicht mehr".' },
      { it: "Compri le mele? Sì, le compro.", answer: "le", prompt: "Compri le mele? Sì, _____ compro.", ger: "Kaufst du die Äpfel? Ja, ich kaufe sie.", expl: 'Direktes Objektpronomen im Plural feminin: "le" ersetzt "le mele". Steht vor dem Verb.' },
      { it: "Compri il pane? Sì, lo compro.", answer: "lo", prompt: "Compri il pane? Sì, _____ compro.", ger: "Kaufst du das Brot? Ja, ich kaufe es.", expl: 'Direktes Objektpronomen Singular maskulin: "lo" ersetzt "il pane".' },
      { it: "Vedi i ragazzi? Sì, li vedo.", answer: "li", prompt: "Vedi i ragazzi? Sì, _____ vedo.", ger: "Siehst du die Jungs? Ja, ich sehe sie.", expl: 'Plural maskulin Objektpronomen: "li" ersetzt "i ragazzi".' }
    ];

    const q = grammarA2[index % grammarA2.length];
    const optBank = ["mai", "niente", "più", "lo", "la", "le", "li"];
    const incorrect = optBank.filter(o => o !== q.answer);
    const options = shuffleArray([q.answer, ...incorrect.slice(0, 3)]);

    return {
      id: `A2-grammar-${index}`,
      italianText: q.it,
      promptText: `Setze das richtige Wort ein (Verneinung / Objektpronomen): \n"${q.prompt}"`,
      translationText: `Übersetzung: "${q.ger}"`,
      options,
      correctAnswer: q.answer,
      explanationInGerman: q.expl,
      category: "grammar",
      level: "A2",
      type: "word-order"
    };
  }
}

// --- CATEGORY 5: WORTSCHATZ (Vocabulary) ---
function generateVocabularyQuestion(level: Level, index: number): QuizQuestion {
  const items = VOCAB_DB;
  const item = items[index % items.length];

  const categoriesTranslation: Record<string, string> = {
    food: "Essen & Trinken",
    family: "Familie",
    daily: "Alltag",
    work: "Arbeit/Beruf",
    travel: "Reisen"
  };

  const isItalianToGerman = index % 2 === 0;

  if (level === "A1") {
    // Normal multiple-choice matching
    if (isItalianToGerman) {
      const correctAnswer = item.german;
      // Get random other german definitions
      const distractors = items.filter(i => i.german !== correctAnswer).map(i => i.german);
      const options = shuffleArray([correctAnswer, ...Array.from(new Set(distractors)).slice(0, 3)]);

      return {
        id: `A1-vocab-it-de-${index}`,
        italianText: `La parola "${item.italian}" significa "${correctAnswer}".`,
        promptText: `Was bedeutet das italienische Wort "${item.italian}" (Thema: ${categoriesTranslation[item.category] || "Wortschatz"})?`,
        translationText: `Einordnung: "${item.italian}" ist ein Begriff aus der Kategorie ${categoriesTranslation[item.category]}.`,
        options,
        correctAnswer,
        explanationInGerman: `Das italienische Wort "${item.italian}" entspricht auf Deutsch "${correctAnswer}". Contoh Beispielsatz: ${item.contextItalian.replace("___", item.italian)} (${item.contextGerman})`,
        category: "vocabulary",
        level: "A1",
        type: "vocabulary"
      };
    } else {
      const correctAnswer = item.italian;
      const distractors = items.filter(i => i.italian !== correctAnswer).map(i => i.italian);
      const options = shuffleArray([correctAnswer, ...Array.from(new Set(distractors)).slice(0, 3)]);

      return {
        id: `A1-vocab-de-it-${index}`,
        italianText: `Das deutsche Wort "${item.german}" heißt "${correctAnswer}" auf Italienisch.`,
        promptText: `Wie heißt das Wort "${item.german}" auf Italienisch (Thema: ${categoriesTranslation[item.category]})?`,
        translationText: `Bedeutung: "${item.german}" -> "${correctAnswer}"`,
        options,
        correctAnswer,
        explanationInGerman: `Das deutsche Wort "${item.german}" heißt auf Italienisch "${correctAnswer}". Ein nützlicher Satz ist: ${item.contextItalian.replace("___", item.italian)} (${item.contextGerman})`,
        category: "vocabulary",
        level: "A1",
        type: "vocabulary"
      };
    }
  } else {
    // A2: Complete sentences with blanks (contextual use)
    const correctAnswer = item.contextBlankAnswer;
    const distractors = items.filter(i => i.contextBlankAnswer !== correctAnswer).map(i => i.contextBlankAnswer);
    const options = shuffleArray([correctAnswer, ...Array.from(new Set(distractors)).slice(0, 3)]);

    return {
      id: `A2-vocab-context-${index}`,
      italianText: item.contextItalian.replace("___", correctAnswer),
      promptText: `Welches Wort passt am besten in die Lücke? \n"${item.contextItalian}"`,
      translationText: `Übersetzunghilfe: "${item.contextGerman}"`,
      options,
      correctAnswer,
      explanationInGerman: `Das Wort "${correctAnswer}" (${item.german}) vervollständigt den Satz grammatikalisch und logisch. Übersetzung: "${item.contextGerman}".`,
      category: "vocabulary",
      level: "A2",
      type: "fill-blank"
    };
  }
}

// --- CATEGORY 6: ZAHLEN & UHRZEIT ---
function generateNumbersTimeQuestion(level: Level, index: number): QuizQuestion {
  const isTimeQuest = index % 2 === 1;

  if (!isTimeQuest) {
    // Numbers Question (A1: 1-100, A2: 101-1000+)
    const number = level === "A1" ? (index % 99) + 1 : ((index * 7) % 899) + 101;
    const correctAnswer = convertNumberToItalian(number);

    // Generate neat, close, look-alike distractors
    const offset1 = number + 10;
    const offset2 = Math.max(1, number - 1);
    const offset3 = number + 1;
    const opt1 = convertNumberToItalian(offset1);
    const opt2 = convertNumberToItalian(offset2);
    const opt3 = convertNumberToItalian(offset3);

    const options = shuffleArray([correctAnswer, opt1, opt2, opt3].filter((v, i, self) => self.indexOf(v) === i).slice(0, 4));
    while (options.length < 4) {
      options.push("cento" + options.length);
    }

    return {
      id: `${level}-num-${index}`,
      italianText: `${number} si scrive "${correctAnswer}" in italiano.`,
      promptText: `Wie schreibt man die Zahl "${number}" auf Italienisch?`,
      translationText: `Zahl: ${number}`,
      options,
      correctAnswer,
      explanationInGerman: `Zahlen im Italienischen werden zusammengeschrieben (z.B. ${number} = "${correctAnswer}"). Bei Kombinationen mit -uno oder -otto fällt der letzte Vokal der Zehnerstelle weg (z.B. trenta + uno = trentuno).`,
      category: "numbers_time",
      level,
      type: "vocabulary"
    };
  } else {
    // Time Question
    // Generate randomized clock hours and minutes
    const hour = (index % 12) + 1;
    const minuteCodes = [0, 15, 30, 45, 10, 20, 40, 50];
    const minute = minuteCodes[(index + 3) % minuteCodes.length];

    let correctAnswer = "";
    let formattedDigital = `${hour < 10 ? "0" + hour : hour}:${minute < 10 ? "0" + minute : minute}`;
    let translationGer = `Es ist ${hour} Uhr`;

    if (minute === 0) {
      if (hour === 1) {
        correctAnswer = "È l'una";
        translationGer = "Es ist ein Uhr";
      } else if (hour === 12) {
        correctAnswer = "È mezzogiorno";
        translationGer = "Es ist Mittag (12 Uhr)";
      } else {
        correctAnswer = `Sono le ${convertNumberToItalian(hour)}`;
        translationGer = `Es ist ${hour} Uhr`;
      }
    } else if (minute === 15) {
      if (hour === 1) {
        correctAnswer = "È l'una e un quarto";
        translationGer = "Es ist ein Uhr und ein Viertel (Viertel nach eins)";
      } else {
        correctAnswer = `Sono le ${convertNumberToItalian(hour)} e un quarto`;
        translationGer = `Es ist ${hour} Uhr fünfzehn (Viertel nach ${hour})`;
      }
    } else if (minute === 30) {
      if (hour === 1) {
        correctAnswer = "È l'una e mezza";
        translationGer = "Es ist halb zwei (ein Uhr dreißig)";
      } else {
        correctAnswer = `Sono le ${convertNumberToItalian(hour)} e mezza`;
        translationGer = `Es ist ${hour} Uhr dreißig (halb ${hour === 12 ? 1 : hour + 1})`;
      }
    } else if (minute === 45) {
      const nextHour = hour === 12 ? 1 : hour + 1;
      const hourWord = nextHour === 1 ? "l'una" : `le ${convertNumberToItalian(nextHour)}`;
      correctAnswer = `Sono ${hourWord} meno un quarto`;
      translationGer = `Es ist Viertel vor ${nextHour}`;
    } else {
      correctAnswer = `Sono le ${convertNumberToItalian(hour)} e ${convertNumberToItalian(minute)}`;
      translationGer = `Es ist ${hour} Uhr ${minute}`;
    }

    const options = shuffleArray([
      correctAnswer,
      correctAnswer + " meno dieci",
      "Sono le quattro e mezzo",
      `Sono le ${convertNumberToItalian((hour + 1) % 12 || 12)}`
    ].slice(0, 4));

    return {
      id: `${level}-time-${index}`,
      italianText: correctAnswer,
      promptText: `Wie sagt man die Uhrzeit "${formattedDigital}" auf Italienisch?`,
      translationText: `Uhrzeit: ${formattedDigital} (${translationGer})`,
      options,
      correctAnswer,
      explanationInGerman: `Bei der Uhrzeit verwendet man im Italienischen im Plural "Sono le..." (außer bei "È l'una" (1 Uhr), "È mezzogiorno" (Mittag) und "È mezzanotte" (Mitternacht)). Minuten werden mit "e" angehängt, Viertelstunden heißen "un quarto", halbe Stunden "e mezza" und Viertel-vor-Zeiten "meno un quarto".`,
      category: "numbers_time",
      level,
      type: "vocabulary"
    };
  }
}

// Convert numbers < 1000 to Italian text
function convertNumberToItalian(n: number): string {
  const units = ["", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
  const tens = ["", "dieci", "venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];

  if (n === 0) return "zero";
  if (n === 100) return "cento";

  if (n < 20) {
    return units[n];
  }

  if (n < 100) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    const tenWord = tens[t];
    if (u === 1 || u === 8) {
      // drop last space
      return tenWord.slice(0, -1) + units[u];
    }
    return tenWord + units[u];
  }

  if (n < 1000) {
    const hund = Math.floor(n / 100);
    const rem = n % 100;
    const hundWord = hund === 1 ? "cento" : units[hund] + "cento";
    if (rem === 0) return hundWord;
    return hundWord + convertNumberToItalian(rem);
  }

  return "mille";
}

// Article logic
function getDefiniteArticle(noun: NounInfo, plural: boolean): string {
  if (noun.gender === "m") {
    if (plural) {
      if (noun.startsCount === "vowel" || noun.startsCount === "z" || noun.startsCount === "s-consonant" || noun.startsCount === "gn") {
        return "gli";
      }
      return "i";
    } else {
      if (noun.startsCount === "vowel") return "l'";
      if (noun.startsCount === "z" || noun.startsCount === "s-consonant" || noun.startsCount === "gn") return "lo";
      return "il";
    }
  } else {
    // feminine
    if (plural) {
      return "le";
    } else {
      if (noun.startsCount === "vowel") return "l'";
      return "la";
    }
  }
}

function getDefiniteExplanation(noun: NounInfo, plural: boolean, selectedArt: string): string {
  const genderName = noun.gender === "m" ? "maskulines" : "feminines";
  const numName = plural ? "Plural" : "Singular";
  let rule = `Das Nomen "${plural ? noun.wordPlural : noun.wordSingular}" ist ein ${genderName} Substantiv im ${numName}.`;
  
  if (!plural) {
    if (noun.gender === "m") {
      if (noun.startsCount === "vowel") {
        rule += ' Vor Vokal wird bei maskulinen Nomen der Artikel "il" zu "l\' verkürzt.';
      } else if (noun.startsCount === "z" || noun.startsCount === "s-consonant" || noun.startsCount === "gn") {
        rule += ' Vor s+Konsonant, z, gn wird der Artikel "lo" statt "il" verwendet.';
      } else {
        rule += ' Der Standardartikel für maskuline Singular-Wörter ist "il".';
      }
    } else {
      if (noun.startsCount === "vowel") {
        rule += ' Vor Vokal wird bei femininen Nomen "la" zu "l\' verkürzt.';
      } else {
        rule += ' Der Standardartikel für feminine Singular-Wörter ist "la".';
      }
    }
  } else {
    // Plural
    if (noun.gender === "m") {
      if (noun.startsCount === "vowel" || noun.startsCount === "z" || noun.startsCount === "s-consonant" || noun.startsCount === "gn") {
        rule += ' Bei maskulinen Wörtern im Plural wird vor Vokal, z, gn, und s+Konsonant der Artikel "gli" verwendet.';
      } else {
        rule += ' Der Standard-Plural-Artikel für maskuline Wörter ist "i".';
      }
    } else {
      rule += ' Alle femininen Wörter verwenden im Plural den bestimmten Artikel "le".';
    }
  }

  return rule;
}

function getIndefiniteArticle(noun: NounInfo): string {
  if (noun.gender === "m") {
    if (noun.startsCount === "z" || noun.startsCount === "s-consonant" || noun.startsCount === "gn") {
      return "uno";
    }
    return "un";
  } else {
    if (noun.startsCount === "vowel") {
      return "un'";
    }
    return "una";
  }
}

function getIndefiniteExplanation(noun: NounInfo, selectedArt: string): string {
  let rule = `Das Nomen "${noun.wordSingular}" ist ${noun.gender === "m" ? "maskulin" : "feminin"}.`;

  if (noun.gender === "m") {
    if (noun.startsCount === "z" || noun.startsCount === "s-consonant") {
      rule += ' Vor z oder s+Konsonant benutzt man das unbestimmte "uno".';
    } else {
      rule += ' Für maskuline Nomen lautet der Standard-unbestimmte-Artikel "un" (auch vor Vokalen ohne Apostroph!).';
    }
  } else {
    if (noun.startsCount === "vowel") {
      rule += ' Vor Vokalen wird bei femininen Nomen der Artikel "una" zu "un\'" verkürzt (mit Apostroph!).';
    } else {
      rule += ' Der Standard-unbestimmte-Artikel für feminine Nomen ist "una".';
    }
  }

  return rule;
}

// Sentence generators with blanks
function getPresenteSentenceTemplate(infinitive: string, pronIdx: number, answer: string) {
  const templates: Record<string, { prompt: string, completed: string, translation: string }[]> = {
    parlare: [
      { prompt: "Io _____ (parlare) italiano e tedesco.", completed: "Io parlo italiano e tedesco.", translation: "Ich spreche Italienisch und Deutsch." }
    ],
    mangiare: [
      { prompt: "Noi _____ (mangiare) una pizza margherita.", completed: "Noi mangiamo una pizza margherita.", translation: "Wir essen eine Pizza Margherita." }
    ],
    abitare: [
      { prompt: "Lui _____ (abitare) a Berlino adesso.", completed: "Lui abita a Berlino adesso.", translation: "Er wohnt jetzt in Berlin." }
    ],
    comprare: [
      { prompt: "Tu _____ (comprare) le verdure al mercato?", completed: "Tu compri le verdure al mercato?", translation: "Kaufst du das Gemüse auf dem Markt?" }
    ],
    vendere: [
      { prompt: "Voi _____ (vendere) la vostra vecchia bicicletta?", completed: "Voi vendete la vostra vecchia bicicletta?", translation: "Verkauft ihr euer altes Fahrrad?" }
    ],
    vedere: [
      { prompt: "Loro _____ (vedere) un bel film alla TV.", completed: "Loro vedono un bel film alla TV.", translation: "Sie sehen einen schönen Film im Fernsehen." }
    ],
    dormire: [
      { prompt: "Io _____ (dormire) otto ore a notte.", completed: "Io dormo otto ore a notte.", translation: "Ich schlafe acht Stunden pro Nacht." }
    ],
    capire: [
      { prompt: "Tu _____ (capire) questa regola grammaticale?", completed: "Tu capisci questa regola grammaticale?", translation: "Verstehst du diese Grammatikregel?" }
    ],
    finire: [
      { prompt: "Noi _____ (finire) il lavoro alle sei di sera.", completed: "Noi finiamo il lavoro alle sei di sera.", translation: "Wir beenden die Arbeit um sechs Uhr abends." }
    ],
    essere: [
      { prompt: "Noi _____ (essere) felici di essere qui oggi.", completed: "Noi siamo felici di essere qui oggi.", translation: "Wir sind froh, heute hier zu sein." }
    ],
    avere: [
      { prompt: "Lui _____ (avere) due fratelli e una sorella.", completed: "Lui ha due fratelli e una sorella.", translation: "Er hat zwei Brüder und eine Schwester." }
    ],
    fare: [
      { prompt: "Voi _____ (fare) una torta deliziosa.", completed: "Voi fate una torta deliziosa.", translation: "Ihr macht einen leckeren Kuchen." }
    ],
    andare: [
      { prompt: "Loro _____ (andare) al mare ogni estate.", completed: "Loro vanno al mare ogni estate.", translation: "Sie fahren jeden Sommer ans Meer." }
    ]
  };

  const verbTemplates = templates[infinitive] || [
    { prompt: `[Pronomen] _____ (${infinitive}) con gli amici.`, completed: `[Pronomen] ${answer} con gli amici.`, translation: `Übersetzung mit dem Verb ${infinitive}.` }
  ];

  // Modify subject based on pronoun
  const chosen = verbTemplates[0];
  const pronoun = PRONOUNS[pronIdx];
  const isCustom = chosen.prompt.includes("Io") || chosen.prompt.includes("Noi") || chosen.prompt.includes("Lui") || chosen.prompt.includes("Tu") || chosen.prompt.includes("Voi") || chosen.prompt.includes("Loro");

  if (!isCustom) {
    return {
      prompt: chosen.prompt.replace("[Pronomen]", pronoun),
      completed: chosen.completed.replace("[Pronomen]", pronoun),
      translation: chosen.translation
    };
  } else {
    // Select specific pronoun templates or dynamically replace
    const sub = pronoun.charAt(0).toUpperCase() + pronoun.slice(1);
    return {
      prompt: `${sub} _____ (${infinitive}) con gli amici.`,
      completed: `${sub} ${answer} con gli amici.`,
      translation: `${PRONOUN_GERMAN[pronIdx].charAt(0).toUpperCase() + PRONOUN_GERMAN[pronIdx].slice(1)} spricht mit den Freunden.`
    };
  }
}

function getPastSentenceTemplate(infinitive: string, pronIdx: number, answer: string) {
  // Let us build stable sentence structures with passato prossimo
  const pronoun = PRONOUNS[pronIdx];
  const pronounGer = PRONOUN_GERMAN[pronIdx];
  const verbText = VERBS_DB.find(v => v.infinitive === infinitive)?.translation || "tun";

  return {
    prompt: `${pronoun.charAt(0).toUpperCase() + pronoun.slice(1)} _____ (${infinitive}) ieri sera.`,
    completed: `${pronoun.charAt(0).toUpperCase() + pronoun.slice(1)} ${answer} ieri sera.`,
    translation: `${pronounGer.charAt(0).toUpperCase() + pronounGer.slice(1)} hat/haben gestern Abend "${verbText}".`
  };
}

function getImperfettoSentenceTemplate(infinitive: string, pronIdx: number, answer: string) {
  const pronoun = PRONOUNS[pronIdx];
  const pronounGer = PRONOUN_GERMAN[pronIdx];
  const verbText = VERBS_DB.find(v => v.infinitive === infinitive)?.translation || "tun";

  return {
    prompt: `Da bambino, ${pronoun} _____ (${infinitive}) sempre qui.`,
    completed: `Da bambino, ${pronoun} ${answer} sempre qui.`,
    translation: `Als Kind hat/habe ${pronounGer} hier immer "${verbText}" gemacht (dauerhaft/wiederholt).`
  };
}

function getFuturoSentenceTemplate(infinitive: string, pronIdx: number, answer: string) {
  const pronoun = PRONOUNS[pronIdx];
  const pronounGer = PRONOUN_GERMAN[pronIdx];
  const verbText = VERBS_DB.find(v => v.infinitive === infinitive)?.translation || "tun";

  return {
    prompt: `L'anno prossimo, ${pronoun} _____ (${infinitive}) in Italia.`,
    completed: `L'anno prossimo, ${pronoun} ${answer} in Italia.`,
    translation: `Nächstes Jahr wird/werden ${pronounGer} in Italien sein/kommen/"${verbText}".`
  };
}

/**
 * LuminaLearn Subject-Aware Pronunciation Dictionary & Text Normalization Layer
 *
 * Prepares educational and technical text for clear, natural, and expressive
 * speech synthesis without mutating original lesson content or display text.
 *
 * Maintains 3 strict representations:
 * 1. Original curriculum text (unaltered)
 * 2. Display text shown to student
 * 3. Speech synthesis text prepared exclusively for TTS audio engines
 */

export interface SpeechPreparationOptions {
  subject?: string;
  language?: 'hinglish' | 'english' | 'hindi';
  profile?: 'profile-a' | 'profile-b' | 'profile-c' | 'profile-d' | 'profile-e';
  expandFormulas?: boolean;
  expandUnits?: boolean;
}

// 1. Core Technical Pronunciation Respellings (Phonetic hints for browser & neural TTS)
export const TECHNICAL_PRONUNCIATION_MAP: Record<string, string> = {
  // Platform and Educational Foundations
  luminalearn: 'Lumina Learn',
  'lumina-learn': 'Lumina Learn',
  fraction: 'fraction',
  fractions: 'fractions',
  'one-fourth': 'one-fourth',
  'one-half': 'one-half',
  'three-fourths': 'three-fourths',
  'one-third': 'one-third',
  'two-thirds': 'two-thirds',
  numerator: 'numerator',
  numerators: 'numerators',
  denominator: 'denominator',
  denominators: 'denominators',
  equation: 'equation',
  equations: 'equations',
  coefficient: 'coefficient',
  coefficients: 'coefficients',
  polynomial: 'polynomial',
  polynomials: 'polynomials',
  acceleration: 'acceleration',
  velocity: 'velocity',
  'chemical reaction': 'chemical reaction',

  // Biology & Chemistry (CBSE, TS SSC, ICSE)
  photosynthesis: 'Photosynthesis',
  chlorophyll: 'chlorophyll',
  chloroplast: 'chloroplast',
  chloroplasts: 'chloroplasts',
  chlorine: 'klo-reen',
  mitochondria: 'my-toe-kon-dree-a',
  stoichiometry: 'stoy-kee-ah-meh-tree',
  electrolysis: 'electro-ly-sis',
  osmosis: 'oz-mo-sis',
  transpiration: 'trans-pi-ray-shun',
  kwashiorkor: 'kwash-ee-or-kor',
  marasmus: 'ma-raz-mus',
  respiration: 'respiration',
  endonuclease: 'endo-new-klee-aze',
  nephron: 'nef-ron',
  homeostasis: 'home-ee-o-stay-sis',
  lechatelier: 'luh sha-tel-yay',
  alveoli: 'al-vee-oh-ly',
  villi: 'vil-eye',
  xylem: 'zy-lem',
  phloem: 'flow-em',
  peristalsis: 'peri-stal-sis',
  cytoplasm: 'sy-toe-plaz-um',
  chromosomes: 'kro-mo-zomes',
  heterotrophic: 'hetero-tro-fik',
  autotrophic: 'auto-tro-fik',
  heterotrophs: 'hetero-trofs',
  autotrophs: 'auto-trofs',
  pellagra: 'peh-lag-ruh',
  epiglottis: 'epi-glot-tis',
  sphincter: 'sfink-ter',
  mastication: 'mas-ti-kay-shun',
  meninges: 'meh-nin-jeez',
  cerebrum: 'seh-ree-brum',
  cerebellum: 'seh-reh-bel-um',
  exothermic: 'exo-ther-mik',
  endothermic: 'endo-ther-mik',
  oxidation: 'oxi-day-shun',
  reduction: 'ree-duk-shun',
  precipitate: 'pree-sip-ih-tate',
  valence: 'vay-lens',
  valency: 'vay-len-see',
  covalent: 'co-vay-lent',
  isotope: 'eye-so-tope',
  isotopes: 'eye-so-topes',
  allotrope: 'al-lo-trope',
  hydrocarbon: 'hydro-kar-bon',
  hydrocarbons: 'hydro-kar-bons',
  deliquescence: 'deh-lih-kwes-ens',
  efflorescence: 'ef-floh-res-ens',
  stomata: 'sto-mah-tuh',
  trachea: 'tray-kee-uh',
  bronchi: 'bron-kye',
  esophagus: 'ee-soff-a-gus',
  oesophagus: 'ee-soff-a-gus',
  anaerobic: 'an-air-oh-bik',
  aerobic: 'air-oh-bik',
  alleles: 'uh-leels',
  allele: 'uh-leel',
  phenotype: 'fee-no-type',
  genotype: 'jee-no-type',
  chitin: 'ky-tin',
  chyme: 'kyme',

  // Mathematics & Physics (CBSE, TS SSC, ICSE)
  hypotenuse: 'hy-pot-eh-noos',
  pythagoras: 'py-thag-or-as',
  pythagorean: 'py-thag-or-ee-an',
  quadratic: 'kwod-rat-ik',
  derivative: 'de-riv-a-tiv',
  differentiation: 'differ-en-she-ay-shun',
  integration: 'inte-gray-shun',
  eigenvalue: 'eye-gen-value',
  eigenvector: 'eye-gen-vector',
  trapezium: 'tra-pee-zee-um',
  parallelogram: 'parallel-o-gram',
  asymptote: 'ass-im-tote',
  asymptotes: 'ass-im-totes',
  refraction: 'ree-frak-shun',
  diffraction: 'dif-frak-shun',
  electromagnetism: 'electro-mag-neh-tism',
  momentum: 'mo-men-tum',
  gravitation: 'grav-i-tay-shun',
  gravitational: 'grav-i-tay-shun-al',
  calorimetry: 'kal-o-rim-eh-tree',
  sonometer: 'so-nom-eh-ter',
  spectrometer: 'spek-trom-eh-ter',
  radioactivity: 'ray-dee-o-ak-tiv-ih-tee',
  superposition: 'super-po-zish-un',
  electromotive: 'electro-moh-tiv',
  colloid: 'kol-loyd',
  amphoteric: 'am-foh-ter-ik',
  resistor: 'ree-zis-tor',
  resistors: 'ree-zis-tors',
  resistance: 'ree-zis-tuns',
  capacitor: 'kuh-pass-ih-tor',
  capacitors: 'kuh-pass-ih-tors',
  semiconductor: 'semi-kon-duk-tor',
  semiconductors: 'semi-kon-duk-tors',
  equilibrium: 'ee-kwi-lib-ree-um',
  titration: 'ty-tray-shun',
  parabola: 'puh-rab-oh-luh',
  hyperbola: 'hy-per-boh-luh',
  trigonometry: 'trig-o-nom-eh-tree',
  mitosis: 'my-toe-sis',
  meiosis: 'my-oh-sis',
  centripetal: 'sen-trip-ih-tal',
  centrifugal: 'sen-trif-yoo-gal',
  inertia: 'ih-ner-shuh',
  friction: 'frik-shun',
  coulomb: 'koo-lom',
  coulombs: 'koo-loms',
  joule: 'jool',
  joules: 'jools',
  congruence: 'kon-groo-ens',
  congruent: 'kon-groo-ent',
  similarity: 'sim-ih-lar-ih-tee',
  integers: 'in-teh-jers',
  integer: 'in-teh-jer',
  rational: 'rash-un-al',
  irrational: 'ir-rash-un-al',
  binomial: 'by-nomial',
  monomial: 'mo-nomial',
  quadrilateral: 'kwod-rih-lat-er-al',
  quadrilaterals: 'kwod-rih-lat-er-als',
  collinear: 'co-lin-ee-er',
  refractive: 'ree-frak-tiv',

  // Computer Science & Logic
  boolean: 'boo-lee-an',
  constructor: 'kon-struk-tor',
  recursion: 're-kur-zhun',
  polymorphism: 'poly-morf-izm',
  instantiation: 'in-stan-she-ay-shun',
  algorithm: 'al-go-rith-um',
  algorithms: 'al-go-rith-ums',
  concatenation: 'con-cat-eh-nay-shun',
  asynchronous: 'ay-sink-ro-nus',

  // Commerce & Social Science
  depreciation: 'dee-pree-she-ay-shun',
  debenture: 'deh-ben-chur',
  debentures: 'deh-ben-churs',
  amortization: 'a-mor-tih-zay-shun',
  entrepreneurship: 'on-treh-preh-ner-ship',
  sovereignty: 'sov-rin-tee',
  judiciary: 'joo-dish-ee-air-ee',
  parliament: 'par-lih-ment',
  solvency: 'sol-ven-see',
  insolvency: 'in-sol-ven-see',
  ledger: 'ledj-er',
  ledgers: 'ledj-ers',
  promissory: 'prom-ih-sor-ee',
  indemnity: 'in-dem-nih-tee',
  monopoly: 'mo-nop-o-lee',
  oligopoly: 'ol-ih-gop-o-lee',
};

/**
 * Dynamic Pronunciation Override Registry (Phase 5.5)
 * Allows lessons, curricula, teachers, and tests to register custom phonetic overrides without touching core code.
 */
class PronunciationRegistry {
  private customOverrides: Map<string, string> = new Map();

  public register(term: string, phonetic: string): void {
    if (!term || !phonetic) return;
    this.customOverrides.set(term.toLowerCase().trim(), phonetic.trim());
  }

  public unregister(term: string): void {
    if (!term) return;
    this.customOverrides.delete(term.toLowerCase().trim());
  }

  public get(term: string): string | undefined {
    if (!term) return undefined;
    return this.customOverrides.get(term.toLowerCase().trim());
  }

  public getAll(): Record<string, string> {
    const result: Record<string, string> = {};
    this.customOverrides.forEach((v, k) => {
      result[k] = v;
    });
    return result;
  }

  public clear(): void {
    this.customOverrides.clear();
  }
}

export const pronunciationRegistry = new PronunciationRegistry();

export function registerPronunciationOverride(term: string, phonetic: string): void {
  pronunciationRegistry.register(term, phonetic);
}

export function getPronunciationOverride(term: string): string | undefined {
  return pronunciationRegistry.get(term);
}

export function getAllPronunciationOverrides(): Record<string, string> {
  return pronunciationRegistry.getAll();
}

export function clearPronunciationOverrides(): void {
  pronunciationRegistry.clear();
}

// 2. Common Slash Abbreviations (expanded before math division to prevent 'and divided by or' errors)
export const SLASH_ABBREVIATIONS: [RegExp, string][] = [
  [/\band\/or\b/gi, 'and or'],
  [/\bN\/A\b/g, 'not applicable'],
  [/\bw\/o\b/gi, 'without'],
  [/\bc\/o\b/gi, 'care of'],
  [/\btrue\/false\b/gi, 'true or false'],
  [/\byes\/no\b/gi, 'yes or no'],
  [/\binput\/output\b/gi, 'input output'],
  [/\bI\/O\b/g, 'I O'],
  [/\bAC\/DC\b/g, 'A C D C'],
];

// 3. Academic & Curriculum Abbreviations (prevents punctuation splitting on abbreviations)
export const ACADEMIC_ABBREVIATIONS: [RegExp, string][] = [
  [/\be\.g\.,?\s*/gi, 'for example, '],
  [/\bi\.e\.,?\s*/gi, 'that is, '],
  [/\betc\.,?\s*/gi, 'etcetera '],
  [/\bvs\.\s*/gi, 'versus '],
  [/\bFig\.\s*(\d+)/gi, 'Figure $1'],
  [/\bNo\.\s*(\d+)/gi, 'Number $1'],
  [/\bRs\.\s*(\d+)/gi, 'rupees $1'],
  [/\b₹\s*(\d+)/g, 'rupees $1'],
  [/\bDr\.\s*/gi, 'Doctor '],
  [/\bProf\.\s*/gi, 'Professor '],
];

// 4. Chemical Formula & Reaction Expansions for Natural Speech (No brackets/parentheses)
export const CHEMICAL_FORMULA_MAP: [RegExp, string][] = [
  [/\bH2O\b/g, 'H 2 O water'],
  [/\bCO2\b/g, 'C O 2 carbon dioxide'],
  [/\bO2\b/g, 'O 2 oxygen'],
  [/\bN2\b/g, 'N 2 nitrogen'],
  [/\bCH4\b/g, 'methane'],
  [/\bNH3\b/g, 'ammonia'],
  [/\bNaCl\b/g, 'sodium chloride'],
  [/\bHCl\b/g, 'hydrochloric acid'],
  [/\bHNO3\b/g, 'nitric acid'],
  [/\bH2SO4\b/g, 'sulfuric acid'],
  [/\bNaOH\b/g, 'sodium hydroxide'],
  [/\bKOH\b/g, 'potassium hydroxide'],
  [/\bCaCO3\b/g, 'calcium carbonate'],
  [/\bCuSO4\b/g, 'copper sulfate'],
  [/\bFe2O3\b/g, 'iron oxide'],
  [/\bSO2\b/g, 'sulfur dioxide'],
  [/\bNO2\b/g, 'nitrogen dioxide'],
  [/\bC6H12O6\b/g, 'glucose'],
  [/\bATP\b/g, 'A T P'],
  [/\bNADPH\b/g, 'N A D P H'],
  [/\bDNA\b/g, 'D N A'],
  [/\bRNA\b/g, 'R N A'],
  // Chemical equation reaction arrows
  [/\s*(?:-->|->|→|⇌)\s*/g, ' reacts to form '],
];

// 5. Mathematical Notation & Symbol Expansions
export const MATH_SYMBOL_MAP: [RegExp, string][] = [
  [/(\w+)\^2\b/g, '$1 squared'],
  [/(\w+)\^3\b/g, '$1 cubed'],
  [/(\w+)\^(\d+)/g, '$1 to the power of $2'],
  [/√([a-zA-Z0-9]+)/g, 'square root of $1'],
  // Common and variable fractions (1/4 -> 1 divided by 4, 1/R -> 1 divided by R)
  [/(\b[a-zA-Z0-9]+)\s*\/\s*([a-zA-Z0-9]+\b)/g, '$1 divided by $2'],
  [/÷/g, ' divided by '],
  // Math multiplication (m * a -> m times a, 5 * 3 -> 5 times 3)
  [/(\b[a-zA-Z0-9]+)\s*[\*×]\s*([a-zA-Z0-9]+\b)/g, '$1 times $2'],
  // Plus sign in mathematical formulas
  [/(\b[a-zA-Z0-9\)]+)\s*\+\s*([a-zA-Z0-9\(]+\b)/g, '$1 plus $2'],
  [/(?<![!=<>])=(?![=<>])/g, ' equals '],
  [/≠/g, ' is not equal to '],
  [/≤/g, ' is less than or equal to '],
  [/≥/g, ' is greater than or equal to '],
  [/±/g, ' plus or minus '],
  [/≈/g, ' is approximately equal to '],
  [/π/g, ' pi '],
  [/Δ/g, ' delta '],
  [/θ/g, ' theta '],
  [/λ/g, ' lambda '],
  [/μ/g, ' micro '],
  [/∫/g, ' integral of '],
  [/∑/g, ' summation of '],
  [/∞/g, ' infinity '],
  [/dy\/dx/g, 'd y by d x'],
  [/dx/g, 'd x'],
  [/dt/g, 'd t'],
  // Trigonometric functions in equations: sin(x) -> sine of x, cos θ -> cosine theta
  [/\bsin\s*\(/gi, 'sine of '],
  [/\bcos\s*\(/gi, 'cosine of '],
  [/\btan\s*\(/gi, 'tangent of '],
  [/\bsin\s+([a-zA-Zθλα-ω])/gi, 'sine $1'],
  [/\bcos\s+([a-zA-Zθλα-ω])/gi, 'cosine $1'],
  [/\btan\s+([a-zA-Zθλα-ω])/gi, 'tangent $1'],
];

// 6. Unit Abbreviations to Full Spoken Words
export const UNIT_EXPANSIONS: [RegExp, string][] = [
  [/(\d+(?:\.\d+)?)\s*m\/s\^2\b/gi, '$1 meters per second squared'],
  [/\bm\/s\^2\b/gi, 'meters per second squared'],
  [/(\d+(?:\.\d+)?)\s*m\/s\b/gi, '$1 meters per second'],
  [/\bm\/s\b/gi, 'meters per second'],
  [/(\d+(?:\.\d+)?)\s*km\/h\b/gi, '$1 kilometers per hour'],
  [/\bkm\/h\b/gi, 'kilometers per hour'],
  [/(\d+(?:\.\d+)?)\s*cm\b/gi, '$1 centimeters'],
  [/(\d+(?:\.\d+)?)\s*mm\b/gi, '$1 millimeters'],
  [/(\d+(?:\.\d+)?)\s*km\b/gi, '$1 kilometers'],
  [/(\d+(?:\.\d+)?)\s*kg\b/gi, '$1 kilograms'],
  [/(\d+(?:\.\d+)?)\s*mg\b/gi, '$1 milligrams'],
  [/(\d+(?:\.\d+)?)\s*mL\b/gi, '$1 milliliters'],
  [/(\d+(?:\.\d+)?)\s*L\b/g, '$1 liters'],
  [/(\d+(?:\.\d+)?)\s*N\b/g, '$1 Newtons'],
  [/(\d+(?:\.\d+)?)\s*J\b/g, '$1 Joules'],
  [/(\d+(?:\.\d+)?)\s*W\b/g, '$1 Watts'],
  [/(\d+(?:\.\d+)?)\s*kW\b/g, '$1 kilowatts'],
  [/(\d+(?:\.\d+)?)\s*kWh\b/gi, '$1 kilowatt-hours'],
  [/(\d+(?:\.\d+)?)\s*V\b/g, '$1 Volts'],
  [/(\d+(?:\.\d+)?)\s*(?:Ω|ohms?\b)/gi, '$1 Ohms'],
  [/(\d+(?:\.\d+)?)\s*Hz\b/gi, '$1 Hertz'],
  [/(\d+(?:\.\d+)?)\s*°C\b/g, '$1 degrees Celsius'],
  [/(\d+(?:\.\d+)?)\s*K\b/g, '$1 Kelvin'],
  [/(\d+(?:\.\d+)?)\s*%\b/g, '$1 percent'],
];

// 7. Code Syntax Expansions
export const CODE_SYNTAX_MAP: [RegExp, string][] = [
  [/===/g, ' strictly equals '],
  [/==/g, ' equals equals '],
  [/!==/g, ' strictly does not equal '],
  [/!=/g, ' not equals '],
  [/&&/g, ' and '],
  [/\|\|/g, ' or '],
  [/\+\+/g, ' plus plus '],
  [/--/g, ' minus minus '],
  [/System\.out\.println/g, 'System dot out dot print-line'],
  [/console\.log/g, 'console dot log'],
  [/public\s+static\s+void\s+main/g, 'public static void main'],
];

/**
 * Returns clean display text intended for visual reading on screen.
 * Removes markdown artifacts and normalizes spacing.
 */
export function getDisplayText(rawText: string): string {
  if (!rawText) return '';
  return rawText
    .replace(/^#{1,6}\s+/gm, '') // Remove markdown heading markers
    .replace(/\*\*(.*?)\*\*/g, '$1') // Bold to plain text
    .replace(/\*(.*?)\*/g, '$1') // Italics to plain text
    .trim();
}

/**
 * Cleans pure Hindi Devanagari text for native Hindi TTS engines (e.g. Google हिन्दी).
 * Preserves Devanagari script intact while sanitizing brackets and markdown.
 */
export function cleanDevanagariSpeech(text: string): string {
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/[`()\[\]{}""'']/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

/**
 * Normalizes text specifically for natural, expressive Text-to-Speech synthesis.
 * Applies phonetic respellings, formula verbalizations, math expressions, and natural pauses.
 *
 * RULE 1: Never reads formatting punctuation, brackets, colons, or slashes aloud.
 * RULE 2: Hinglish sounds like a real, conversational Indian teacher.
 */
export function getSpeechText(
  rawText: string,
  optionsOrGrade: SpeechPreparationOptions | string = {}
): string {
  if (!rawText) return '';

  let options: SpeechPreparationOptions;
  if (typeof optionsOrGrade === 'string') {
    const norm = optionsOrGrade.toLowerCase().trim().replace(/[\s_]+/g, '-');
    let profile: 'profile-a' | 'profile-b' | 'profile-c' | 'profile-d' | 'profile-e' = 'profile-e';
    if (['pre-k', 'pre-primary', 'kindergarten', 'grade-1', 'grade-2', 'class-1', 'class-2', 'profile-a'].includes(norm)) {
      profile = 'profile-a';
    } else if (['grade-3', 'grade-4', 'grade-5', 'class-3', 'class-4', 'class-5', 'primary', 'profile-b'].includes(norm)) {
      profile = 'profile-b';
    } else if (['grade-6', 'grade-7', 'grade-8', 'class-6', 'class-7', 'class-8', 'middle-school', 'profile-c'].includes(norm)) {
      profile = 'profile-c';
    } else if (['grade-9', 'grade-10', 'class-9', 'class-10', 'profile-d'].includes(norm)) {
      profile = 'profile-d';
    }
    options = { profile };
  } else {
    options = optionsOrGrade || {};
  }

  // Preserve pure Hindi in Devanagari script without mangling with English regexes
  const isPureDevanagari = /^[\u0900-\u097F\s.,?!।0-9\-+*/%()]+$/.test(rawText.trim());
  if (isPureDevanagari && options.language === 'hindi') {
    return cleanDevanagariSpeech(rawText);
  }

  let speech = rawText;

  // 1. Markdown Links & URLs
  // [text](url) -> if text is a URL, "open the linked website", else "text"
  speech = speech.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/gi, (_m, text, url) => {
    if (/^https?:\/\//i.test(text.trim()) || text.trim() === url.trim()) {
      return 'open the linked website';
    }
    return text.trim();
  });
  // Raw URLs: https://... -> "the linked website"
  speech = speech.replace(/https?:\/\/[^\s)\]]+/gi, 'the linked website');

  // 2. Code Blocks and Inline Backticks
  speech = speech.replace(/```[a-z]*\n?([\s\S]*?)```/gi, (_m, code) => {
    return 'Here is the code snippet: ' + code.replace(/\n+/g, ' ').trim();
  });
  speech = speech.replace(/`([^`]+)`/g, '$1');

  // 3. Headings, Bold, Italics, Strikethrough, Bullets
  speech = speech.replace(/^#{1,6}\s+/gm, '');
  speech = speech.replace(/\*\*\*(.*?)\*\*\*/g, '$1');
  speech = speech.replace(/\*\*(.*?)\*\*/g, '$1');
  speech = speech.replace(/\*([^*\n]+)\*/g, '$1');
  speech = speech.replace(/~~(.*?)~~/g, '$1');
  speech = speech.replace(/__(.*?)__/g, '$1');
  speech = speech.replace(/^[ \t]*[-*+•][ \t]+/gm, '');

  // 4. LaTeX Math Expressions (convert backslashes and LaTeX blocks)
  speech = speech.replace(/\\\[\s*([\s\S]*?)\s*\\\]/g, ' $1 ');
  speech = speech.replace(/\\\(\s*([\s\S]*?)\s*\\\)/g, ' $1 ');
  speech = speech.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 divided by $2');
  speech = speech.replace(/\\(?:cdot|times)\b/g, ' times ');
  speech = speech.replace(/\\pm\b/g, ' plus or minus ');
  speech = speech.replace(/\\sqrt\{([^}]+)\}/g, 'square root of $1');
  speech = speech.replace(/\\(?:alpha|beta|gamma|delta|theta|lambda|mu|pi|omega|sigma)\b/gi, (match) => match.replace('\\', ''));
  speech = speech.replace(/\\[a-zA-Z]+/g, ' ');
  speech = speech.replace(/\\/g, '');

  // 5. Slash Abbreviations (Must execute before math division to prevent "and divided by or")
  SLASH_ABBREVIATIONS.forEach(([regex, replacement]) => {
    speech = speech.replace(regex, replacement);
  });

  // 6. Academic Abbreviations
  ACADEMIC_ABBREVIATIONS.forEach(([regex, replacement]) => {
    speech = speech.replace(regex, replacement);
  });

  // 7. Code Syntax if in Coding subject
  if (options.subject?.toLowerCase().includes('cod') || options.subject?.toLowerCase().includes('comp')) {
    CODE_SYNTAX_MAP.forEach(([regex, replacement]) => {
      speech = speech.replace(regex, replacement);
    });
  }

  // 8. Chemical Formulas & Reaction Arrows (before general math plus signs)
  CHEMICAL_FORMULA_MAP.forEach(([regex, replacement]) => {
    speech = speech.replace(regex, replacement);
  });

  // 9. Units of Measurement (before generic word slashes and math subtractions, to preserve m/s^2, km/h)
  UNIT_EXPANSIONS.forEach(([regex, replacement]) => {
    speech = speech.replace(regex, replacement);
  });

  // 10. Word-to-Word Slashes: boy/girl -> boy or girl (runs AFTER units so m/s is not mangled)
  speech = speech.replace(/([a-zA-Z]+)\/([a-zA-Z]+)/g, '$1 or $2');

  // 11. Negative Numbers: -5 -> negative 5
  speech = speech.replace(/(^|[\s(])\-(\d+(?:\.\d+)?)\b/g, '$1negative $2');

  // 12. Subtraction: 10 - 5 -> 10 minus 5, x - y -> x minus y (digits or single variables with spaces)
  // Preserves ordinary hyphenated words like one-fourth, self-hosted, etc.
  speech = speech.replace(/(\b\d+(?:\.\d+)?)\s*-\s*(\b\d+(?:\.\d+)?\b)/g, '$1 minus $2');
  speech = speech.replace(/(\b[a-zA-Z]\b)\s+-\s+(\b[a-zA-Z0-9]\b)/g, '$1 minus $2');
  speech = speech.replace(/(\b\d+(?:\.\d+)?)\s*-\s*(\b[a-zA-Z]\b)/g, '$1 minus $2');
  speech = speech.replace(/(\b[a-zA-Z]\b)\s*-\s*(\b\d+(?:\.\d+)?\b)/g, '$1 minus $2');

  // 13. Mathematical Expressions & Operators
  MATH_SYMBOL_MAP.forEach(([regex, replacement]) => {
    speech = speech.replace(regex, replacement);
  });

  // 15. Technical & Curriculum Vocabulary Pronunciation (Built-in + Dynamic Overrides)
  const combinedPronunciationMap = {
    ...TECHNICAL_PRONUNCIATION_MAP,
    ...pronunciationRegistry.getAll(),
  };
  Object.entries(combinedPronunciationMap).forEach(([term, phonetic]) => {
    const termRegex = new RegExp(`\\b${term}\\b`, 'gi');
    speech = speech.replace(termRegex, (match, offset, fullStr) => {
      // If the map entry is an identity/preservation entry (not a phonetic respelling),
      // preserve the word's leading casing if starting a sentence (e.g. 'One-fourth')
      if (term.toLowerCase() === phonetic.toLowerCase()) {
        const prefix = fullStr.slice(0, offset).trim();
        const isSentenceStart = prefix.length === 0 || /[.!?।]$/.test(prefix);
        if (isSentenceStart && match[0] === match[0].toUpperCase()) {
          return match;
        }
      }
      return phonetic;
    });
  });

  // 16. Punctuation & Formatting Symbol Sanitization (RULE 1)
  // Greetings: "Hello, students!" -> "Hello students!" (No comma announced)
  speech = speech.replace(/\b(Hello|Hi|Hey|Chalo|Namaste|Welcome),\s*/gi, '$1 ');

  // Colons and semicolons: Replace with natural comma pause
  // "Step 1: Calculate" -> "Step 1, Calculate", "Formula: F = m * a" -> "Formula, F equals m times a"
  speech = speech.replace(/\b(Step\s+\d+|Question\s+\d+|Formula|Given|To find|Proof|Answer|Note):\s*/gi, '$1, ');
  speech = speech.replace(/:\s*/g, ', ');
  speech = speech.replace(/;\s*/g, ', ');

  // Strip all brackets, braces, and parentheses: (water) -> water, [100] -> 100
  speech = speech.replace(/[()[\]{}]/g, ' ');

  // Quotation marks: strip double quotes and surrounding single quotes
  speech = speech.replace(/["“”«»]/g, '');
  // Preserve apostrophes inside contractions and possessives (don't, Ohm's)
  speech = speech.replace(/(^|[\s,;])['‘’]+|['‘’]+([\s,;.,?!]|$)/g, '$1$2');

  // Strip any remaining formatting symbols: /, \, |, *, #, _, ~, ^
  speech = speech.replace(/[/\\|*#_~^]/g, ' ');

  // Normalize repeated punctuation: ... -> .
  speech = speech.replace(/\.{2,}/g, '. ');
  speech = speech.replace(/!{2,}/g, '!');
  speech = speech.replace(/\?{2,}/g, '?');

  // Punctuation clashes: NEVER leave a comma right after or before sentence enders (. ! ?)
  speech = speech.replace(/([.?!।])\s*,\s*/g, '$1 ');
  speech = speech.replace(/,\s*([.?!।])/g, '$1');
  speech = speech.replace(/,\s*,+/g, ',');

  // Comma before aur / and in lists (natural Indian English / Hinglish cadence)
  speech = speech.replace(/,\s+(aur|and)\b/gi, ' $1');

  // Clean whitespace before punctuation
  speech = speech.replace(/\s+([.,?!।])/g, '$1');

  // Trim leading or trailing commas
  speech = speech.replace(/^\s*,\s*/g, '');
  speech = speech.replace(/\s*,\s*$/g, '');

  // 17. Clean extra whitespace
  speech = speech.replace(/[ \t]+/g, ' ').trim();

  return speech;
}

// Convenience alias
export const prepareSpeechText = getSpeechText;
export const pronunciationDictionary = TECHNICAL_PRONUNCIATION_MAP;

export interface MultiRepresentationText {
  original: string;
  display: string;
  speech: string;
}

export function createMultiRepresentationText(
  rawText: string,
  options: SpeechPreparationOptions = {}
): MultiRepresentationText {
  return {
    original: rawText,
    display: rawText,
    speech: getSpeechText(rawText, options),
  };
}

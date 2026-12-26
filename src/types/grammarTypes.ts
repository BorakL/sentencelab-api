export const SENTENCE_COMPLEXITY = [
  "simple",
  "compound",
  "complex",
  "compound-complex"
] as const;
export type SentenceComplexityType = (typeof SENTENCE_COMPLEXITY)[number];

export const TENSE_TYPES = [
  "present-simple",
  "present-continuous",
  "present-perfect",
  "present-perfect-continuous",
  "past-simple",
  "past-continuous",
  "past-perfect",
  "past-perfect-continuous",
  "future-simple",
  "future-continuous",
  "future-perfect",
  "future-perfect-continuous"
  ] as const;
export type TenseType = (typeof TENSE_TYPES)[number];

export const ADVERBIAL_TYPES = [
  "time",
  "place",
  "manner",
  "frequency",
  "reason",
  "purpose",
  "degree",
  "condition",
  "concession"
]
export type AdverbialType = (typeof ADVERBIAL_TYPES)[number];


export const EXPRESSION_TYPES = [
  "phrasal-verb",
  "idiom",
  "collocation",
  "useful-expression"
] as const;
export type ExpressionType = (typeof EXPRESSION_TYPES)[number];


export const SENTENCE_TRANSFORMATION_TYPES = [
    "word-formation",
    "sentence-transformation",
    "keyword-transformation"
] as const;
export type SentenceTransformationType = (typeof SENTENCE_TRANSFORMATION_TYPES)[number];


export const SENTENCE_TYPES = [
  "grammar",
  "vocabulary",
  "contextual",
  "functional"
] as const;
export type SentenceType = (typeof SENTENCE_TYPES)[number];


export const TRANSLATION_LANGUAGE = [
  "sr",
  "de",
  "es",
  "ru"
] as const;
export type TranslationLanguageType = (typeof TRANSLATION_LANGUAGE)[number];
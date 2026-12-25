import { z } from "zod";

import {
    examplesTranslationZodSchema,
    learningTipsTranslationZodSchema,
    stagesTranslationZodSchema,
    howToFormTranslationZodSchema,
    formationTranslationZodSchema,
    typesTranslationZodSchema,
    comparisonTranslationZodSchema,
    commonMistakesTranslationZodSchema,
    patternsTranslationZodSchema,
    sectionTranslationZodSchema
} from "./sectionTranslationZodSchemas.js";

export type IExamplesTranslation =
    z.infer<typeof examplesTranslationZodSchema>;

export type ILearningTipsTranslation =
    z.infer<typeof learningTipsTranslationZodSchema>;

export type IStagesTranslation =
    z.infer<typeof stagesTranslationZodSchema>;

export type IHowToFormTranslation =
    z.infer<typeof howToFormTranslationZodSchema>;

export type IFormationTranslation =
    z.infer<typeof formationTranslationZodSchema>;

export type ITypesTranslation =
    z.infer<typeof typesTranslationZodSchema>;

export type IComparisonTranslation =
    z.infer<typeof comparisonTranslationZodSchema>;

export type ICommonMistakesTranslation =
    z.infer<typeof commonMistakesTranslationZodSchema>;

export type IPatternsTranslation =
    z.infer<typeof patternsTranslationZodSchema>;

export type ISectionTranslation =
    z.infer<typeof sectionTranslationZodSchema>;
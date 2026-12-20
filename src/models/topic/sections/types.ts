import { z } from "zod";
import type { commonMistakesZodSchema, comparisonZodSchema, examplesZodSchema, formationZodSchema, howToFormZodSchema, learningTipsZodSchema, patternsZodSchema, stagesZodSchema, typesZodSchema, usesZodSchema } from "./sectionsZodSchemas.js";

// Examples
export type IExamples = z.infer<typeof examplesZodSchema>;

// Learning tips
export type ILearningTips = z.infer<typeof learningTipsZodSchema>;

// Stages
export type IStages = z.infer<typeof stagesZodSchema>;

// How to form
export type IHowToForm = z.infer<typeof howToFormZodSchema>;

// Uses
export type IUses = z.infer<typeof usesZodSchema>;

// Formation
export type IFormation = z.infer<typeof formationZodSchema>;

// Types
export type ITypes = z.infer<typeof typesZodSchema>;

// Comparison
export type IComparison = z.infer<typeof comparisonZodSchema>;

// Common mistakes
export type ICommonMistakes = z.infer<typeof commonMistakesZodSchema>;

// Patterns
export type IPatterns = z.infer<typeof patternsZodSchema>;
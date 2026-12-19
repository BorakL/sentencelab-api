import { z } from "zod";
import type { commonMistakesZodSchema, commonMistakeZodSchema, comparisonZodSchema, examplesZodSchema, formationZodSchema, howToFormZodSchema, learningTipsZodSchema, learningTipZodSchema, patternsZodSchema, patternZodSchema, sentenceStructureZodSchema, stagesZodSchema, stageZodSchema, structurePartZodSchema, typesZodSchema, typeZodSchema, usesZodSchema, useZodSchema } from "./sectionsZodSchemas.js";

// Examples
export type IExamples = z.infer<typeof examplesZodSchema>;


// Learning tips
export type ILearningTip = z.infer<typeof learningTipZodSchema>;
export type ILearningTips = z.infer<typeof learningTipsZodSchema>;


// Stages
export type IStage = z.infer<typeof stageZodSchema>;
export type IStages = z.infer<typeof stagesZodSchema>;


// How to form
export type IStructurePart = z.infer<typeof structurePartZodSchema>;
export type ISentenceStructure = z.infer<typeof sentenceStructureZodSchema>;
export type IHowToForm = z.infer<typeof howToFormZodSchema>;


// Uses
export type IUse = z.infer<typeof useZodSchema>;
export type IUses = z.infer<typeof usesZodSchema>;


// Formation
export type IFormation = z.infer<typeof formationZodSchema>;


// Types
export type IType = z.infer<typeof typeZodSchema>;
export type ITypes = z.infer<typeof typesZodSchema>;


// Comparison
export type IComparison = z.infer<typeof comparisonZodSchema>;


// Common mistakes
export type ICommonMistake = z.infer<typeof commonMistakeZodSchema>;
export type ICommonMistakes = z.infer<typeof commonMistakesZodSchema>;


// Patterns
export type IPattern = z.infer<typeof patternZodSchema>;
export type IPatterns = z.infer<typeof patternsZodSchema>;
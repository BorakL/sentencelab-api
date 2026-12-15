import { EXPRESSION_TYPES, type ExpressionType } from "../types/grammarTypes.js";
import { CEFR_LEVELS, type LevelType } from "../types/sharedTypes.js";

export function isExpressionType(value: string): value is ExpressionType {
    return EXPRESSION_TYPES.includes(value as ExpressionType);
}

export function isCEFRLevel(value: string): value is LevelType {
    return CEFR_LEVELS.includes(value as LevelType);
}

export function escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
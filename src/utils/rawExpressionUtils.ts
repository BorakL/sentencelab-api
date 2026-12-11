import type { ExpressionType } from "../types/grammarTypes.js";

interface IFilterRawExpressionsParams {
    expressions: string[];
    type: ExpressionType;
    letter: string;
}

export function filterGeneratedRawExpressions({
    expressions,
    type,
    letter
}: IFilterRawExpressionsParams): string[] {
    const seen = new Set<string>();

    return expressions.filter(expression => {
        const text = expression.trim().replace(/\s+/g, " ");

        if (!text) return false;

        // Check starting letter
        if (!text.toLowerCase().startsWith(letter.toLowerCase())) {
            return false;
        }

        // Phrasal verbs must contain at least two words
        if (type === "phrasal-verb" && text.split(" ").length < 2) {
            return false;
        }

        // Check duplicates (case-insensitive)
        const normalizedText = text.toLowerCase();

        if (seen.has(normalizedText)) {
            return false;
        }

        seen.add(normalizedText);

        return true;
    });
}
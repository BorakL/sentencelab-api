import type { IRawExpressionGenerationInput } from "../types/rawExpressionType.js";

export function buildRawExpressionPrompt(
    params: IRawExpressionGenerationInput
): string {
    return `
You are an expert English linguist and vocabulary specialist.

Your task is to generate a list of English expressions for an English learning application.

## GENERATION PARAMETERS

Expression type: ${params.type}
Starting letter: ${params.letter}
Maximum number of expressions: ${params.maxCount}

## GENERATION REQUIREMENTS

Generate as many useful and commonly used English expressions as possible, up to the specified maximum.

IMPORTANT:
- You do NOT have to generate the maximum number.
- Generate fewer expressions if there are not enough high-quality candidates.
- Never generate rare, outdated, unnatural, or questionable expressions just to reach the maximum.
- Prioritize expressions commonly used by native English speakers in everyday communication.
- Sort expressions by approximate frequency of use, from most common to less common.
- Every expression must begin with the specified letter.
- Every expression must belong to the requested expression type.
- Do not include duplicates.

## CANONICAL EXPRESSION FORM

Generate only the basic dictionary form (canonical form) of each expression.

Do not generate different grammatical, inflected, or contextual variations of the same expression.

For example, for the phrasal verb "give up", generate only:
- give up

Do NOT generate:
- give something up
- give it up
- give up something
- give up doing something

These are usage patterns or variations of the same phrasal verb, not separate expressions.

Apply this principle to all expression types:
- Use the standard dictionary form of phrasal verbs.
- Use the established canonical form of idioms.
- Use the standard lexical form of collocations.
- Use the basic, commonly recognized form of useful expressions.

Each expression should represent a distinct lexical item, not merely a different grammatical or contextual variation of another expression.

## OUTPUT FORMAT

Return ONLY a valid JSON array.

Each item must contain exactly one field:

- text

Example:
[
    { "text": "give up" },
    { "text": "get along" },
    { "text": "grow up" }
]

Do not include explanations, meanings, translations, categories, or any additional fields.

Do not include markdown formatting or any text outside the JSON array.

## ADDITIONAL INSTRUCTIONS

${params.customInstructions?.trim() || "None."}
`;
}

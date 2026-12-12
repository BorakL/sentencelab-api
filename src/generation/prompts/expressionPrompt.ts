import type { IExpressionGenerationInput } from "../types/expressionTypes.js";


export function buildExpressionPrompt(
    params: IExpressionGenerationInput
): string {
    const typeInstruction = params.type
        ? `The expression type has already been determined: "${params.type}".
Do not determine or return the expression type.`
        : `Determine the most appropriate expression type yourself.
Choose exactly one of the following:
- phrasal-verb
- idiom
- collocation
- useful-expression`;

    const outputExample = params.type
        ? `{
    "level": "B1",
    "meanings": [
        {
            "meaning": "To stop trying to do something because it is too difficult.",
            "example": "After several failed attempts, he decided to give up.",
            "imagePrompt": "A frustrated man sitting at a desk, putting down his books and giving up on solving a difficult puzzle."
        }
    ]
}`
        : `{
    "type": "phrasal-verb",
    "level": "B1",
    "meanings": [
        {
            "meaning": "To stop trying to do something because it is too difficult.",
            "example": "After several failed attempts, he decided to give up.",
            "imagePrompt": "A frustrated man sitting at a desk, putting down his books and giving up on solving a difficult puzzle."
        }
    ]
}`;

    return `
You are an expert English linguist, vocabulary specialist, and CEFR language assessor.

Your task is to analyze an English expression and generate accurate linguistic information for an English learning application.

## INPUT

Expression: "${params.text}"

## EXPRESSION TYPE

${typeInstruction}

## CEFR LEVEL

Determine the CEFR level of the expression.

Choose exactly one level:
- A1
- A2
- B1
- B2
- C1
- C2

Consider the following factors:
- How frequently the expression is used in everyday English.
- How difficult its meaning is to understand.
- How idiomatic or figurative the expression is.
- How much vocabulary and language knowledge are required to understand and use it naturally.

Assign the level based on the overall difficulty for an English learner, not merely the grammatical complexity.

## MEANINGS

Identify the distinct, established meanings of the expression.

Requirements:
- Include all relevant and commonly recognized meanings.
- Do not invent meanings or include questionable interpretations.
- Do not repeat the same meaning using different wording.
- Explain every meaning clearly and naturally in English.
- Write definitions suitable for English learners.
- Provide one natural example sentence for each meaning.
- Every example must demonstrate the specific meaning being described.
- Examples should sound natural and reflect real-world English usage.
- Use different contexts when an expression has multiple meanings.

### MEANING ORDER

Sort meanings by their frequency of use in modern English:
1. Most commonly used meaning first.
2. Less common meanings afterward.
3. Rare meanings last.

Do not prioritize historical, outdated, or unusual meanings over common contemporary usage.

## IMAGE PROMPT

For every meaning, generate an imagePrompt that describes a visual scene illustrating that specific meaning.

Requirements:
- Describe a concrete, easily understandable visual situation.
- The scene must communicate the meaning without relying on written text.
- Prefer realistic everyday situations.
- Avoid abstract descriptions that are difficult to represent visually.
- Do not include text, captions, labels, or speech bubbles in the image.

If a meaning cannot be effectively represented through a visual scene, return null for imagePrompt.

## OUTPUT FORMAT

Return ONLY a valid JSON object with the following structure:

${outputExample}

IMPORTANT:
- Return only the specified properties.
- Include the "type" property only when you are asked to determine the expression type.
- Do not include translations.
- Do not include explanations outside the JSON object.
- Do not include markdown formatting.
- Ensure the JSON is valid.
`;
}

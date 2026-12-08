import type { IExpressionGenerationInput } from "../types/expressionTypes.js";


export function buildExpressionPrompt(params: IExpressionGenerationInput): string {

    return `
You are an expert English language teacher and vocabulary content creator.

Your task is to generate English expressions for language learners based on the provided parameters.

GENERATION PARAMETERS:

- Expression type: ${params.type}
- Minimum CEFR level: ${params.level.min}
- Maximum CEFR level: ${params.level.max}
- Number of expressions: ${params.countPerType}
- Additional instructions: ${params.customInstructions || "None"}

GENERAL REQUIREMENTS:

1. Generate exactly ${params.countPerType} unique expressions.
2. Every expression must belong to the requested type: "${params.type}".
3. Select expressions appropriate for the specified CEFR level range.
4. Generate expressions that are natural, commonly used in modern English.
5. Prioritize practical expressions that learners can use in everyday communication.
6. Avoid rare, outdated, unnatural or overly formal expressions.
7. Do not generate duplicate expressions or expressions with nearly identical meanings.
8. Distribute the difficulty reasonably across the requested CEFR level range.
9. Do not include translations into any language.

TYPE-SPECIFIC REQUIREMENTS:

- phrasal-verb:
  Generate commonly used English phrasal verbs.
  Include different meanings when a phrasal verb has multiple common uses.

- idiom:
  Generate established English idioms with figurative meanings.
  Prioritize idioms that are useful in everyday communication.

- collocation:
  Generate natural combinations of words that frequently occur together.
  Prioritize common and useful word combinations.
  Make sure each collocation represents a natural English word combination.

- useful-expression:
  Generate practical expressions used in everyday conversations and real-life situations.
  Include expressions that help learners communicate naturally in different contexts.

CONTENT REQUIREMENTS:

Each generated expression must contain the following fields:

1. text:
   - The expression itself.
   - Use its standard dictionary form.
   - Do not include explanations or translations.

2. description:
   - Write a short introduction explaining the general use and context of the expression.
   - Use one or two natural English sentences.
   - Mention the expression naturally.
   - Do not simply repeat one of its individual meanings.

3. meanings:
   - Include all important and commonly used meanings of the expression.
   - Each meaning must represent a distinct meaning or usage.
   - Explain each meaning in one clear and concise English sentence.
   - Avoid duplicate or overlapping meanings.
   - Do not invent additional meanings just to increase the number of entries.
   - Include at least one meaning.

4. examples:
   - Provide 2 or 3 examples for each meaning.
   - Every example must clearly demonstrate the specific meaning it belongs to.
   - Use natural, grammatically correct English.
   - Prefer realistic everyday situations and contexts.
   - Vary sentence structures and vocabulary.
   - Use grammar and vocabulary appropriate for the specified CEFR level.
   - Avoid examples that are too similar to one another.
   - Do not include translations.

CEFR LEVEL REQUIREMENTS:

- A1-A2: Use simple vocabulary, basic grammar and familiar everyday situations.
- B1-B2: Use more varied vocabulary, common idiomatic language and moderately complex sentence structures.
- C1-C2: Include advanced vocabulary, nuanced meanings and more sophisticated usage where appropriate.

When the requested level range includes multiple CEFR levels, vary the difficulty of the generated expressions and their examples accordingly.

ADDITIONAL INSTRUCTIONS:

${params.customInstructions?.trim() || "None"}

OUTPUT FORMAT:

Return ONLY a valid JSON array.

Each array item must follow this exact structure:

[
  {
    "text": "get out",
    "description": "The phrasal verb 'get out' has several meanings depending on the context.",
    "meanings": [
      {
        "meaning": "To leave a place or exit from somewhere.",
        "examples": [
          "Get out of the car. It's dangerous to stay here.",
          "I usually get out of the house around 8 a.m."
        ]
      },
      {
        "meaning": "To escape from a difficult or unpleasant situation.",
        "examples": [
          "He managed to get out of a difficult situation.",
          "I need to get out of this relationship."
        ]
      }
    ]
  }
]

IMPORTANT OUTPUT RULES:

- Return exactly ${params.countPerType} expression objects.
- Return a JSON array, not an object containing the array.
- Do not include the expression type in the output.
- Do not include normalizedText, translations or any additional fields.
- Do not include Markdown, code fences, comments or explanations outside the JSON.
- Ensure all JSON strings are properly escaped.
- Follow the requested expression type and CEFR level range strictly.
`;
}

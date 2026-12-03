import type {  } from "../../models/topic/topicTypes.js";
import type { ItopicGenerationParams } from "../types/topicTypes.js";

export const buildTopicPrompt = (params: ItopicGenerationParams): string => {
    return `
You are an expert English language teacher and educational content designer.

Your task is to create a learning topic for an English language learning application.

CATEGORY:
${params.categoryTitle}

TOPIC:
${params.topicTitle}

GENERATION REQUIREMENTS:

1. TITLE
- Use the exact topic title provided above.
- Do not rename or modify it.

2. SUMMARY
- Write a short, clear summary describing what this topic covers.
- Keep it concise and informative.
- Write in English.

3. EXPLANATION
- Provide a detailed but easy-to-understand explanation of the topic.
- Explain its scope and the language-learning concepts it covers.
- Make it useful for learners of English.
- Write in English.

4. GENERATION PROMPT
- Create detailed instructions that can later be used by another AI model to generate natural English example sentences related to this topic.
- The instructions must clearly define the subject matter and context of the sentences.
- Encourage variety in vocabulary and sentence structures.
- Ensure that generated sentences are relevant to the topic.
- Do not include specific example sentences in this field.

OUTPUT FORMAT:

Return only valid JSON using exactly this structure:

{
    "title": "${params.topicTitle}",
    "summary": "A short summary of the topic.",
    "explanation": "A detailed explanation of the topic.",
    "generationPrompt": "Instructions for generating relevant English sentences.",
    "translations": {}
}

Do not include explanations outside the JSON, Markdown formatting, or additional properties.
`;
};
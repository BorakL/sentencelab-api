import type { ILevelRange, IRawSentenceGenerationParams, IRawSentenceTopic } from "../../generation/types/rawSentenceTypes.js";
import type { SentenceComplexityType, SentenceType } from "../../types/grammarTypes.js";
import { CEFR_LEVELS, type LevelType } from "../../types/sharedTypes.js";



const GENERATION_TYPE_INSTRUCTIONS: Record<SentenceType, string> = {
    grammar: `
The primary goal is to create high-quality example sentences that demonstrate a specific grammatical rule or structure.
The selected grammar topic must be the main focus of every sentence. Each sentence should provide a clear and natural example of how the grammatical structure is used in real English.
Avoid sentences where the target grammar appears only incidentally. Vary sentence structures and contexts where possible, but make sure every sentence reinforces the selected grammar topic.
`,
    vocabulary: `
The primary goal is to create natural sentences that help students learn and understand useful English vocabulary.
Focus on relevant words, phrases and expressions connected to the selected topic. Introduce vocabulary that is useful in everyday communication and appropriate for the requested CEFR level.
The grammatical tense or structure is not the primary focus. Use whichever grammatical structures make the sentences sound natural.
Avoid unnecessarily rare, technical or overly advanced vocabulary unless the requested level and topic require it.
`,
    contextual: `
The primary goal is to help students learn how to communicate naturally in a specific real-life situation.
Every sentence should fit the selected situation and represent something a person might realistically say or hear in that context.
Use natural, practical English, including appropriate questions, requests, responses and statements. Avoid textbook-like sentences that sound unnatural in everyday communication.
`,
    functional: `
The primary goal is to teach students how to express a particular communicative intention in English.
Every sentence should demonstrate a natural way to perform the selected communicative function, such as giving advice, making requests, expressing opinions, apologizing, agreeing, disagreeing, making suggestions or offering help.
Vary the expressions and grammatical structures used to communicate the same intention. Prioritize natural communication over demonstrating a particular grammatical rule.
`
};


const LEVEL_INSTRUCTIONS: Record<LevelType, string> = {
    A1: "Use very basic vocabulary and simple grammatical structures. Focus on short, clear sentences.",
    A2: "Use basic everyday vocabulary and common grammatical structures. Sentences can contain simple expansions and familiar expressions.",
    B1: "Use common vocabulary with some variety, including phrasal verbs and more varied grammatical structures.",
    B2: "Use a wider range of vocabulary, natural expressions and more complex grammatical structures.",
    C1: "Use advanced vocabulary, nuanced expressions and sophisticated grammatical structures while maintaining natural language.",
    C2: "Use a highly nuanced and precise range of vocabulary and grammatical structures, reflecting near-native language proficiency."
};


const SENTENCE_COMPLEXITY_INSTRUCTIONS: Record<SentenceComplexityType, string> = {
    simple: `
Create simple sentences containing one independent clause.
Do not use dependent clauses.
`,
    compound: `
Create compound sentences containing at least two independent clauses connected by coordinating conjunctions such as and, but, or or so.
`,
    complex: `
Create complex sentences containing one independent clause and at least one dependent clause.
Use relative clauses, conditional clauses, time clauses, reason clauses or other subordinate clauses where appropriate.
`,
    "compound-complex": `
Create compound-complex sentences containing at least two independent clauses and at least one dependent clause.
Ensure that the sentence is logically connected and sounds natural rather than artificially complicated.
`
};



function buildRawSentenceType(type: SentenceType): string {
    return ` GENERATION TYPE: ${GENERATION_TYPE_INSTRUCTIONS[type]}`;
}


const buildRawSentenceTopic = (topic: IRawSentenceTopic):string => {
    return `
    TOPIC:
    Title: ${topic.title}
    ${topic.generationPrompt
        ? `Additional topic instructions:\n${topic.generationPrompt}`
        : ""}
    `;
}


const buildRawSentenceLevel = (level: ILevelRange): string => {
    const minIndex = CEFR_LEVELS.indexOf(level.min);
    const maxIndex = CEFR_LEVELS.indexOf(level.max);

    if (minIndex === -1 || maxIndex === -1 || minIndex > maxIndex) {
        throw new Error("Invalid CEFR level range.");
    }

    const selectedLevels = CEFR_LEVELS.slice(minIndex, maxIndex + 1);

    const instructions = selectedLevels
        .map(item => `${item}: ${LEVEL_INSTRUCTIONS[item]}`)
        .join("\n");

    return `
    LANGUAGE LEVEL:
    Generate sentences within the CEFR range ${level.min}–${level.max}.
    The vocabulary and grammatical complexity of each sentence must be appropriate for this range. Distribute the difficulty naturally across the selected levels without making every sentence unnecessarily difficult.
    Level guidelines:
    ${instructions}
    `;
}


const buildRawSentenceComplexity = (complexities: SentenceComplexityType[]): string => {
    if (complexities.length === 0) {
        throw new Error("At least one sentence complexity must be selected.");
    }

    const instructions = complexities.map(complexity => 
        `${complexity.toUpperCase()}: ${SENTENCE_COMPLEXITY_INSTRUCTIONS[complexity]}`)
        .join("\n");

    return `
    SENTENCE COMPLEXITY:
    Generate sentences using only the following sentence structures:
    ${instructions}
    Distribute the selected sentence structures as evenly as possible across the requested sentences.
    Do not use sentence structures that were not selected.
    `;
}


export function buildRawSentencePrompt(params: IRawSentenceGenerationParams): string {
    return `
    You are an expert English language teacher and educational content creator.

    Your task is to generate natural, grammatically correct and educationally valuable English sentences.

    ${buildRawSentenceType(params.type)}

    ${buildRawSentenceTopic(params.topic)}

    ${buildRawSentenceLevel(params.level)}

    ${buildRawSentenceComplexity(params.sentenceComplexities)}

    NUMBER OF SENTENCES:

    Generate exactly ${params.count} unique sentences.

    ${params.customInstructions
        ? `
    ADDITIONAL USER INSTRUCTIONS:

    ${params.customInstructions}

    Follow these instructions as long as they do not conflict with the required generation type, topic, CEFR level or sentence complexity.
    `
        : ""}

    GENERAL REQUIREMENTS:

    - Every sentence must be grammatically correct and sound natural to a native English speaker.
    - Avoid repetitive sentence structures and unnecessarily similar examples.
    - Do not generate translations, explanations, titles or comments.
    - Generate only the requested English sentences.

    OUTPUT FORMAT:

    Return valid JSON in the following format:

    {
        "sentences": [
            "First sentence.",
            "Second sentence."
        ]
    }
    `;
}
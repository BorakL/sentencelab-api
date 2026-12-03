import type { SentenceComplexityType, SentenceType } from "./grammarTypes.js";
import type { LevelType } from "./sharedTypes.js";

export interface IAiClient {
    generateText(prompt: string): Promise<string>;
}
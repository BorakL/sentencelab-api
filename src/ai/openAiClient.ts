import OpenAI from "openai";

import type { IAiClient } from "../types/aiTypes.js";
import { openAiConfig } from "../config/aiConfig.js";


class AiClient implements IAiClient {
    private client: OpenAI;

    constructor() {
        if (!openAiConfig.apiKey) {
            throw new Error("OPENAI_API_KEY is not defined.");
        }

        this.client = new OpenAI({
            apiKey: openAiConfig.apiKey
        });
    }

    async generateText(prompt: string): Promise<string> {
        const response = await this.client.responses.create({
            model: openAiConfig.model,
            input: prompt
        });

        const result = response.output_text.trim();

        if (!result) {
            throw new Error("AI returned an empty response.");
        }

        return result;
    }
}

const aiClient = new AiClient();

export default aiClient;
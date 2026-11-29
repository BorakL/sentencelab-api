import OpenAI from "openai";

import aiConfig from "../config/aiConfig.js";
import type { IAiClient } from "../types/aiTypes.js";


class AiClient implements IAiClient {
    private client: OpenAI;

    constructor() {
        if (!aiConfig.apiKey) {
            throw new Error("OPENAI_API_KEY is not defined.");
        }

        this.client = new OpenAI({
            apiKey: aiConfig.apiKey
        });
    }

    async generateText(prompt: string): Promise<string> {
        const response = await this.client.responses.create({
            model: aiConfig.model,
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
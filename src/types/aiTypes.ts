export interface IAiClient {
    generateText(prompt: string): Promise<string>;
}
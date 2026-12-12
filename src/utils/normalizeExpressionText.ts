export function normalizeExpressionText(text: string): string {
    return text.trim().toLowerCase().replace(/\s+/g, " ");
}
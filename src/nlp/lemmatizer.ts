
import nlp, { its, lemmaIts } from "./englishNlp.js";

export interface ILemmatizedToken {
    value: string;
    lemma: string;
    pos: string;
}

export function analyzePhrase(phrase: string): ILemmatizedToken[] {
    const doc = nlp.readDoc(phrase);

    const values = doc.tokens().out(its.value);
    const lemmas = doc.tokens().out(lemmaIts);
    const partsOfSpeech = doc.tokens().out(its.pos);

    return values.map((value, index) => {
        const lemma = lemmas[index];
        const pos = partsOfSpeech[index];

        if (lemma === undefined || pos === undefined) {
            throw new Error("Failed to analyze phrase tokens.");
        }

        return {
            value,
            lemma,
            pos
        };
    });
}



export function lemmatizePhrase(phrase: string): string {
    const doc = nlp.readDoc(phrase);

    const values = doc.tokens().out(its.value);
    const lemmas = doc.tokens().out(lemmaIts);
    const partsOfSpeech = doc.tokens().out(its.pos);
    const precedingSpaces = doc.tokens().out(its.precedingSpaces);

    const result = values.map((value, index) => {
        const lemma = lemmas[index];
        const pos = partsOfSpeech[index];
        const spaces = precedingSpaces[index];

        if (lemma === undefined || pos === undefined || spaces === undefined) {
            throw new Error("Failed to analyze phrase tokens.");
        }

        const shouldLemmatize =
            pos === "VERB" ||
            pos === "NOUN";

        const token = shouldLemmatize ? lemma : value;

        return spaces + token;
    });

    return result.join("").trim();
}

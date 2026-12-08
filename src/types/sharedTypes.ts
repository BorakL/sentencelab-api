export const CEFR_LEVELS = [
    "A1",
    "A2",
    "B1",
    "B2",
    "C1",
    "C2"
] as const;
export type LevelType = (typeof CEFR_LEVELS)[number];

export const AREAS = [
    "GRAMMAR",
    "VOCABULARY",
    "CONVERSATION"
] as const;
export type AreaType = (typeof AREAS)[number];

export const ENGLISH_LETTERS = [
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"
] as const;

export type EnglishLetter = typeof ENGLISH_LETTERS[number];

export interface IBaseQuery {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}
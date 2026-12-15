import type z from "zod";
import { paginationQueryZodSchema } from "./sharedZodSchemas.js";

export const CEFR_LEVELS = [
    "a1",
    "a2",
    "b1",
    "b2",
    "c1",
    "c2"
] as const;
export type LevelType = (typeof CEFR_LEVELS)[number];

export const AREAS = [
    "grammar",
    "vocabulary",
    "conversation"
] as const;
export type AreaType = (typeof AREAS)[number];

export const ENGLISH_LETTERS = [
    ..."abcdefghijklmnopqrstuvwxyz"
] as const;

export type EnglishLetter = typeof ENGLISH_LETTERS[number];

export interface IPaginationQueryType extends z.infer<
    typeof paginationQueryZodSchema
>{}
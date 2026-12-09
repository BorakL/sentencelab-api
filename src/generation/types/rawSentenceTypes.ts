import type z from "zod";
import type { LevelType } from "../../types/sharedTypes.js";
import type { rawSentenceGenerationOutputZodSchema, rawSentenceGenerationParamsZodSchema, rawSentenceTopicZodSchema } from "../schemas/rawSentenceZodSchemas.js";

// RAW SENTENCE INTERFACES
export interface IRawSentenceTopic extends z.infer<
    typeof rawSentenceTopicZodSchema
>{}

export interface ILevelRange {
    min: LevelType;
    max: LevelType;
}

export interface IRawSentenceGenerationParams extends z.infer<
    typeof rawSentenceGenerationParamsZodSchema
> {}

/////////////// RAW SENTENCE OUTPUT INTERFACES ///////////////

export interface IRawSentenceAIOutput extends z.infer<
    typeof rawSentenceGenerationOutputZodSchema
> {}
import type z from "zod";
import type { topicGenerationInputZodSchema, topicGenerationOutputZodSchema } from "../schemas/topicZodSchemas.js";

export interface ITopicGenerationInput  extends z.infer<
    typeof topicGenerationInputZodSchema
>{}

export interface ITopicGenerationOutput  extends z.infer<
    typeof topicGenerationOutputZodSchema
>{}
import type z from "zod";
import type { topicAIOutputSchema, topicGenerationParamsSchema } from "../schemas/topicZodSchema.js";

export interface ItopicGenerationParams extends z.infer<
    typeof topicGenerationParamsSchema
>{}

export interface ITopicAIOutput extends z.infer<
    typeof topicAIOutputSchema
>{}
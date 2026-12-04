import type z from "zod";
import type { topicAIOutputSchema, topicGenerationParamsSchema } from "../schemas/topicZodSchemas.js";

export interface ITopicGenerationParams extends z.infer<
    typeof topicGenerationParamsSchema
>{}

export interface ITopicAIOutput extends z.infer<
    typeof topicAIOutputSchema
>{}
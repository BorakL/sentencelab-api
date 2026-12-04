import type { QueryFilter } from "mongoose";
import type { ITopic, ITopicInputParams, ITopicUpdateParams } from "../../models/topic/topicTypes.js";
import type TopicRepository from "./topicRepository.js";
import CategoryService from "../category/categoryService.js";
import CategoryRepository from "../category/categoryRepository.js";
import { NotFoundError } from "../../errors/notFoundError.js";
import { topicCreateParamsSchema } from "../../models/topic/topicZodSchemas.js";
import { generateTopic } from "../../generation/generators/topicGenerator.js";
import { topicGenerationParamsSchema } from "../../generation/schemas/topicZodSchemas.js";

class TopicService {
    private repository:TopicRepository;
    constructor(repository:TopicRepository){
        this.repository = repository
    }

    async createTopic(params: ITopicInputParams){
        // 1. Retrieve the category
        const categoryRepository = new CategoryRepository()
        const categoryService = new CategoryService(categoryRepository)
        const category = await categoryService.getCategoryById(
            params.categoryId
        );
        if (!category) {
            throw new NotFoundError("Category not found.");
        }

        // 2. Validate AI generation parameters
        const validatedParams = topicGenerationParamsSchema.parse({
            categoryTitle: category.title,
            topicTitle: params.topicTitle
        })

        // 3. Generate topic content
        const generatedTopic = await generateTopic(validatedParams);

        // 4. Validate topic data before database insertion
        const validatedData = topicCreateParamsSchema.parse({
            ...generatedTopic,
            categoryId: params.categoryId
        });

        // 5. Create the topic document
        return await this.repository.createOne(validatedData);
    }


    async getTopicById(id:string){
        return await this.repository.findById(id)
    }


    async getAllTopics(filter:QueryFilter<ITopic>){
        return await this.repository.findMany(filter)
    }


    async getPaginateTopics(
        filter: QueryFilter<ITopic>,
        page = 1,
        limit = 10
    ){
        return await this.repository.findPaginated(filter, {
            page,
            limit
        })
    }


    async updateTopic(id:string, data: Partial<ITopicUpdateParams>){
        return await this.repository.updateById(id, data)
    }


    async deleteTopic(id:string){
        return await this.repository.deleteById(id)
    }
}

export default TopicService
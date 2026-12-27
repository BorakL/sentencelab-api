import type { QueryFilter } from "mongoose";
import type { ITopic, ITopicCreateInput } from "../../models/topic/topicTypes.js";
import type TopicRepository from "./topicRepository.js";
import CategoryService from "../category/categoryService.js";
import CategoryRepository from "../category/categoryRepository.js";
import { NotFoundError } from "../../errors/notFoundError.js";
import { topicCreateInputZodSchema, topicZodSchema } from "../../models/topic/topicZodSchemas.js";
import { generateTopic } from "../../generation/generators/topicGenerator.js";
import { topicGenerationInputZodSchema } from "../../generation/schemas/topicZodSchemas.js";
import type { IPaginationQueryType } from "../../types/sharedTypes.js";

class TopicService {
    private repository:TopicRepository;
    constructor(repository:TopicRepository){
        this.repository = repository
    }

    // async createTopic(params: ITopicCreateInput){
    //     // 1. Validate creation parameters
    //     const validatedParams = topicCreateInputZodSchema.parse(params)

    //     // 2. Retrieve the category
    //     const categoryRepository = new CategoryRepository()
    //     const categoryService = new CategoryService(categoryRepository)
    //     const category = await categoryService.getCategoryById(
    //         validatedParams.categoryId
    //     );
    //     if (!category) {
    //         throw new NotFoundError("Category not found.");
    //     }

    //     // 3. Validate AI generation parameters
    //     const validatedGenerationParams = topicGenerationInputZodSchema.parse({
    //         categoryTitle: category.title,
    //         topicTitle: validatedParams.topicTitle
    //     })

    //     // 4. Generate topic content
    //     const generatedTopic = await generateTopic(validatedGenerationParams);

    //     // 5. Validate topic data before database insertion
    //     const validatedData = topicZodSchema.parse({
    //         ...generatedTopic,
    //         categoryId: validatedParams.categoryId,
    //         title: validatedParams.topicTitle
    //     });

    //     // 6. Create the topic document
    //     return await this.repository.createOne(validatedData);
    // }

    async createTopic(params: ITopic){
        return await this.repository.createOne(params)
    }


    async getTopicById(id:string){
        return await this.repository.findById(id)
    }


    async getAllTopics(filter:QueryFilter<ITopic>){
        return await this.repository.findMany(filter)
    }


    async getPaginatedTopics(
        filter: QueryFilter<ITopic>,
        paginationQuery: IPaginationQueryType
    ){
        return await this.repository.findPaginated(filter,paginationQuery)
    }


    async updateTopic(id:string, data: Partial<ITopic>){
        return await this.repository.updateById(id, data)
    }


    async deleteTopic(id:string){
        return await this.repository.deleteById(id)
    }
}

export default TopicService
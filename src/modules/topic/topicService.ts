import type { QueryFilter } from "mongoose";
import type { ITopic, ITopicInputParams, ITopicUpdateParams } from "../../models/topic/topicTypes.js";
import type TopicRepository from "./topicRepository.js";
import CategoryService from "../category/categoryService.js";
import CategoryRepository from "../category/categoryRepository.js";
import { NotFoundError } from "../../errors/notFoundError.js";
import { topicCreateParamsSchema } from "../../models/topic/topicZodSchemas.js";
import { generateTopic } from "../../generation/generators/topicGenerator.js";

class TopicService {
    private repository:TopicRepository;
    constructor(repository:TopicRepository){
        this.repository = repository
    }

    async createTopic(params: ITopicInputParams){
        // 1. Pronalazimo kategoriju
        const categoryRepository = new CategoryRepository()
        const categoryService = new CategoryService(categoryRepository)
        const category = await categoryService.getCategoryById(
            params.categoryId
        );
        if (!category) {
            throw new NotFoundError("Category not found.");
        }

        // 2. Generišemo Topic pomoću AI-ja
        const generatedTopic = await generateTopic({
            categoryTitle: category.title,
            topicTitle: params.topicTitle
        });

        // 3. Validiramo AI rezultat
        const validatedData = topicCreateParamsSchema.parse({
            ...generatedTopic,
            categoryId: params.categoryId
        });

        // 4. Čuvamo dokument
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
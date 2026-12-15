import type { QueryFilter } from "mongoose";
import type { ICategory } from "../../models/category/categoryTypes.js";
import type CategoryRepository from "./categoryRepository.js";
import type { IPaginationQueryType } from "../../types/sharedTypes.js";

class CategoryService {
    private repository: CategoryRepository;
    
    constructor(repository: CategoryRepository){
        this.repository = repository;
    }
    
    async createCategory(data: ICategory){
        return await this.repository.createOne(data)
    }

    async getCategoryById(id:string){
        return await this.repository.findById(id)
    }

    async getAllCategories(filter:QueryFilter<ICategory>){
        return await this.repository.findMany(filter);
    }

    async getPaginatedCategories(
        filter: QueryFilter<ICategory>,
        paginationQuery: IPaginationQueryType
    ) {
        return this.repository.findPaginated(filter, paginationQuery);
    }

    async updateCategory(id:string, data:Partial<ICategory>){
        return await this.repository.updateById(id,data);
    }

    async deleteCategory(id:string){
        return await this.repository.deleteById(id)
    }
}

export default CategoryService;
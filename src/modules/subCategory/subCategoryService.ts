import type { QueryFilter } from "mongoose";
import type { ICategory } from "../../models/category/categoryTypes.js";
import type { IPaginationQueryType } from "../../types/sharedTypes.js";
import type SubCategoryRepository from "./subCategoryRepository.js";
import type { ISubCategory } from "../../models/subCategory/subCategoryTypes.js";

class SubCategoryService {
    private repository: SubCategoryRepository;
    
    constructor(repository: SubCategoryRepository){
        this.repository = repository;
    }
    
    async createSubCategory(data: ISubCategory){
        return await this.repository.createOne(data)
    }

    async getSubCategoryById(id:string){
        return await this.repository.findById(id)
    }

    async getAllSubCategories(filter:QueryFilter<ISubCategory>){
        return await this.repository.findMany(filter);
    }

    async getPaginatedSubCategories(
        filter: QueryFilter<ISubCategory>,
        paginationQuery: IPaginationQueryType
    ) {
        return this.repository.findPaginated(filter, paginationQuery);
    }

    async updateSubCategory(id:string, data:Partial<ICategory>){
        return await this.repository.updateById(id,data);
    }

    async deleteSubCategory(id:string){
        return await this.repository.deleteById(id)
    }
}

export default SubCategoryService;
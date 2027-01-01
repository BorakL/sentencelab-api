import type { QueryFilter, Types } from "mongoose";
import type { IPaginationQueryType } from "../../types/sharedTypes.js";
import type SubcategoryRepository from "./subcategoryRepository.js";
import type { ISubcategoryCreateInput, ISubcategoryDoc, ISubcategoryUpdateInput } from "../../models/subcategory/subcategoryTypes.js";
import type CategoryRepository from "../category/categoryRepository.js";
import { NotFoundError } from "../../errors/notFoundError.js";
import slugify from "slugify";

class SubcategoryService {
    constructor(
        private repository: SubcategoryRepository,
        private categoryRepository: CategoryRepository
    ){}

    private async validateCategory(categoryId: string | Types.ObjectId){
        const category = await this.categoryRepository.findById(categoryId);
        if(!category){
            throw new NotFoundError("Category not found");
        }
    }

    async createSubcategory(data: ISubcategoryCreateInput){
        await this.validateCategory(data.categoryId);
        return await this.repository.createOne(data)
    }

    async getSubcategoryById(id: string){
        return await this.repository.findById(id)
    }

    async getAllSubcategories(filter: QueryFilter<ISubcategoryDoc>){
        return await this.repository.findMany(filter);
    }

    async getPaginatedSubcategories(
        filter: QueryFilter<ISubcategoryDoc>,
        paginationQuery: IPaginationQueryType
    ) {
        return this.repository.findPaginated(filter, paginationQuery);
    }

    async updateSubcategory(id:string, data:ISubcategoryUpdateInput){
        if(data.categoryId !== undefined){
            await this.validateCategory(data.categoryId)
        }
        const updateData = {
            ...data,
            ...(data.title !== undefined && {
                slug: slugify(data.title, {
                    lower: true,
                    strict: true
                })
            })
        };

        return await this.repository.updateById(
            id,
            updateData
        );
    }

    async deleteSubcategory(id:string){
        return await this.repository.deleteById(id)
    }
}

export default SubcategoryService;
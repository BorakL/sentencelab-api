import type { NextFunction, Request, Response } from "express"; 
import { escapeRegex } from "../../utils/expressionUtils.js";
import { paginationQueryZodSchema } from "../../types/sharedZodSchemas.js";
import { subcategoryQueryZodSchema, subcategoryUpdateZodSchema, subcategoryZodSchema } from "../../models/subcategory/subcategoryZodShemas.js";
import SubcategoryRepository from "./subcategoryRepository.js";
import SubcategoryService from "./subcategoryService.js";
import CategoryRepository from "../category/categoryRepository.js";

class SubcategoryController {
    private service: SubcategoryService;
    constructor(service: SubcategoryService){
        this.service = service;
    }

    async createSubcategory(req:Request, res: Response, next: NextFunction) {
        try{
            const data = subcategoryZodSchema.parse(req.body);
            const subcategory = await this.service.createSubcategory(data);
            res.status(201).json({
                success: true,
                data: subcategory
            })
        }catch(error){
            next(error)
        }
    }

    async getSubcategoryById(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const subcategory = await this.service.getSubcategoryById(req.params.id);
            res.status(200).json({
                success: true,
                data: subcategory
            })
        }catch(error){
            next(error);
        }
    }

    async getAllSubcategories(req:Request, res:Response, next:NextFunction){
        try{
            const subcategories = await this.service.getAllSubcategories(req.query);
            res.status(200).json({
                success: true,
                data: subcategories
            })
        }catch(error){
            next(error);
        }
    }

    async getPaginatedSubcategories(req:Request, res:Response, next:NextFunction){
        try{
            const query = subcategoryQueryZodSchema.parse(req.query);
            const paginationQuery = paginationQueryZodSchema.parse(req.query);
            const {title, categoryId} = query;
            const filter = {
                ...(categoryId && {
                    categoryId
                }),
                ...(title && {
                    title:{
                        $regex: escapeRegex(title),
                        $options: "i"
                    }
                })
            };
            const subcategories = await this.service.getPaginatedSubcategories(
                filter,
                paginationQuery
            );
            res.status(200).json({
                success: true,
                data: subcategories
            })
        }catch(error){
            next(error)
        }
    }

    async updateSubcategory(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const data = subcategoryUpdateZodSchema.parse(req.body);
            const updatedSubcategory = await this.service.updateSubcategory(req.params.id, data);
            res.status(200).json({
                success: true,
                data: updatedSubcategory
            })
        }catch(error){
            next(error)
        }
    }

    async deleteSubcategory(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const deletedSubcategory = await this.service.deleteSubcategory(req.params.id);
            res.status(200).json({
                success: true,
                data: deletedSubcategory
            })
        }catch(error){
            next(error)
        }
    }
}

const subcategoryRepository = new SubcategoryRepository();
const categoryRepository = new CategoryRepository();
const subcategoryService = new SubcategoryService(subcategoryRepository, categoryRepository);

export default new SubcategoryController(subcategoryService);
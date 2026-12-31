import BaseRepository from "../../repositories/baseRepository.js";
import type { ISubCategoryDoc } from "../../models/subCategory/subCategoryTypes.js";
import subCategoryModel from "../../models/subCategory/subCategoryModel.js";

class SubCategoryRepository extends BaseRepository<ISubCategoryDoc>{
    constructor(){
        super(subCategoryModel)
    }
}


export default SubCategoryRepository;
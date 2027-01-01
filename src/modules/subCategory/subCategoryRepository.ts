import BaseRepository from "../../repositories/baseRepository.js";
import subcategoryModel from "../../models/subcategory/subcategoryModel.js";
import type { ISubcategoryDoc } from "../../models/subcategory/subcategoryTypes.js";

class SubcategoryRepository extends BaseRepository<ISubcategoryDoc>{
    constructor(){
        super(subcategoryModel)
    }
}


export default SubcategoryRepository;
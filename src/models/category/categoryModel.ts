import mongoose from "mongoose";
import slugify from "slugify";
import type { ICategoryDoc, ICategoryModel } from "./categoryTypes.js";
import { categoryTranslationsSchema } from "./categorySubschemas.js";


const categorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        unique: true,
        trim: true
    },
    about: {
        type: String,
        required: [true, "About is required"],
        trim: true
    },
    area: {
        type: String,
        required: [true, "Area is required"],
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        trim: true
    },
    translations: {
        type: Map,
        of: categoryTranslationsSchema,
        default: {}
    }
},{
    timestamps: true
})

categorySchema.pre("validate", async function(){
    if(this.isNew || this.isModified("title")){
        this.slug = slugify(this.title, {lower: true, strict: true});
    }
})

const CategoryModel = mongoose.model<ICategoryDoc,ICategoryModel>("Category", categorySchema)

export default CategoryModel;
import mongoose from "mongoose";
import slugify from "slugify";
import { Schema } from "mongoose";
import { subCategoryTranslationsSchema } from "./subCategorySubschemas.js";
import type { ISubCategoryDoc, ISubCategoryModel } from "./subCategoryTypes.js";


const subCategorySchema = new mongoose.Schema({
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
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        reqired: true
    },
    slug: {
        type: String,
        required: true,
        trim: true
    },
    narration: {
        type: String,
        required: true,
        trim: true
    },
    translations: {
        type: Map,
        of: subCategoryTranslationsSchema,
        default: {}
    }
},{
    timestamps: true
})

subCategorySchema.pre("validate", async function(){
    if(this.isNew || this.isModified("title")){
        this.slug = slugify(this.title, {lower: true, strict: true});
    }
})

const subCategoryModel = mongoose.model<ISubCategoryDoc,ISubCategoryModel>("subCategory", subCategorySchema)

export default subCategoryModel;
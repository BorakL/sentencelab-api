import mongoose from "mongoose";
import slugify from "slugify";
import { Schema } from "mongoose";
import { subcategoryTranslationsSchema } from "./subcategorySubschemas.js";
import type { ISubcategoryDoc, ISubcategoryModel } from "./subcategoryTypes.js";

const subcategorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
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
        required: true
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
        of: subcategoryTranslationsSchema,
        default: {}
    }
},{
    timestamps: true
})

subcategorySchema.pre("validate", function () {
    if (
        this.title &&
        (
            this.isNew ||
            this.isModified("title") ||
            !this.slug
        )
    ) {
        this.slug = slugify(this.title, {
            lower: true,
            strict: true
        });
    }
});

subcategorySchema.index(
    { title: 1, categoryId: 1 },
    { unique: true }
);

const subcategoryModel = mongoose.model<ISubcategoryDoc,ISubcategoryModel>("subcategory", subcategorySchema)

export default subcategoryModel;
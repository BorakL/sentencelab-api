import mongoose, { Schema } from "mongoose";
import type { ITopicDoc, ITopicModel } from "./topicTypes.js";
import { topicTranslationsSchema } from "./topicSubschemas.js";
import slugify from "slugify";


const topicSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    summary: {
        type: String,
        required: true
    },
    explanation: {
        type: String,
        required: true
    },
    generationPrompt: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true,
        trim: true
    },
    translations: {
        type: Map,
        of: topicTranslationsSchema,
        default: {}
    }
},{
    timestamps: true
})

topicSchema.pre("validate", async function(){
    if(this.isNew || this.isModified("title")){
        this.slug = slugify(this.title, {lower: true, strict: true})
    }
})

const TopicModel = mongoose.model<ITopicDoc, ITopicModel>("Topic", topicSchema)

export default TopicModel;
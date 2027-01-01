import mongoose, { Schema } from "mongoose";
import type { ITopicDoc, ITopicModel, ITopicUse } from "./topicTypes.js";
import { sectionSchema, topicTranslationSchema, useSchema } from "./topicSubschemas.js";
import slugify from "slugify";
import { commonMistakesSchema, comparisonSchema, examplesSchema, formationSchema, howToFormSchema, learningTipsSchema, patternsSchema, stagesSchema, typesSchema } from "./sections/schemas.js";


const topicSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    subcategoryId: {
        type: Schema.Types.ObjectId,
        ref: "Subcategory",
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
    sections: {
        type: [sectionSchema],
        required: true,
        validate: {
            validator: (value: unknown[]) =>
                Array.isArray(value) && value.length > 0,
            message: "At least one section is required."
        }
    },
    uses: {
        type: [useSchema],
        default: undefined,
        validate: {
            validator: (value?: ITopicUse[]) =>
                value === undefined ||
                (Array.isArray(value) && value.length > 0),
            message: "Uses must contain at least one item."
        }
    },
    narration: {
        type: String,
        required: true,
        trim: true
    },
    translations: {
        type: Map,
        of: topicTranslationSchema,
        default: undefined
    }
},{
    timestamps: true
})

topicSchema.index(
    { title: 1, categoryId: 1 },
    { unique: true }
);

topicSchema.pre("validate", function () {
    if (
        this.title &&
        (this.isNew || this.isModified("title") || !this.slug)
    ) {
        this.slug = slugify(this.title, {
            lower: true,
            strict: true
        });
    }
});

const sectionArray = topicSchema.path("sections") as mongoose.Schema.Types.DocumentArray;

sectionArray.discriminator("examples", examplesSchema);
sectionArray.discriminator("learningTips", learningTipsSchema);
sectionArray.discriminator("stages", stagesSchema);
sectionArray.discriminator("howToForm", howToFormSchema);
// sectionArray.discriminator("uses", usesSchema);
sectionArray.discriminator("formation", formationSchema);
sectionArray.discriminator("types", typesSchema);
sectionArray.discriminator("comparison", comparisonSchema);
sectionArray.discriminator("commonMistakes", commonMistakesSchema);
sectionArray.discriminator("patterns", patternsSchema);

const TopicModel = mongoose.model<ITopicDoc, ITopicModel>("Topic", topicSchema)

export default TopicModel;
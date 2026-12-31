import mongoose from "mongoose";

export const subCategoryTranslationsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    about: {
        type: String,
        required: true,
        trim: true
    },
    narration: {
        type: String,
        required: true,
        trim: true
    }
},
{
    _id: false
})
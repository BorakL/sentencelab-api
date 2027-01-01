
import mongoose from "mongoose";

// Section Translation Base
export const sectionTranslationBaseSchema = new mongoose.Schema(
    {
        sectionId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        title: {
            type: String,
            trim: true
        },
        narration: {
            type: String,
            trim: true
        }
    },
    {
        _id: false,
        discriminatorKey: "type"
    }
);


// Examples
export const examplesTranslationSchema = new mongoose.Schema(
    {
        examples: {
            type: [String],
            required: true
        }
    },
    { _id: false }
);


// Learning Tips
export const learningTipsTranslationSchema = new mongoose.Schema(
    {
        learningTips: [
            {
                _id: false,
                title: {
                    type: String,
                    trim: true
                },
                tip: {
                    type: String,
                    trim: true,
                    required: true
                }
            }
        ]
    },
    { _id: false }
);


// Stages
export const stagesTranslationSchema = new mongoose.Schema(
    {
        stages: [
            {
                _id: false,
                label: {
                    type: String,
                    trim: true,
                    required: true
                }
            }
        ],
        examples: {
            type: [String],
            required: true
        }
    },
    { _id: false }
);


// How To Form - Part
const formationPartTranslationSchema = new mongoose.Schema(
    {
        label: {
            type: String,
            trim: true,
            required: true
        }
    },
    { _id: false }
);


// How To Form - Sentence Form
const sentenceFormTranslationSchema = new mongoose.Schema(
    {
        parts: {
            type: [formationPartTranslationSchema],
            required: true
        },
        examples: {
            type: [String],
            required: true
        }
    },
    { _id: false }
);


// How To Form
export const howToFormTranslationSchema = new mongoose.Schema(
    {
        affirmative: {
            type: [sentenceFormTranslationSchema],
            default: undefined
        },
        negative: {
            type: [sentenceFormTranslationSchema],
            default: undefined
        },
        interrogative: {
            type: [sentenceFormTranslationSchema],
            default: undefined
        }
    },
    { _id: false }
);


// Formation
export const formationTranslationSchema = new mongoose.Schema(
    {
        rule: {
            type: String,
            trim: true,
            required: true
        },
        examples: {
            type: [String],
            required: true
        }
    },
    { _id: false }
);


// Types
export const typesTranslationSchema = new mongoose.Schema(
    {
        types: [
            {
                _id: false,
                title: {
                    type: String,
                    trim: true,
                    required: true
                },
                description: {
                    type: String,
                    trim: true,
                    required: true
                },
                examples: {
                    type: [String],
                    required: true
                }
            }
        ]
    },
    { _id: false }
);


// Comparison
export const comparisonTranslationSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            trim: true,
            required: true
        },
        description: {
            type: String,
            trim: true
        },
        items: [
            {
                _id: false,
                label: {
                    type: String,
                    trim: true,
                    required: true
                },
                description: {
                    type: String,
                    trim: true
                },
                examples: {
                    type: [String],
                    required: true
                }
            }
        ]
    },
    { _id: false }
);


// Common Mistakes
export const commonMistakesTranslationSchema = new mongoose.Schema(
    {
        commonMistakes: [
            {
                _id: false,
                explanation: {
                    type: String,
                    trim: true
                }
            }
        ]
    },
    { _id: false }
);


// Patterns
export const patternsTranslationSchema = new mongoose.Schema(
    {
        patterns: [
            {
                _id: false,
                description: {
                    type: String,
                    trim: true
                },
                examples: {
                    type: [String],
                    required: true
                }
            }
        ]
    },
    { _id: false }
);


export const sectionTranslationSchemas = {
    examples: examplesTranslationSchema,
    learningTips: learningTipsTranslationSchema,
    stages: stagesTranslationSchema,
    howToForm: howToFormTranslationSchema,
    formation: formationTranslationSchema,
    types: typesTranslationSchema,
    comparison: comparisonTranslationSchema,
    commonMistakes: commonMistakesTranslationSchema,
    patterns: patternsTranslationSchema
} as const;
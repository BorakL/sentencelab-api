
import { Schema } from "mongoose";


// Examples
export const examplesSchema = new Schema({
    examples: {
        type: [String],
        required: true,        
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example is required."
        }
    }
}, { _id: false });


// Learning tips
export const learningTipSchema = new Schema({
    title: String,
    tip: {
        type: String,
        required: true
    },
    correct: String,
    wrong: String
}, { _id: false });

export const learningTipsSchema = new Schema({
    learningTips: {
        type: [learningTipSchema],
        required: true,
        validate: {
            validator: (value: unknown[]) => value.length >= 1,
            message: "At least one learnings tips is required."
        }
    }
}, { _id: false });


// Stages
export const stageSchema = new Schema({
    label: {
        type: String,
        required: true
    },
    value: {
        type: String,
        required: true
    }
}, { _id: false });

export const stagesSchema = new Schema({
    stages: {
        type: [stageSchema],
        required: true,
        validate: (value: unknown[]) => value.length >= 1
    },
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of stage is required."
        }
    }
}, { _id: false });


// How to form
export const structurePartSchema = new Schema({
    label: {
        type: String,
        required: true
    },
    value: {
        type: Schema.Types.Mixed,
        required: true,
        validate: (value: unknown) =>
            typeof value === "string" ||
            (Array.isArray(value) && value.every(item => typeof item === "string"))
    }
}, { _id: false });

export const sentenceStructureSchema = new Schema({
    parts: {
        type: [structurePartSchema],
        required: true,
        validate: (value: unknown[]) => value.length >= 1
    },
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example is required."
        }
    }
}, { _id: false });

export const howToFormSchema = new Schema({
    affirmative: {
        type: [sentenceStructureSchema],
        default: undefined
    },
    negative: {
        type: [sentenceStructureSchema],
        default: undefined
    },
    interrogative: {
        type: [sentenceStructureSchema],
        default: undefined
    }
}, { _id: false });

howToFormSchema.pre("validate", function () {
    const hasForm =
        (this.affirmative?.length ?? 0) > 0 ||
        (this.negative?.length ?? 0) > 0 ||
        (this.interrogative?.length ?? 0) > 0;

    if (!hasForm) {
        this.invalidate(
            "affirmative",
            "At least one sentence form is required."
        );
    }
});


// Uses
export const useSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of use is required."
        }
    }
}, { _id: false });

export const usesSchema = new Schema({
    uses: {
        type: [useSchema],
        required: true,
        validate: {
            validator: (value: unknown[]) => value.length >= 1,
            message: "At least one use is required."
        }
    }
}, { _id: false });


// Formation
export const formationSchema = new Schema({
    rule: {
        type: String,
        required: true
    },
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of formation is required."
        }
    }
}, { _id: false });


// Types
export const typeSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    structure: String,
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of type is required."
        }
    }
}, { _id: false });

export const typesSchema = new Schema({
    types: {
        type: [typeSchema],
        required: true,
        validate: {
            validator: (value: unknown[]) => value.length >= 1,
            message: "At least one type is required."
        }
    }
}, { _id: false });


// Comparison
export const comparisonItemSchema = new Schema({
    label: {
        type: String,
        required: true
    },
    description: String,
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of comparison is required."
        }
    }
}, { _id: false });

export const comparisonSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    items: {
        type: [comparisonItemSchema],
        required: true,
        validate: {
            validator: (value: unknown[]) => value.length >= 1,
            message: "At least one comparison is required."
        }
    }
}, { _id: false });


// Common mistakes
export const commonMistakeSchema = new Schema({
    wrong: {
        type: String,
        required: true
    },
    correct: {
        type: String,
        required: true
    },
    explanation: String
}, { _id: false });

export const commonMistakesSchema = new Schema({
    commonMistakes: {
        type: [commonMistakeSchema],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of use is required."
        }
    }
}, { _id: false });


// Patterns
export const patternSchema = new Schema({
    structure: {
        type: String,
        required: true
    },
    description: String,
    examples: {
        type: [String],
        required: true,
        validate: {
            validator: (value: string[]) => value.length >= 1,
            message: "At least one example of pattern is required."
        }
    }
}, { _id: false });

export const patternsSchema = new Schema({
    patterns: {
        type: [patternSchema],
        required: true,
        validate: {
            validator: (value: unknown[]) => value.length >= 1,
            message: "At least one pattern is required."
        }
    }
}, { _id: false });

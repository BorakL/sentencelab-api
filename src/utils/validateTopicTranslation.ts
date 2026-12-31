import type { ISectionTranslation } from "../models/topic/sections/translations/sectionTranslationTypes.js";
import type { ISectionStored, ITopicDoc, ITopicTranslation } from "../models/topic/topicTypes.js";


// VALIDATE USES TRANSLATION

function validateUsesTranslation(
    topic: ITopicDoc,
    translation: ITopicTranslation
): boolean {

    const originalUses = topic.uses ?? [];
    const translatedUses = translation.uses ?? [];

    if (originalUses.length !== translatedUses.length) {
        return false;
    }

    const usedIds = new Set<string>();

    for (const translatedUse of translatedUses) {

        const useId = translatedUse.useId.toString();

        // Check for duplicate IDs
        if (usedIds.has(useId)) {
            return false;
        }

        usedIds.add(useId);

        // Find the original use
        const originalUse = originalUses.find(
            use => use._id.toString() === useId
        );

        if (!originalUse) {
            return false;
        }

        // Check the number of examples
        if (
            originalUse.examples.length !==
            translatedUse.examples.length
        ) {
            return false;
        }
    }

    return true;
}




// VALIDATE SEECTION CONTENT

function validateSectionContent(
    original: ISectionStored,
    translation: ISectionTranslation
): boolean {

    switch (original.type) {

        case "examples": {
            return (
                translation.type === "examples" &&
                original.examples.length ===
                    translation.examples.length
            );
        }

        case "learningTips": {
            return (
                translation.type === "learningTips" &&
                original.learningTips.length ===
                    translation.learningTips.length
            );
        }

        case "stages": {
            return (
                translation.type === "stages" &&
                original.stages.length ===
                    translation.stages.length &&
                original.examples.length ===
                    translation.examples.length
            );
        }

        case "howToForm": {

            if (translation.type !== "howToForm") {
                return false;
            }

            const forms = [
                "affirmative",
                "negative",
                "interrogative"
            ] as const;

            for (const form of forms) {

                const originalForms = original[form] ?? [];
                const translatedForms = translation[form] ?? [];

                if (
                    originalForms.length !==
                    translatedForms.length
                ) {
                    return false;
                }

                for (let i = 0; i < originalForms.length; i++) {

                    const originalForm = originalForms[i];
                    const translatedForm = translatedForms[i];

                    if (
                        originalForm?.parts.length !==
                        translatedForm?.parts.length
                    ) {
                        return false;
                    }

                    if (
                        originalForm?.examples.length !==
                        translatedForm?.examples.length
                    ) {
                        return false;
                    }
                }
            }

            return true;
        }

        case "formation": {
            return (
                translation.type === "formation" &&
                original.examples.length ===
                    translation.examples.length
            );
        }

        case "types": {

            if (translation.type !== "types") {
                return false;
            }

            if (
                original.types.length !==
                translation.types.length
            ) {
                return false;
            }

            return original.types.every(
                (item, index) =>
                    item.examples.length ===
                    translation?.types[index]?.examples.length
            );
        }

        case "comparison": {

            if (translation.type !== "comparison") {
                return false;
            }

            if (
                original.items.length !==
                translation.items.length
            ) {
                return false;
            }

            return original.items.every(
                (item, index) =>
                    item.examples.length ===
                    translation?.items[index]?.examples.length
            );
        }

        case "commonMistakes": {
            return (
                translation.type === "commonMistakes" &&
                original.commonMistakes.length ===
                    translation.commonMistakes.length
            );
        }

        case "patterns": {

            if (translation.type !== "patterns") {
                return false;
            }

            if (
                original.patterns.length !==
                translation.patterns.length
            ) {
                return false;
            }

            return original.patterns.every(
                (item, index) =>
                    item.examples.length ===
                    translation?.patterns[index]?.examples.length
            );
        }

        default:
            return false;
    }
}






function validateSectionsTranslation(
    topic: ITopicDoc,
    translation: ITopicTranslation
): boolean {

    const originalSections = topic.sections;
    const translatedSections = translation.sections;

    if (originalSections.length !== translatedSections.length) {
        return false;
    }

    const usedIds = new Set<string>();

    for (const translatedSection of translatedSections) {
        const sectionId = translatedSection.sectionId.toString();

        // Check for duplicate IDs
        if (usedIds.has(sectionId)) {
            return false;
        }

        usedIds.add(sectionId);

        // Find the original section
        const originalSection = originalSections.find(
            section => section._id.toString() === sectionId
        );

        if (!originalSection) {
            return false;
        }

        // Check section content and type
        if (
            !validateSectionContent(
                originalSection,
                translatedSection
            )
        ) {
            return false;
        }
    }

    return true;
}





export function validateTopicTranslation(
    topic: ITopicDoc,
    translation: ITopicTranslation
): boolean {

    return (
        validateUsesTranslation(topic, translation) &&
        validateSectionsTranslation(topic, translation)
    );
}
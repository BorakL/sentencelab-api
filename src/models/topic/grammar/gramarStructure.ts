import type { SectionType } from "../../../types/grammarSectionSchemas.js";
import type { LevelType } from "../../../types/sharedTypes.js";

const tensesSections = [
    "howToForm",
    "formation",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const modalVerbsSections = [
    "howToForm",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const stativeVerbsSections = [
    "types",
    "examples",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const irregularVerbsSections = [
    "examples",
    "learningTips",
    "commonMistakes"   
] as const satisfies readonly SectionType[]

const gerundsSections = [
    "formation",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const infinitiveSections = [
    "types",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const verbPatternsSections = [
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const causativeSections = [
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const nounsSections = [
    "types",
    "formation",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const articlesSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const quantifiersSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const pronounsSections = [
    "types",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const possessivesSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const comparisonSections = [
    "formation",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const adverbsSections = [
    "types",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const adjectivesSections = [
    "types",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const intensifiersMitigatorsSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfTimeSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfPlaceSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfMovementAndDirectionSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfMannerMeansAndInstrumentSections = [
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const dependentPrepositionsSections = [
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const sentenceTypesSections = [
    "types",
    "howToForm",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const wordOrderSections = [
    "howToForm",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const conditionalsSections = [
    "howToForm",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const passiveVoiceSections = [
    "howToForm",
    "formation",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const reportedSpeechSections = [
    "howToForm",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const relativeClausesSections = [
    "types",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const conjunctionsConnectorsSections = [
    "types",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const inversionEmphasisSections = [
    "types",
    "howToForm",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const ellipsisSubstitutionSections = [
    "types",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

// Replace this local alias with the shared LevelType import if available.
type FlexibleLevelType = LevelType | Uppercase<LevelType>;

export type GrammarTopic = {
    title: string;
    hasUses: boolean;
    // Omitted: all CEFR levels; specified levels are practice recommendations.
    levels?: FlexibleLevelType[];
};

type GrammarSubcategory = {
    topics: GrammarTopic[];
    sections: readonly SectionType[];
};

type GrammarStructure = {
    Grammar: Record<string, Record<string, GrammarSubcategory>>;
};

const habitSections = ["patterns", "comparison", "commonMistakes", "learningTips"] as const satisfies readonly SectionType[];
const auxiliaryVerbsSections = ["howToForm", "comparison", "commonMistakes", "learningTips"] as const satisfies readonly SectionType[];
const nounClausesSections = ["types", "patterns", "commonMistakes", "learningTips"] as const satisfies readonly SectionType[];

export const grammarStructure: GrammarStructure = {
  "Grammar": {
    "Tenses": {
      "Present Tenses": {
        topics: [
          { title: "Present Simple", hasUses: true },
          { title: "Present Continuous", hasUses: true },
          { title: "Present Perfect", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Present Perfect Continuous", hasUses: true, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: tensesSections
      },
      "Past Tenses": {
        topics: [
          { title: "Past Simple", hasUses: true },
          { title: "Past Continuous", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Past Perfect", hasUses: true, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Past Perfect Continuous", hasUses: true, levels: ["B2", "C1", "C2"] }
        ],
        sections: tensesSections
      },
      "Future Tenses": {
        topics: [
          { title: "Future Simple", hasUses: true },
          { title: "Future Continuous", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Future Perfect", hasUses: true, levels: ["B2", "C1", "C2"] },
          { title: "Future Perfect Continuous", hasUses: false, levels: ["B2", "C1", "C2"] }
        ],
        sections: tensesSections
      },
      "Other Future Forms": {
        topics: [
          { title: "Be going to", hasUses: true }
        ],
        sections: tensesSections
      }
    },
    "Verbs": {
      "Habits and Adaptation": {
        topics: [
          { title: "Used to / Be used to / Get used to", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: habitSections
      },
      "Auxiliary Verbs": {
        topics: [
          { title: "Be / Do / Have", hasUses: false }
        ],
        sections: auxiliaryVerbsSections
      },
      "Modal Verbs": {
        topics: [
          { title: "Can/Could", hasUses: true },
          { title: "May/Might", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Must / Have to", hasUses: true },
          { title: "Should / Ought to", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Will/Would", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Need to", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Modal Perfect", hasUses: true, levels: ["B2", "C1", "C2"] },
          { title: "Had Better / Would Rather", hasUses: true, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Be able to / Be allowed to / Be supposed to", hasUses: true, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: modalVerbsSections
      },
      "Stative Verbs": {
        topics: [
          { title: "Stative Verbs", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: stativeVerbsSections
      },
      "Irregular Verbs": {
        topics: [
          { title: "Irregular Verbs", hasUses: false }
        ],
        sections: irregularVerbsSections
      },
      "Gerunds": {
        topics: [
          { title: "Gerunds", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: gerundsSections
      },
      "Infinitives": {
        topics: [
          { title: "Infinitives", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: infinitiveSections
      },
      "Verb Patterns": {
        topics: [
          { title: "Verb Patterns", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: verbPatternsSections
      },
      "Causative": {
        topics: [
          { title: "Have / Get something done", hasUses: true, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Make / Let / Get someone to do something", hasUses: true, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: causativeSections
      }
    },
    "Nouns Determiners Pronouns": {
      "Other Determiners": {
        topics: [
          { title: "Other / Another / The Other / Others", hasUses: false }
        ],
        sections: quantifiersSections
      },
      "Nouns": {
        topics: [
          { title: "Countable and Uncountable Nouns", hasUses: false },
          { title: "Singular and Plural Nouns", hasUses: false },
          { title: "Compound Nouns", hasUses: false }
        ],
        sections: nounsSections
      },
      "Articles": {
        topics: [
          { title: "Indefinite Articles (A/An)", hasUses: true },
          { title: "Definite Article (The)", hasUses: true },
          { title: "Zero Article", hasUses: true }
        ],
        sections: articlesSections
      },
      "Quantifiers": {
        topics: [
          { title: "Some and Any", hasUses: false },
          { title: "Much / Many / A Lot of / Lots of", hasUses: false },
          { title: "Few / A Few / Little / A Little", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Enough", hasUses: false },
          { title: "Both / Either / Neither", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "All / Every / Each", hasUses: false }
        ],
        sections: quantifiersSections
      },
      "Pronouns": {
        topics: [
          { title: "Subject and Object Pronouns", hasUses: false },
          { title: "Reflexive Pronouns", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Indefinite Pronouns", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Demonstrative Pronouns", hasUses: true },
          { title: "Interrogative Pronouns", hasUses: true }
        ],
        sections: pronounsSections
      },
      "Possessives": {
        topics: [
          { title: "Possessive Adjectives and Pronouns", hasUses: false },
          { title: "Possessive 's", hasUses: false }
        ],
        sections: possessivesSections
      }
    },
    "Adjectives Adverbs": {
      "Comparison": {
        topics: [
          { title: "Comparatives", hasUses: true },
          { title: "Superlatives", hasUses: true },
          { title: "As ... as / Less ... than", hasUses: true },
          { title: "The ... the ...", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: comparisonSections
      },
      "Adverbs": {
        topics: [
          { title: "Adverbs of Frequency", hasUses: false },
          { title: "Adverbs of Manner", hasUses: false },
          { title: "Adverbs of Time and Place", hasUses: true },
          { title: "Adverbs of Degree", hasUses: false },
          { title: "Adverbs of Certainty", hasUses: true }
        ],
        sections: adverbsSections
      },
      "Adjectives": {
        topics: [
          { title: "Descriptive Adjectives", hasUses: false },
          { title: "Participial Adjectives (-ed / -ing)", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Compound Adjectives", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: adjectivesSections
      },
      "Intensifiers & Mitigators": {
        topics: [
          { title: "Very / Really / Extremely", hasUses: false },
          { title: "Quite / Rather / Fairly", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Too / Enough", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "So / Such", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: intensifiersMitigatorsSections
      }
    },
    "Prepositions": {
      "Prepositions of Time": {
        topics: [
          { title: "At / On / In", hasUses: true },
          { title: "For / Since", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "By / Until", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "During / From ... To", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: prepositionsOfTimeSections
      },
      "Prepositions of Place": {
        topics: [
          { title: "At / On / In", hasUses: true },
          { title: "Above / Over / Below / Under", hasUses: true },
          { title: "Between / Among", hasUses: true },
          { title: "Behind / In Front of", hasUses: true },
          { title: "Beside / Next to", hasUses: false }
        ],
        sections: prepositionsOfPlaceSections
      },
      "Prepositions of Movement and Direction": {
        topics: [
          { title: "To / Into / Onto", hasUses: true },
          { title: "Across / Through / Along", hasUses: true },
          { title: "From / Out of / Towards", hasUses: true }
        ],
        sections: prepositionsOfMovementAndDirectionSections
      },
      "Prepositions of Manner, Means and Instrument": {
        topics: [
          { title: "By / With / Without", hasUses: true },
          { title: "Like / As", hasUses: true }
        ],
        sections: prepositionsOfMannerMeansAndInstrumentSections
      },
      "Dependent Prepositions": {
        topics: [
          { title: "Prepositions after Verbs", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Prepositions after Adjectives", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Prepositions after Nouns", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: dependentPrepositionsSections
      }
    },
    "Sentence Structure & Syntax": {
      "Clauses": {
        topics: [
          { title: "Noun Clauses", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: nounClausesSections
      },
      "Sentence Types": {
        topics: [
          { title: "Affirmative and Negative Sentences", hasUses: false },
          { title: "Yes/No Questions", hasUses: true },
          { title: "Wh-Questions", hasUses: true },
          { title: "Question Tags", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Indirect Questions", hasUses: true, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Imperative Sentences", hasUses: true },
          { title: "Short Answers", hasUses: false }
        ],
        sections: sentenceTypesSections
      },
      "Word Order": {
        topics: [
          { title: "Basic Sentence Structure", hasUses: false },
          { title: "Subject-Verb Agreement", hasUses: false },
          { title: "Adjective Order", hasUses: false },
          { title: "Adverb Placement", hasUses: false },
          { title: "There is / There are", hasUses: true },
          { title: "It is / It was", hasUses: true },
          { title: "Direct and Indirect Objects", hasUses: false }
        ],
        sections: wordOrderSections
      },
      "Conditionals": {
        topics: [
          { title: "Zero Conditional", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "First Conditional", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Second Conditional", hasUses: true, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Third Conditional", hasUses: true, levels: ["B2", "C1", "C2"] },
          { title: "Mixed Conditionals", hasUses: true, levels: ["B2", "C1", "C2"] },
          { title: "Unless and Other Conditional Expressions", hasUses: true, levels: ["B2", "C1", "C2"] },
          { title: "Wish / If Only", hasUses: true, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: conditionalsSections
      },
      "Passive Voice": {
        topics: [
          { title: "Present Passive", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Past Passive", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Future Passive", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Present Perfect Passive", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Modal Passive", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: passiveVoiceSections
      },
      "Reported Speech": {
        topics: [
          { title: "Reported Statements", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Reported Questions", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Reported Commands / Requests / Advice", hasUses: true, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: reportedSpeechSections
      },
      "Relative Clauses": {
        topics: [
          { title: "Defining and Non-defining Relative Clauses", hasUses: false, levels: ["B1", "B2", "C1", "C2"] },
          { title: "Relative Pronouns", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: relativeClausesSections
      },
      "Conjunctions & Connectors": {
        topics: [
          { title: "Basic Conjunctions", hasUses: false },
          { title: "Contrast Connectors", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Cause and Effect Connectors", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Addition and Sequence Connectors", hasUses: true },
          { title: "Purpose Connectors", hasUses: false, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Time Connectors", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] }
        ],
        sections: conjunctionsConnectorsSections
      },
      "Inversion & Emphasis": {
        topics: [
          { title: "Emphatic Do", hasUses: true, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: inversionEmphasisSections
      },
      "Ellipsis & Substitution": {
        topics: [
          { title: "So / Neither", hasUses: true, levels: ["A2", "B1", "B2", "C1", "C2"] },
          { title: "Do / So / One as Substitutes", hasUses: false, levels: ["B1", "B2", "C1", "C2"] }
        ],
        sections: ellipsisSubstitutionSections
      }
    }
  }
}

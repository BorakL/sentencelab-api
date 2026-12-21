import type { SectionType } from "../../../types/grammarSectionSchemas.js";

const tensesSections = [
    "howToForm",
    "uses",
    "formation",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const phrasalVerbSections = [
    "uses",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const modalVerbsSections = [
    "howToForm",
    "uses",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const stativeVerbsSections = [
    "uses",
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
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const infinitiveSections = [
    "types",
    "uses",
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
    "uses",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const articlesSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const quantifiersSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const pronounsSections = [
    "types",
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const possessivesSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const comparisonSections = [
    "formation",
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const adverbsSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const adjectivesSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const intensifiersMitigatorsSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfTimeSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfPlaceSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfMovementAndDirectionSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const prepositionsOfMannerMeansAndInstrumentSections = [
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const dependentPrepositionsSections = [
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const otherPrepositionsSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const sentenceTypesSections = [
    "types",
    "howToForm",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const wordOrderSections = [
    "howToForm",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const conditionalsSections = [
    "howToForm",
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const passiveVoiceSections = [
    "howToForm",
    "uses",
    "formation",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const reportedSpeechSections = [
    "howToForm",
    "uses",
    "comparison",
    "patterns",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const relativeClausesSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const clausesSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const conjunctionsConnectorsSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const inversionEmphasisSections = [
    "types",
    "howToForm",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]

const ellipsisSubstitutionSections = [
    "types",
    "uses",
    "patterns",
    "comparison",
    "commonMistakes",
    "learningTips"
] as const satisfies readonly SectionType[]





export const grammarStructure = {

  "Grammar": {

    "Tenses": {
        "Present Tenses": {
            topics: [
                "Present Simple",
                "Present Continuous",
                "Present Perfect",
                "Present Perfect Continuous"
            ],
            sections: tensesSections 
        },
        "Past Tenses": {
            topics: [
                "Past Simple",
                "Past Continuous",
                "Past Perfect",
                "Past Perfect Continuous"
            ],
            sections: tensesSections
        },
        "Future Tenses": {
            topics: [
                "Future Simple",
                "Future Continuous",
                "Future Perfect",
                "Future Perfect Continuous"
            ],
            sections: tensesSections
        },
        "Other Future Forms": {
            topics: [
                "Be going to",
                "Present Continuous for Future",
                "Present Simple for Future",
                "Future in the Past",
                "Be about to"
            ],
            sections: tensesSections
        }
    },

    "Verbs": {
      "Phrasal Verbs": {
        topics: [
            "Phrasal Verbs with Look",
            "Phrasal Verbs with Get",
            "Phrasal Verbs with Take",
            "Phrasal Verbs with Put",
            "Phrasal Verbs with Break",
            "Phrasal Verbs with Turn"
        ],
        sections: phrasalVerbSections
      },
      "Modal Verbs": {
        topics: [
            "Can/Could",
            "May/Might",
            "Must",
            "Should",
            "Will/Would",
            "Shall",
            "Have to",
            "Need to",
            "Ought to"
        ],
        sections: modalVerbsSections
      },
      "Stative Verbs": {
        topics: [
            "Thoughts and Opinions",
            "Feelings and Emotions",
            "Possession and Relationships",
            "Senses and Perception",
            "States and Measurements"
        ],
        sections: stativeVerbsSections
      },
      "Irregular Verbs": {
        topics: [
            "Irregular Verbs"
        ],
        sections: irregularVerbsSections
      },
      "Gerunds": {
        topics: [
            "Gerunds"
        ],
        sections: gerundsSections
      },
      "Infinitives": {
        topics: [
            "Infinitives"
        ],
        sections: infinitiveSections
      },
      "Verb Patterns": {
        topics: [
            "Verb Patterns"
        ],
        sections: verbPatternsSections
      },
      "Causative": {
        topics: [
            "Have something done",
            "Get something done",
            "Make someone do something",
            "Let someone do something",
            "Get someone to do something"
        ],
        sections: causativeSections
      },
    },

    "Nouns Determiners Pronouns": {
      "Nouns": {
        topics: [
            "Countable and Uncountable Nouns",
            "Singular and Plural Nouns",
            "Irregular Plurals",
            "Compound Nouns",
            "Possessive Nouns",
            "Collective Nouns",
            "Abstract and Concrete Nouns"
        ],
        sections: nounsSections
      },
      "Articles": {
        topics: [
            "Indefinite Articles (A/An)",
            "Definite Article (The)",
            "Zero Article",
            "Articles with Geographical Names"
        ],
        sections: articlesSections
      },
      "Quantifiers": {
        topics: [
            "Some and Any",
            "Much and Many",
            "Few and Little",
            "A Few and A Little",
            "A Lot of / Lots of",
            "Enough",
            "Several",
            "Both / Either / Neither",
            "All / Every / Each"
        ],
        sections: quantifiersSections
      },
      "Pronouns": {
        topics: [
            "Subject Pronouns",
            "Object Pronouns",
            "Possessive Pronouns",
            "Reflexive Pronouns",
            "Relative Pronouns",
            "Indefinite Pronouns",
            "Demonstrative Pronouns",
            "Interrogative Pronouns"
        ],
        sections: pronounsSections
      },
      "Possessives": {
        topics: [
            "Possessive Adjectives",
            "Possessive Pronouns",
            "Possessive 's",
            "Double Genitive"
        ],
        sections: possessivesSections
      }
    },

    "Adjectives Adverbs": {
      "Comparison": {
        topics: [
            "Comparative Adjectives",
            "Superlative Adjectives",
            "Comparative Adverbs",
            "As ... as",
            "Less ... than",
            "The ... the ..."
        ],
        sections: comparisonSections
      },
      "Adverbs": {
        topics: [
            "Adverbs of Frequency",
            "Adverbs of Manner",
            "Adverbs of Time",
            "Adverbs of Place",
            "Adverbs of Degree",
            "Adverbs of Certainty",
            "Adverbs of Purpose",
            "Sentence Adverbs"
        ],
        sections: adverbsSections 
      },
      "Adjectives": {
        topics: [
            "Descriptive Adjectives",
            "Quantitative Adjectives",
            "Demonstrative Adjectives",
            "Possessive Adjectives",
            "Distributive Adjectives",
            "Interrogative Adjectives",
            "Participial Adjectives (-ed / -ing)",
            "Compound Adjectives"
        ],
        sections: adjectivesSections 
      },
      "Intensifiers & Mitigators": {
        topics: [
            "Very / Really / Extremely",
            "Quite / Rather / Fairly",
            "Too / Enough",
            "So / Such"
        ],
        sections: intensifiersMitigatorsSections
      }
    },

    "Prepositions": {
      "Prepositions of Time": {
        topics: [
            "At / On / In",
            "For / Since",
            "By / Until",
            "During",
            "From ... To"
        ],
        sections: prepositionsOfTimeSections
      },
      "Prepositions of Place": {
        topics: [
            "At / On / In",
            "Above / Over",
            "Below / Under",
            "Between / Among",
            "Behind / In Front of",
            "Beside / Next to"
        ],
        sections: prepositionsOfPlaceSections
      },
      "Prepositions of Movement and Direction": {
        topics: [
            "To / Into",
            "Onto / On",
            "Across / Through",
            "Along",
            "Towards",
            "Out of",
            "From"
        ],
        sections: prepositionsOfMovementAndDirectionSections 
      },
      "Prepositions of Manner, Means and Instrument": {
        topics: [
          "By",
          "With",
          "Without",
          "Like",
          "As"
        ],
        sections: prepositionsOfMannerMeansAndInstrumentSections
      },
      "Dependent Prepositions": {
        topics: [
          "Prepositions after Verbs",
          "Prepositions after Adjectives",
          "Prepositions after Nouns"
        ],
        sections: dependentPrepositionsSections
      },
      "Other Prepositions": {
        topics: [
          "Prepositions of Comparison",
          "Prepositions of Contrast and Exception",
          "Compound Prepositions",
          "Prepositional Phrases"
        ],
        sections: otherPrepositionsSections
      }
    },

    "Sentence Structure & Syntax": {
      "Sentence Types": {
        topics: [
          "Affirmative Sentences",
          "Negative Sentences",
          "Yes/No Questions",
          "Wh-Questions",
          "Question Tags",
          "Indirect Questions",
          "Negative Questions"
        ],
        sections : sentenceTypesSections
      },
      "Word Order": {
        topics: [
          "Basic Sentence Structure",
          "Subject-Verb Agreement",
          "Adjective Order",
          "Adverb Placement",
          "Word Order in Questions",
          "There is / There are",
          "It is / It was"
        ],
        sections: wordOrderSections
      },
      "Conditionals": {
        topics: [
          "Zero Conditional",
          "First Conditional",
          "Second Conditional",
          "Third Conditional",
          "Mixed Conditionals",
          "Unless",
          "Wish / If Only"
        ],
        sections: conditionalsSections
      },
      "Passive Voice": {
        topics: [
          "Basic Passive Structure",
          "Present Passive",
          "Past Passive",
          "Future Passive",
          "Present Perfect Passive",
          "Modal Passive",
          "By + Agent",
          "Passive without an Agent",
          "Passive in Reporting Structures"
        ],
        sections: passiveVoiceSections
      }
      ,
      "Reported Speech": {
        topics: [
          "Reported Statements",
          "Reported Questions",
          "Reported Commands",
          "Reported Requests",
          "Reported Advice"
        ],
        sections: reportedSpeechSections
      },
      "Relative Clauses": {
        topics: [
          "Defining Relative Clauses",
          "Non-defining Relative Clauses",
          "Relative Pronouns",
          "Reduced Relative Clauses"
        ],
        sections: relativeClausesSections
      }
      ,
      "Clauses": {
        topics: [
          "Noun Clauses",
          "Adverbial Clauses",
          "Clauses of Purpose",
          "Clauses of Result",
          "Clauses of Concession",
          "Clauses of Reason",
          "Clauses of Time",
          "Clauses of Condition"
        ],
        sections: clausesSections
      },
      "Conjunctions & Connectors": {
        topics: [
          "Coordinating Conjunctions",
          "Subordinating Conjunctions",
          "Linking Words",
          "Contrast Connectors",
          "Cause and Effect Connectors",
          "Addition and Sequence Connectors"
        ],
        sections: conjunctionsConnectorsSections
      },
      "Inversion & Emphasis": {
        topics: [
          "Inversion after Negative Adverbials",
          "Inversion in Conditionals",
          "Cleft Sentences",
          "Emphatic Do",
          "Fronting"
        ],
        sections: inversionEmphasisSections 
      },
      "Ellipsis & Substitution": {
        topics: [
          "Ellipsis",
          "Substitution",
          "So / Neither",
          "Do / So / One as Substitutes"
        ],
        sections: ellipsisSubstitutionSections 
      }
    }
  }
}

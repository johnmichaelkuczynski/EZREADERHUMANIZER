// Writing samples and instruction presets for GPT Bypass functionality

export interface WritingSample {
  id: string;
  title: string;
  category: 'content-neutral' | 'epistemology' | 'paradoxes';
  content: string;
}

export interface InstructionPreset {
  id: string;
  title: string;
  description: string;
  isDefault: boolean;
  category: 'core-humanization' | 'structure-cadence' | 'framing-inference' | 'diction-tone' | 'concreteness' | 'asymmetry' | 'formatting' | 'safety' | 'combo';
}

export const WRITING_SAMPLES: WritingSample[] = [
  // Content-Neutral
  {
    id: 'formal-functional-relationships',
    title: 'Formal and Functional Relationships',
    category: 'content-neutral',
    content: `There are two broad types of relationships: formal and functional. Formal relationships hold between linguistic entities. Functional relationships hold between properties. When I say "Snow is white" is true if and only if snow is white, the relationship between the sentence "Snow is white" and the sentence "snow is white" is formal: both are sentences, and the relationship between them can be captured in terms of their syntax and semantics. When I say that being white is a color property, the relationship between being white and being a color is functional: both are properties (of objects), and the relationship between them can be captured in terms of the functional roles that properties play.`
  },
  {
    id: 'alternative-explanatory-efficiency',
    title: 'Alternative Account of Explanatory Efficiency',
    category: 'content-neutral',
    content: `A continuation of the earlier case will make it clear what this means and why it matters. Why doesn't the outcome change under the given conditions? Because, says the standard account, the key factor remained in place. But, the skeptic will counter, perhaps we can discard that account; perhaps there's an alternative that fits the observations equally well. But, I would respond, even granting for argument's sake that such an alternative exists, it doesn't follow that it avoids more fundamental problems.`
  },
  // Epistemology
  {
    id: 'rational-belief-structure',
    title: 'Rational Belief and Underlying Structure',
    category: 'epistemology',
    content: `When would it become rational to believe that, next time, you're more likely than not to roll this as opposed to that number—that, for example, you're especially likely to roll a 27? This belief becomes rational when, and only when, you have reason to believe that a 27-roll is favored by the structures involved in the game. And that belief, in its turn, is rational if you know that circumstances at all like the following obtain: The dice are magnetically attracted to the 27-slot.`
  },
  {
    id: 'hume-induction-explanation',
    title: 'Hume, Induction, and the Logic of Explanation',
    category: 'epistemology',
    content: `We haven't yet refuted Hume's argument; we've only taken the first step towards doing so. Hume could still argue that even if we have these structural beliefs about the game, we still don't know whether they're true. And if we don't know whether they're true, then we don't know whether our predictive beliefs are rational. This is a deeper challenge, one that goes to the heart of epistemology itself.`
  },
  // Paradoxes
  {
    id: 'knowledge-vs-awareness',
    title: 'Knowledge vs Awareness',
    category: 'paradoxes',
    content: `Knowledge is conceptually articulated awareness. In order for me to know that there is a tree in front of me, I must be aware of the tree, and I must also possess the concept of a tree. Without the concept, I could not know that what I am aware of is a tree; I might be aware of something, but I would not know what it is. This is why knowledge requires both awareness and conceptual articulation.`
  }
];

export const INSTRUCTION_PRESETS: InstructionPreset[] = [
  // Core Humanization (1-8, selected by default)
  {
    id: 'mixed-cadence-sprawl',
    title: 'Mixed cadence + clause sprawl',
    description: 'Alternate short and long sentences; allow some long sentences to wander with extra clauses.',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'asymmetric-emphasis',
    title: 'Asymmetric emphasis',
    description: 'Over-elaborate one point; compress or skate past another.',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'one-aside',
    title: 'One aside',
    description: 'Add a quick parenthetical or em-dash remark — factual, not jokey.',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'hedge-twice',
    title: 'Hedge twice',
    description: 'Use two mild uncertainty markers ("probably," "seems," "roughly," "I think").',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'local-disfluency',
    title: 'Local disfluency',
    description: 'Keep one redundant or slightly awkward phrase that still makes sense.',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'analogy-injection',
    title: 'Analogy injection',
    description: 'Insert a short, concrete comparison to something unrelated but illustrative.',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'topic-snap',
    title: 'Topic snap',
    description: 'Abruptly shift focus once, then return.',
    isDefault: true,
    category: 'core-humanization'
  },
  {
    id: 'friction-detail',
    title: 'Friction detail',
    description: 'Drop in a small, seemingly unnecessary but real-world-plausible detail.',
    isDefault: true,
    category: 'core-humanization'
  },
  
  // Structure & Cadence
  {
    id: 'compression-light',
    title: 'Compression — light (−15%)',
    description: 'Cut filler; merge short clauses; keep meaning.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'compression-medium',
    title: 'Compression — medium (−30%)',
    description: 'Trim hard; delete throat-clearing; tighten syntax.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'compression-heavy',
    title: 'Compression — heavy (−45%)',
    description: 'Sever redundancies; collapse repeats; keep core claims.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'decrease-50',
    title: 'DECREASE BY 50%',
    description: 'REDUCE THE LENGTH BY HALF WHILE PRESERVING MEANING',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'increase-150',
    title: 'INCREASE BY 150%',
    description: 'EXPAND THE TEXT TO 150% LONGER WITH ADDITIONAL DETAIL AND ELABORATION',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'mixed-cadence',
    title: 'Mixed cadence',
    description: 'Alternate 5–35-word sentences; no uniform rhythm.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'clause-surgery',
    title: 'Clause surgery',
    description: 'Reorder main/subordinate clauses in 30% of sentences.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'front-load-claim',
    title: 'Front-load claim',
    description: 'Put the main conclusion in sentence 1; support follows.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'back-load-claim',
    title: 'Back-load claim',
    description: 'Delay the conclusion to the final 2–3 sentences.',
    isDefault: false,
    category: 'structure-cadence'
  },
  {
    id: 'seam-pivot',
    title: 'Seam/pivot',
    description: 'Drop smooth connectors once; abrupt turn is fine.',
    isDefault: false,
    category: 'structure-cadence'
  },

  // Framing & Inference
  {
    id: 'imply-one-step',
    title: 'Imply one step',
    description: 'Omit an obvious inferential step; leave it implicit.',
    isDefault: false,
    category: 'framing-inference'
  },
  {
    id: 'conditional-framing',
    title: 'Conditional framing',
    description: 'Recast one key sentence as "If/Unless …, then …".',
    isDefault: false,
    category: 'framing-inference'
  },
  {
    id: 'local-contrast',
    title: 'Local contrast',
    description: 'Use "but/except/aside" once to mark a boundary—no new facts.',
    isDefault: false,
    category: 'framing-inference'
  },
  {
    id: 'scope-check',
    title: 'Scope check',
    description: 'Replace one absolute with a bounded form ("in cases like these").',
    isDefault: false,
    category: 'framing-inference'
  },

  // Diction & Tone
  {
    id: 'deflate-jargon',
    title: 'Deflate jargon',
    description: 'Swap nominalizations for verbs where safe (e.g., "utilization" → "use").',
    isDefault: false,
    category: 'diction-tone'
  },
  {
    id: 'kill-stock-transitions',
    title: 'Kill stock transitions',
    description: 'Delete "Moreover/Furthermore/In conclusion" everywhere.',
    isDefault: false,
    category: 'diction-tone'
  },
  {
    id: 'hedge-once',
    title: 'Hedge once',
    description: 'Use exactly one: "probably/roughly/more or less."',
    isDefault: false,
    category: 'diction-tone'
  },
  {
    id: 'drop-intensifiers',
    title: 'Drop intensifiers',
    description: 'Remove "very/clearly/obviously/significantly."',
    isDefault: false,
    category: 'diction-tone'
  },
  {
    id: 'low-heat-voice',
    title: 'Low-heat voice',
    description: 'Prefer plain verbs; avoid showy synonyms.',
    isDefault: false,
    category: 'diction-tone'
  },

  // Concreteness & Benchmarks
  {
    id: 'concrete-benchmark',
    title: 'Concrete benchmark',
    description: 'Replace one vague scale with a testable one (e.g., "enough to X").',
    isDefault: false,
    category: 'concreteness'
  },
  {
    id: 'swap-generic-example',
    title: 'Swap generic example',
    description: 'If the source has an example, make it slightly more specific; else skip.',
    isDefault: false,
    category: 'concreteness'
  },
  {
    id: 'metric-nudge',
    title: 'Metric nudge',
    description: 'Replace "more/better" with a minimal, source-safe comparator ("more than last case").',
    isDefault: false,
    category: 'concreteness'
  },

  // Asymmetry & Focus
  {
    id: 'cull-repeats',
    title: 'Cull repeats',
    description: 'Delete duplicated sentences/ideas; keep the strongest instance.',
    isDefault: false,
    category: 'asymmetry'
  },

  // Formatting & Output Hygiene
  {
    id: 'no-lists',
    title: 'No lists',
    description: 'Force continuous prose; remove bullets/numbering.',
    isDefault: false,
    category: 'formatting'
  },
  {
    id: 'no-meta',
    title: 'No meta',
    description: 'No prefaces, apologies, or "as requested" scaffolding.',
    isDefault: false,
    category: 'formatting'
  },
  {
    id: 'exact-nouns',
    title: 'Exact nouns',
    description: 'Replace vague pronouns where antecedent is ambiguous.',
    isDefault: false,
    category: 'formatting'
  },
  {
    id: 'quote-once',
    title: 'Quote once',
    description: 'If the source contains a strong phrase, quote it once; else skip.',
    isDefault: false,
    category: 'formatting'
  },

  // Safety / Guardrails
  {
    id: 'claim-lock',
    title: 'Claim lock',
    description: 'Do not add examples, scenarios, or data not present in the source.',
    isDefault: false,
    category: 'safety'
  },
  {
    id: 'entity-lock',
    title: 'Entity lock',
    description: 'Keep names, counts, and attributions exactly as given.',
    isDefault: false,
    category: 'safety'
  },

  // Combo presets
  {
    id: 'lean-sharp',
    title: 'Lean & Sharp',
    description: 'Compression-medium + mixed cadence + imply one step + kill stock transitions.',
    isDefault: false,
    category: 'combo'
  },
  {
    id: 'analytic',
    title: 'Analytic',
    description: 'Clause surgery + front-load claim + scope check + exact nouns + no lists.',
    isDefault: false,
    category: 'combo'
  }
];

export const DEFAULT_WRITING_SAMPLE = WRITING_SAMPLES[0]; // Formal and Functional Relationships
export const DEFAULT_INSTRUCTION_PRESETS = INSTRUCTION_PRESETS.filter(preset => preset.isDefault);